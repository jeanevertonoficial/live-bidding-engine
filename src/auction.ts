/**
 * Auction State Machine
 *
 * Manages the full auction lifecycle: WAITING → OPEN → GOING_ONCE → GOING_TWICE → CLOSED.
 * Handles countdown ticking, late-bid timer extensions (anti-sniper), and winner declaration.
 */

import type { Server as SocketServer } from 'socket.io';
import type { AuctionState, AuctionStatus, WinnerPreference } from './types.js';
import {
  getCurrentBid,
  clearAutoBids,
  addEventToHistory,
  getBidHistory,
  getEventHistory
} from './redis.js';

// ─── Item-Specific State Definition ──────────────────────────────────────────────

export interface AuctionItemState {
  itemId: string;
  status: AuctionStatus;
  remainingSeconds: number;
  durationSeconds: number;
  timerInterval: NodeJS.Timeout | null;
  autoBidTimeout: NodeJS.Timeout | null;
  systemBotEnabled: boolean;
  winnerPreference: WinnerPreference;
}

const itemStates: Record<string, AuctionItemState> = {};

export function getOrCreateItemState(itemId: string): AuctionItemState {
  if (!itemStates[itemId]) {
    itemStates[itemId] = {
      itemId,
      status: 'WAITING',
      remainingSeconds: 60,
      durationSeconds: 60,
      timerInterval: null,
      autoBidTimeout: null,
      systemBotEnabled: false,
      winnerPreference: 'none'
    };
  }
  return itemStates[itemId];
}

export function getAuctionState(itemId: string): AuctionItemState {
  return getOrCreateItemState(itemId);
}

// ─── State Accessors ────────────────────────────────────────────────────────────

export function getTimerInterval(itemId: string) { return getOrCreateItemState(itemId).timerInterval; }
export function setTimerInterval(itemId: string, v: NodeJS.Timeout | null) { getOrCreateItemState(itemId).timerInterval = v; }

export function getAutoBidTimeout(itemId: string) { return getOrCreateItemState(itemId).autoBidTimeout; }
export function setAutoBidTimeout(itemId: string, v: NodeJS.Timeout | null) { getOrCreateItemState(itemId).autoBidTimeout = v; }

export function isSystemBotEnabled(itemId: string) { return getOrCreateItemState(itemId).systemBotEnabled; }
export function setSystemBotEnabled(itemId: string, v: boolean) { getOrCreateItemState(itemId).systemBotEnabled = v; }

export function getWinnerPreference(itemId: string) { return getOrCreateItemState(itemId).winnerPreference; }
export function setWinnerPreference(itemId: string, v: WinnerPreference) { getOrCreateItemState(itemId).winnerPreference = v; }

// ─── Timer & State Machine ──────────────────────────────────────────────────────

/**
 * Starts (or restarts) the auction countdown timer.
 * Broadcasts state changes and stage alerts (GOING_ONCE, GOING_TWICE, CLOSED).
 */
