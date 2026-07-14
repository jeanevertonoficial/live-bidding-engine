/**
 * Auction State Machine
 *
 * Manages the full auction lifecycle: WAITING → OPEN → GOING_ONCE → GOING_TWICE → CLOSED.
 * Handles countdown ticking, late-bid timer extensions (anti-sniper), and winner declaration.
 */

import type { Server as SocketServer } from 'socket.io';
import type { AuctionState, WinnerPreference } from './types.js';
import { getCurrentBid, clearAutoBids } from './redis.js';

// ─── Mutable State ──────────────────────────────────────────────────────────────

export const auctionState: AuctionState = {
  itemId: 'item1',
  status: 'WAITING',
  remainingSeconds: 60,
  durationSeconds: 60
};

let timerInterval: NodeJS.Timeout | null = null;
let autoBidTimeout: NodeJS.Timeout | null = null;
let systemBotEnabled = false;
let winnerPreference: WinnerPreference = 'none';

// ─── State Accessors ────────────────────────────────────────────────────────────

export function getTimerInterval() { return timerInterval; }
export function setTimerInterval(v: NodeJS.Timeout | null) { timerInterval = v; }

export function getAutoBidTimeout() { return autoBidTimeout; }
export function setAutoBidTimeout(v: NodeJS.Timeout | null) { autoBidTimeout = v; }

export function isSystemBotEnabled() { return systemBotEnabled; }
export function setSystemBotEnabled(v: boolean) { systemBotEnabled = v; }

export function getWinnerPreference() { return winnerPreference; }
export function setWinnerPreference(v: WinnerPreference) { winnerPreference = v; }

// ─── Timer & State Machine ──────────────────────────────────────────────────────

/**
 * Starts (or restarts) the auction countdown timer.
 * Broadcasts state changes and stage alerts (GOING_ONCE, GOING_TWICE, CLOSED).
 */
export function startAuctionTimer(io: SocketServer, itemId: string, durationSeconds: number) {
  if (timerInterval) {
    clearInterval(timerInterval);
  }

  auctionState.status = 'OPEN';
  auctionState.remainingSeconds = durationSeconds;
  auctionState.durationSeconds = durationSeconds;

  const room = `item:${itemId}`;
  io.to(room).emit('auction_state_change', {
    status: auctionState.status,
    remainingSeconds: auctionState.remainingSeconds,
    durationSeconds: auctionState.durationSeconds
  });

  io.to(room).emit('system_event', {
    type: 'AUCTION_STARTED',
    message: {
      en: `Auction started! Duration: ${durationSeconds} seconds.`,
      pt: `Leilão iniciado! Duração: ${durationSeconds} segundos.`
    }
  });

  timerInterval = setInterval(async () => {
    auctionState.remainingSeconds--;

    const previousStatus = auctionState.status;
    if (auctionState.remainingSeconds <= 0) {
      auctionState.remainingSeconds = 0;
      auctionState.status = 'CLOSED';
      clearInterval(timerInterval!);
      timerInterval = null;
      await clearAutoBids(itemId);
    } else if (auctionState.remainingSeconds <= 5) {
      auctionState.status = 'GOING_TWICE';
    } else if (auctionState.remainingSeconds <= 15) {
      auctionState.status = 'GOING_ONCE';
    } else {
      auctionState.status = 'OPEN';
    }

    // Broadcast tick info
    io.to(room).emit('auction_tick', {
      status: auctionState.status,
      remainingSeconds: auctionState.remainingSeconds
    });

    // Broadcast stage changes
    if (auctionState.status !== previousStatus) {
      io.to(room).emit('auction_state_change', {
        status: auctionState.status,
        remainingSeconds: auctionState.remainingSeconds,
        durationSeconds: auctionState.durationSeconds
      });

      if (auctionState.status === 'GOING_ONCE') {
        io.to(room).emit('system_event', {
          type: 'GOING_ONCE',
          message: {
            en: "Going once! (Dou-lhe uma!)",
            pt: "Dou-lhe uma! Algum outro lance?"
          }
        });
      } else if (auctionState.status === 'GOING_TWICE') {
        io.to(room).emit('system_event', {
          type: 'GOING_TWICE',
          message: {
            en: "Going twice! (Dou-lhe duas!)",
            pt: "Dou-lhe duas! Dou-lhe..."
          }
        });
      } else if (auctionState.status === 'CLOSED') {
        const current = await getCurrentBid(itemId);
        const winnerMsgEn = current
          ? `SOLD! Item won by ${current.user} for $${current.amount}!`
          : "Auction closed with no bids.";
        const winnerMsgPt = current
          ? `VENDIDO! O item foi arrematado por ${current.user} por $${current.amount}!`
          : "Leilão encerrado sem lances.";

        io.to(room).emit('system_event', {
          type: 'CLOSED',
          message: {
            en: winnerMsgEn,
            pt: winnerMsgPt
          }
        });
      }
    }
  }, 1000);
}

/**
 * Extends the timer by 15s if a bid is placed in late stages (anti-sniper).
 */
export function handleBidPlaced(io: SocketServer, itemId: string) {
  if (
    auctionState.status === 'GOING_ONCE' ||
    auctionState.status === 'GOING_TWICE' ||
    (auctionState.status === 'OPEN' && auctionState.remainingSeconds <= 15)
  ) {
    auctionState.remainingSeconds = 15;
    auctionState.status = 'OPEN';

    const room = `item:${itemId}`;
    io.to(room).emit('auction_state_change', {
      status: auctionState.status,
      remainingSeconds: auctionState.remainingSeconds,
      durationSeconds: auctionState.durationSeconds
    });

    io.to(room).emit('system_event', {
      type: 'TIMER_EXTENDED',
      message: {
        en: "Late bid received! Auction extended by 15 seconds.",
        pt: "Lance recebido no final! Leilão estendido por mais 15 segundos."
      }
    });
  }
}

/**
 * Sends the current auction state and config to a newly connected socket.
 */
export async function sendCurrentState(socket: any, itemId: string, logger: any) {
  try {
    const current = await getCurrentBid(itemId);
    socket.emit('current_state', {
      itemId,
      currentBid: current?.amount || 0,
      currentUser: current?.user || null,
      auction: {
        status: auctionState.status,
        remainingSeconds: auctionState.remainingSeconds,
        durationSeconds: auctionState.durationSeconds
      },
      config: {
        systemBotEnabled,
        winnerPreference
      }
    });
  } catch (err: any) {
    logger.error(err, `Error fetching current state for item:${itemId}`);
  }
}
