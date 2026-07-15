/**
 * Auto-Bidding Engine
 *
 * Scans registered auto-bid limits, calculates the best contender,
 * places incremental counter-bids, and manages the system bot competition logic.
 */

import type { Server as SocketServer } from 'socket.io';
import { placeBid, getCurrentBid, getAutoBids, addEventToHistory } from './redis.js';
import {
  getAuctionState,
  getAutoBidTimeout,
  setAutoBidTimeout,
  isSystemBotEnabled,
  getWinnerPreference,
  handleBidPlaced
} from './auction.js';

/**
 * Scans auto-bids and schedules automated responses if limits allow.
 * Includes system bot injection based on winner preference configuration.
 * Recurses with 800ms delay to create visible bidding wars.
 */
export async function triggerAutoBids(io: SocketServer, itemId: string) {
  const existingTimeout = getAutoBidTimeout(itemId);
  if (existingTimeout) {
    clearTimeout(existingTimeout);
  }

  const timeout = setTimeout(async () => {
    const itemState = getAuctionState(itemId);
    if (itemState.status === 'CLOSED' || itemState.status === 'WAITING') {
      return;
    }

    const current = await getCurrentBid(itemId);
    if (!current) return;

    const autoBids = await getAutoBids(itemId);

    // If system bot is enabled, inject its limit dynamically
    if (isSystemBotEnabled(itemId)) {
      const winnerPref = getWinnerPreference(itemId);

      // Find highest user limit
      let highestUserLimit = 0;
      for (const [userId, maxAmount] of Object.entries(autoBids)) {
        if (userId !== 'system_bot' && maxAmount > highestUserLimit) {
          highestUserLimit = maxAmount;
        }
      }

      const currentAmt = current.amount;
      const currentHighestLimit = Math.max(highestUserLimit, currentAmt);

      let systemBotMax = 150; // default base limit
      if (winnerPref === 'user') {
        systemBotMax = currentHighestLimit > 10 ? currentHighestLimit - 10 : 0;
      } else if (winnerPref === 'system') {
        systemBotMax = currentHighestLimit + 100;
      } else {
        systemBotMax = 150;
      }

      autoBids['system_bot'] = systemBotMax;
    }

    // Find the best auto-bid contender
    let bestContender: { userId: string; maxAmount: number } | null = null;
    for (const [userId, maxAmount] of Object.entries(autoBids)) {
      if (userId !== current.user && maxAmount > current.amount) {
        if (!bestContender || maxAmount > bestContender.maxAmount) {
          bestContender = { userId, maxAmount };
        }
      }
    }

    if (bestContender) {
      const increment = 10;
      let nextAmount = current.amount + increment;
      if (nextAmount > bestContender.maxAmount) {
        nextAmount = bestContender.maxAmount;
      }

      if (nextAmount > current.amount) {
        const newAmount = await placeBid(itemId, bestContender.userId, nextAmount, true);

        if (newAmount !== null) {
          const room = `item:${itemId}`;

          io.to(room).emit('new_bid', {
            itemId,
            userId: bestContender.userId,
            bidAmount: newAmount,
            isAuto: true
          });

          const triggerMsg = {
            en: `System auto-bid placed: $${newAmount} for User ${bestContender.userId}.`,
            pt: `Lance automático do sistema: $${newAmount} para o Usuário ${bestContender.userId}.`
          };
          await addEventToHistory(itemId, 'AUTO_BID_TRIGGERED', triggerMsg);

          io.to(room).emit('system_event', {
            itemId,
            type: 'AUTO_BID_TRIGGERED',
            message: triggerMsg
          });

          // Extend timer if necessary
          handleBidPlaced(io, itemId);

          // Recurse to handle competing auto-bids
          triggerAutoBids(io, itemId);
        }
      }
    }
  }, 800); // 800ms delay to make the bidding war visually observable

  setAutoBidTimeout(itemId, timeout);
}