export function startAuctionTimer(io: SocketServer, itemId: string, durationSeconds: number) {
  const state = getOrCreateItemState(itemId);

  if (state.timerInterval) {
    clearInterval(state.timerInterval);
  }

  state.status = 'OPEN';
  state.remainingSeconds = durationSeconds;
  state.durationSeconds = durationSeconds;

  const room = `item:${itemId}`;
  io.to(room).emit('auction_state_change', {
    itemId,
    status: state.status,
    remainingSeconds: state.remainingSeconds,
    durationSeconds: state.durationSeconds
  });

  const startMsg = {
    en: `Auction started! Duration: ${durationSeconds} seconds.`,
    pt: `Leilão iniciado! Duração: ${durationSeconds} segundos.`
  };
  addEventToHistory(itemId, 'AUCTION_STARTED', startMsg).catch(console.error);

  io.to(room).emit('system_event', {
    itemId,
    type: 'AUCTION_STARTED',
    message: startMsg
  });

  state.timerInterval = setInterval(async () => {
    state.remainingSeconds--;

    const previousStatus = state.status;
    if (state.remainingSeconds <= 0) {
      state.remainingSeconds = 0;
      state.status = 'CLOSED';
      clearInterval(state.timerInterval!);
      state.timerInterval = null;
      await clearAutoBids(itemId);
    } else if (state.remainingSeconds <= 5) {
      state.status = 'GOING_TWICE';
    } else if (state.remainingSeconds <= 15) {
      state.status = 'GOING_ONCE';
    } else {
      state.status = 'OPEN';
    }

    // Broadcast tick info
    io.to(room).emit('auction_tick', {
      itemId,
      status: state.status,
      remainingSeconds: state.remainingSeconds
    });

    // Broadcast stage changes
    if (state.status !== previousStatus) {
      io.to(room).emit('auction_state_change', {
        itemId,
        status: state.status,
        remainingSeconds: state.remainingSeconds,
        durationSeconds: state.durationSeconds
      });

      if (state.status === 'GOING_ONCE') {
        const msg = {
          en: "Going once! (Dou-lhe uma!)",
          pt: "Dou-lhe uma! Algum outro lance?"
        };
        await addEventToHistory(itemId, 'GOING_ONCE', msg);
        io.to(room).emit('system_event', {
          itemId,
          type: 'GOING_ONCE',
          message: msg
        });
      } else if (state.status === 'GOING_TWICE') {
        const msg = {
          en: "Going twice! (Dou-lhe duas!)",
          pt: "Dou-lhe duas! Dou-lhe..."
        };
        await addEventToHistory(itemId, 'GOING_TWICE', msg);
        io.to(room).emit('system_event', {
          itemId,
          type: 'GOING_TWICE',
          message: msg
        });
      } else if (state.status === 'CLOSED') {
        const current = await getCurrentBid(itemId);
        const winnerMsgEn = current
          ? `SOLD! Item won by ${current.user} for $${current.amount}!`
          : "Auction closed with no bids.";
        const winnerMsgPt = current
          ? `VENDIDO! O item foi arrematado por ${current.user} por $${current.amount}!`
          : "Leilão encerrado sem lances.";

        const msg = {
          en: winnerMsgEn,
          pt: winnerMsgPt
        };
        await addEventToHistory(itemId, 'CLOSED', msg);
        io.to(room).emit('system_event', {
          itemId,
          type: 'CLOSED',
          message: msg
        });
      }
    }
  }, 1000);
}

/**
 * Extends the timer by 15s if a bid is placed in late stages (anti-sniper).
 */
export function handleBidPlaced(io: SocketServer, itemId: string) {
  const state = getOrCreateItemState(itemId);
  if (
    state.status === 'GOING_ONCE' ||
    state.status === 'GOING_TWICE' ||
    (state.status === 'OPEN' && state.remainingSeconds <= 15)
  ) {
    state.remainingSeconds = 15;
    state.status = 'OPEN';

    const room = `item:${itemId}`;
    io.to(room).emit('auction_state_change', {
      itemId,
      status: state.status,
      remainingSeconds: state.remainingSeconds,
      durationSeconds: state.durationSeconds
    });

    const msg = {
      en: "Late bid received! Auction extended by 15 seconds.",
      pt: "Lance recebido no final! Leilão estendido por mais 15 segundos."
    };
    addEventToHistory(itemId, 'TIMER_EXTENDED', msg).catch(console.error);

    io.to(room).emit('system_event', {
      itemId,
      type: 'TIMER_EXTENDED',
      message: msg
    });
  }
}

/**
 * Sends the current auction state and config to a newly connected socket.
 */
export async function sendCurrentState(socket: any, itemId: string, logger: any) {
  try {
    const current = await getCurrentBid(itemId);
    const state = getOrCreateItemState(itemId);
    const bidsHistory = await getBidHistory(itemId);
    const eventHistory = await getEventHistory(itemId);
    socket.emit('current_state', {
      itemId,
      currentBid: current?.amount || 0,
      currentUser: current?.user || null,
      auction: {
        status: state.status,
        remainingSeconds: state.remainingSeconds,
        durationSeconds: state.durationSeconds
      },
      config: {
        systemBotEnabled: state.systemBotEnabled,
        winnerPreference: state.winnerPreference
      },
      bidsHistory,
      eventHistory
    });
  } catch (err: any) {
    logger.error(err, `Error fetching current state for item:${itemId}`);
  }
}
