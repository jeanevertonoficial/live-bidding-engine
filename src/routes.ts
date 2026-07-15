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
  resetAuctionState
} from './redis.js';
import {
  auctionState,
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

    if (auctionState.status === 'CLOSED') {
      return reply.status(400).send({
        success: false,
        message: 'Auction is closed. Bids are no longer accepted.',
        ptMessage: 'O leilão está fechado. Novos lances não são mais aceitos.'
      });
    }

    if (auctionState.status === 'WAITING') {
      return reply.status(400).send({
        success: false,
        message: 'Auction has not started yet.',
        ptMessage: 'O leilão ainda não começou.'
      });
    }

    try {
      const newAmount = await placeBid(itemId, userId, bidAmount);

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

    if (auctionState.status === 'CLOSED') {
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
      io.to(room).emit('system_event', {
        type: 'AUTO_BID_CONFIGURED',
        message: {
          en: `User ${userId} set auto-bid limit to $${maxAmount}.`,
          pt: `Usuário ${userId} configurou limite de lance automático para $${maxAmount}.`
        }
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
      const timer = getTimerInterval();
      if (timer) {
        clearInterval(timer);
        setTimerInterval(null);
      }
      const abTimeout = getAutoBidTimeout();
      if (abTimeout) {
        clearTimeout(abTimeout);
        setAutoBidTimeout(null);
      }

      await resetAuctionState(itemId);

      auctionState.status = 'WAITING';
      auctionState.remainingSeconds = 60;
      auctionState.durationSeconds = 60;

      setSystemBotEnabled(false);
      setWinnerPreference('none');

      const room = `item:${itemId}`;
      io.to(room).emit('auction_reset', {
        status: auctionState.status,
        remainingSeconds: auctionState.remainingSeconds,
        durationSeconds: auctionState.durationSeconds,
        config: {
          systemBotEnabled: isSystemBotEnabled(),
          winnerPreference: getWinnerPreference()
        }
      });

      io.to(room).emit('system_event', {
        type: 'AUCTION_RESET',
        message: {
          en: 'Auction state reset by administrator.',
          pt: 'O estado do leilão foi reiniciado pelo administrador.'
        }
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
    const { systemBotEnabled: botEnabled, winnerPreference: preference } = request.body as ConfigBody;

    setSystemBotEnabled(!!botEnabled);
    if (['user', 'system', 'none'].includes(preference)) {
      setWinnerPreference(preference);
    }

    const room = `item:item1`;

    io.to(room).emit('config_change', {
      systemBotEnabled: isSystemBotEnabled(),
      winnerPreference: getWinnerPreference()
    });

    io.to(room).emit('system_event', {
      type: 'CONFIG_UPDATED',
      message: {
        en: `System config updated: Bot Enabled = ${isSystemBotEnabled()}, Winner Preference = ${getWinnerPreference()}.`,
        pt: `Configuração atualizada: Bot Ativo = ${isSystemBotEnabled()}, Preferência de Vendedor = ${getWinnerPreference()}.`
      }
    });

    if (isSystemBotEnabled()) {
      triggerAutoBids(io, 'item1');
    }

    return {
      success: true,
      systemBotEnabled: isSystemBotEnabled(),
      winnerPreference: getWinnerPreference()
    };
  });

  // POST /api/auction/stress — High-concurrency load testing
  server.post('/api/auction/stress', async (request, reply) => {
    const { itemId, concurrency = 1000, virtualUsers = 20, strategy = 'race', delayMs = 5 } = request.body as StressBody;

    if (auctionState.status === 'CLOSED' || auctionState.status === 'WAITING') {
      return reply.status(400).send({
        success: false,
        message: 'Auction is not active. Start the auction before running stress test.',
        ptMessage: 'Leilão inativo. Inicie o leilão antes de rodar o teste de estresse.'
      });
    }

    const startTime = process.hrtime();
    const promises = [];

    if (strategy === 'dispute') {
      const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

      for (let i = 0; i < concurrency; i++) {
        const userIndex = (i % virtualUsers) + 1;
        const virtualUser = `v_user_${userIndex}`;

        if (delayMs > 0 && i > 0) {
          await sleep(delayMs);
        }

        promises.push(
          (async () => {
            const current = await getCurrentBid(itemId);
            const currentAmt = current ? current.amount : 0;
            const bidAmount = currentAmt + 10;

            return server.inject({
              method: 'POST',
              url: '/api/bid',
              payload: { itemId, userId: virtualUser, bidAmount }
            });
          })()
        );
      }
    } else {
      const current = await getCurrentBid(itemId);
      const startBid = current ? current.amount : 0;

      for (let i = 0; i < concurrency; i++) {
        const userIndex = (i % virtualUsers) + 1;
        const virtualUser = `v_user_${userIndex}`;
        const bidAmount = startBid + 10 + Math.floor(i / 10) * 10 + (i % 2 === 0 ? 5 : 0);

        promises.push(
          server.inject({
            method: 'POST',
            url: '/api/bid',
            payload: { itemId, userId: virtualUser, bidAmount }
          })
        );
      }
    }

    const results = await Promise.all(promises);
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

    const throughput = (concurrency / (durationMs / 1000)).toFixed(1);

    return {
      success: true,
      totalBids: concurrency,
      successCount,
      blockedCount,
      errorCount,
      durationMs: Number(durationMs.toFixed(1)),
      throughput: Number(throughput),
      avgLatencyMs: Number((durationMs / concurrency).toFixed(2))
    };
  });
}
