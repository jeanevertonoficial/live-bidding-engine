/**
 * API Route Handlers
 *
 * All REST API endpoints registered as Fastify routes.
 * Each route handler is a focused, single-responsibility function.
 */

import type { FastifyInstance } from 'fastify';
import type { Server as SocketServer } from 'socket.io';
import {
  placeBid,
  getCurrentBid,
  setAutoBid,
  resetAuctionState,
  addEventToHistory
} from './redis.js';
import {
  getAuctionState,
  startAuctionTimer,
  handleBidPlaced,
  getTimerInterval,
  setTimerInterval,
  getAutoBidTimeout,
  setAutoBidTimeout,
  isSystemBotEnabled,
  getWinnerPreference,
  setSystemBotEnabled,
  setWinnerPreference
} from './auction.js';
import { triggerAutoBids } from './autobid.js';
import type {
  BidBody,
  AutoBidBody,
  AdminControlBody,
  ConfigBody,
  StressBody
} from './types.js';

/**
 * Registers all API routes onto the Fastify instance.
 */
export function registerRoutes(server: FastifyInstance, io: SocketServer) {

  // GET /health
  server.get('/health', async () => {
    return { status: 'ok' };
  });

  // POST /api/bid — Manual bid placement
  server.post('/api/bid', async (request, reply) => {
    const { itemId, userId, bidAmount } = request.body as BidBody;

    if (!itemId || !userId || typeof bidAmount !== 'number' || bidAmount <= 0) {
      return reply.status(400).send({
        success: false,
        message: 'Invalid parameters. itemId, userId, and positive bidAmount are required.',
        ptMessage: 'Parâmetros inválidos. itemId, userId e bidAmount positivo são necessários.'
      });
    }

    const itemState = getAuctionState(itemId);

    if (itemState.status === 'CLOSED') {
      return reply.status(400).send({
        success: false,
        message: 'Auction is closed. Bids are no longer accepted.',
        ptMessage: 'O leilão está fechado. Novos lances não são mais aceitos.'
      });
    }

    if (itemState.status === 'WAITING') {
      return reply.status(400).send({
        success: false,
        message: 'Auction has not started yet.',
        ptMessage: 'O leilão ainda não começou.'
      });
    }

    try {
      const newAmount = await placeBid(itemId, userId, bidAmount, false);

      if (newAmount === null) {
        const current = await getCurrentBid(itemId);
        const currentVal = current?.amount || 0;
        return reply.status(400).send({
          success: false,
          message: `Bid rejected. Must exceed current bid ($${currentVal}).`,
          ptMessage: `Lance rejeitado. Precisa ser maior que o lance atual ($${currentVal}).`,
          currentBid: currentVal
        });
      }

      const room = `item:${itemId}`;
      io.to(room).emit('new_bid', {
        itemId,
        userId,
        bidAmount: newAmount,
        isAuto: false
      });

      handleBidPlaced(io, itemId);
      triggerAutoBids(io, itemId);

      return {
        success: true,
        message: 'Bid placed successfully!',
        ptMessage: 'Lance colocado com sucesso!',
        currentBid: newAmount
      };
    } catch (err: any) {
      server.log.error(err);
      return reply.status(500).send({ success: false, error: 'Internal Server Error' });
    }
  });

  // POST /api/auto-bid — Configure auto-bid limit
  server.post('/api/auto-bid', async (request, reply) => {
    const { itemId, userId, maxAmount } = request.body as AutoBidBody;

    if (!itemId || !userId || typeof maxAmount !== 'number' || maxAmount <= 0) {
      return reply.status(400).send({
        success: false,
        message: 'Invalid parameters. itemId, userId, and positive maxAmount are required.',
        ptMessage: 'Parâmetros inválidos. itemId, userId e maxAmount positivo são necessários.'
      });
    }

    const itemState = getAuctionState(itemId);

    if (itemState.status === 'CLOSED') {
      return reply.status(400).send({
        success: false,
        message: 'Auction is closed. Cannot configure auto-bids.',
        ptMessage: 'Leilão fechado. Não é possível configurar lances automáticos.'
      });
    }

    try {
      const current = await getCurrentBid(itemId);
      const minBid = current ? current.amount + 10 : 10;

      if (maxAmount < minBid) {
        return reply.status(400).send({
          success: false,
          message: `Limit too low. Auto-bid max must be at least $${minBid}.`,
          ptMessage: `Limite muito baixo. O lance automático máximo deve ser de pelo menos $${minBid}.`
        });
      }

      await setAutoBid(itemId, userId, maxAmount);

      const room = `item:${itemId}`;
      const configMsg = {
        en: `User ${userId} set auto-bid limit to $${maxAmount}.`,
        pt: `Usuário ${userId} configurou limite de lance automático para $${maxAmount}.`
      };
      await addEventToHistory(itemId, 'AUTO_BID_CONFIGURED', configMsg);

      io.to(room).emit('system_event', {
        itemId,
        type: 'AUTO_BID_CONFIGURED',
        message: configMsg
      });

      if (!current || current.user !== userId) {
        triggerAutoBids(io, itemId);
      }

      return {
        success: true,
        message: 'Auto-bid limit configured!',
        ptMessage: 'Limite de lance automático configurado!'
      };
    } catch (err: any) {
      server.log.error(err);
      return reply.status(500).send({ success: false, error: 'Internal Server Error' });
    }
  });

  // POST /api/auction/start — Start the auction
  server.post('/api/auction/start', async (request, reply) => {
    const { itemId, durationSeconds } = request.body as AdminControlBody;
    const duration = durationSeconds || 60;

    try {
      startAuctionTimer(io, itemId, duration);
      return {
        success: true,
        message: 'Auction started!',
        ptMessage: 'Leilão iniciado!'
      };
    } catch (err: any) {
      server.log.error(err);
      return reply.status(500).send({ success: false, error: 'Internal Server Error' });
    }
  });

  // POST /api/auction/reset — Reset auction state
  server.post('/api/auction/reset', async (request, reply) => {
    const { itemId } = request.body as AdminControlBody;

    try {
      const timer = getTimerInterval(itemId);
      if (timer) {
        clearInterval(timer);
        setTimerInterval(itemId, null);
      }
      const abTimeout = getAutoBidTimeout(itemId);
      if (abTimeout) {
        clearTimeout(abTimeout);
        setAutoBidTimeout(itemId, null);
      }

      await resetAuctionState(itemId);

      const itemState = getAuctionState(itemId);
      itemState.status = 'WAITING';
      itemState.remainingSeconds = 60;
      itemState.durationSeconds = 60;

      setSystemBotEnabled(itemId, false);
      setWinnerPreference(itemId, 'none');

      const room = `item:${itemId}`;
      io.to(room).emit('auction_reset', {
        itemId,
        status: itemState.status,
        remainingSeconds: itemState.remainingSeconds,
        durationSeconds: itemState.durationSeconds,
        config: {
          systemBotEnabled: isSystemBotEnabled(itemId),
          winnerPreference: getWinnerPreference(itemId)
        }
      });

      const resetMsg = {
        en: 'Auction state reset by administrator.',
        pt: 'O estado do leilão foi reiniciado pelo administrador.'
      };
      await addEventToHistory(itemId, 'AUCTION_RESET', resetMsg);

      io.to(room).emit('system_event', {
        itemId,
        type: 'AUCTION_RESET',
        message: resetMsg
      });

      return {
        success: true,
        message: 'Auction reset successfully!',
        ptMessage: 'Leilão reiniciado com sucesso!'
      };
    } catch (err: any) {
      server.log.error(err);
      return reply.status(500).send({ success: false, error: 'Internal Server Error' });
    }
  });

  // POST /api/auction/config — Configure system bot and winner preference
  server.post('/api/auction/config', async (request, reply) => {
    const { itemId = 'item1', systemBotEnabled: botEnabled, winnerPreference: preference } = request.body as ConfigBody & { itemId?: string };

    setSystemBotEnabled(itemId, !!botEnabled);
    if (['user', 'system', 'none'].includes(preference)) {
      setWinnerPreference(itemId, preference);
    }

    const room = `item:${itemId}`;

    io.to(room).emit('config_change', {
      itemId,
      systemBotEnabled: isSystemBotEnabled(itemId),
      winnerPreference: getWinnerPreference(itemId)
    });

    const updateMsg = {
      en: `System config updated: Bot Enabled = ${isSystemBotEnabled(itemId)}, Winner Preference = ${getWinnerPreference(itemId)}.`,
      pt: `Configuração atualizada: Bot Ativo = ${isSystemBotEnabled(itemId)}, Preferência de Vendedor = ${getWinnerPreference(itemId)}.`
    };
    await addEventToHistory(itemId, 'CONFIG_UPDATED', updateMsg);

    io.to(room).emit('system_event', {
      itemId,
      type: 'CONFIG_UPDATED',
      message: updateMsg
    });

    if (isSystemBotEnabled(itemId)) {
      triggerAutoBids(io, itemId);
    }

    return {
      success: true,
      systemBotEnabled: isSystemBotEnabled(itemId),
      winnerPreference: getWinnerPreference(itemId)
    };
  });

  // POST /api/auction/stress — High-concurrency load testing
  server.post('/api/auction/stress', async (request, reply) => {
    const { itemId, concurrency = 1000, virtualUsers = 20, strategy = 'race', delayMs = 5, multiLot = false } = request.body as StressBody;

    const itemsToTest = multiLot ? ['item1', 'item2', 'item3', 'item4', 'item5'] : [itemId];

    // Ensure all target auctions are active (OPEN) before testing
    for (const targetId of itemsToTest) {
      const itemState = getAuctionState(targetId);
      if (itemState.status === 'CLOSED' || itemState.status === 'WAITING') {
        startAuctionTimer(io, targetId, 60);
      }
    }

    const startTime = process.hrtime();

    const runBiddingSequence = async (targetId: string, itemConcurrency: number) => {
      const itemPromises = [];

      if (strategy === 'dispute') {
        const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

        for (let i = 0; i < itemConcurrency; i++) {
          const userIndex = (i % virtualUsers) + 1;
          const virtualUser = `v_user_${userIndex}`;

          if (delayMs > 0 && i > 0) {
            await sleep(delayMs);
          }

          itemPromises.push(
            (async () => {
              const current = await getCurrentBid(targetId);
              const currentAmt = current ? current.amount : 0;
              const bidAmount = currentAmt + 10;

              return server.inject({
                method: 'POST',
                url: '/api/bid',
                payload: { itemId: targetId, userId: virtualUser, bidAmount }
              });
            })()
          );
        }
      } else {
        const current = await getCurrentBid(targetId);
        const startBid = current ? current.amount : 0;

        for (let i = 0; i < itemConcurrency; i++) {
          const userIndex = (i % virtualUsers) + 1;
          const virtualUser = `v_user_${userIndex}`;
          const bidAmount = startBid + 10 + Math.floor(i / 10) * 10 + (i % 2 === 0 ? 5 : 0);

          itemPromises.push(
            server.inject({
              method: 'POST',
              url: '/api/bid',
              payload: { itemId: targetId, userId: virtualUser, bidAmount }
            })
          );
        }
      }

      return Promise.all(itemPromises);
    };

    let results: any[] = [];
    if (multiLot) {
      const bidsPerItem = Math.floor(concurrency / itemsToTest.length);
      const sequencePromises = itemsToTest.map(id => runBiddingSequence(id, bidsPerItem));
      const resultsArrays = await Promise.all(sequencePromises);
      results = resultsArrays.flat();
    } else {
      results = await runBiddingSequence(itemId, concurrency);
    }

    const diff = process.hrtime(startTime);
    const durationMs = diff[0] * 1000 + diff[1] / 1000000;

    let successCount = 0;
    let blockedCount = 0;
    let errorCount = 0;

    for (const res of results) {
      try {
        const body = JSON.parse(res.payload);
        if (res.statusCode === 200 && body.success) {
          successCount++;
        } else {
          blockedCount++;
        }
      } catch (e) {
        errorCount++;
      }
    }

    const actualConcurrency = results.length;
    const throughput = (actualConcurrency / (durationMs / 1000)).toFixed(1);

    return {
      success: true,
      totalBids: actualConcurrency,
      successCount,
      blockedCount,
      errorCount,
      durationMs: Number(durationMs.toFixed(1)),
      throughput: Number(throughput),
      avgLatencyMs: Number((durationMs / actualConcurrency).toFixed(2))
    };
  });
}
