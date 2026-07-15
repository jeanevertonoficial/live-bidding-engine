/**
 * Shared type definitions for the Live Bidding Engine.
 */

export type AuctionStatus = 'WAITING' | 'OPEN' | 'GOING_ONCE' | 'GOING_TWICE' | 'CLOSED';
export type WinnerPreference = 'user' | 'system' | 'none';

export interface AuctionState {
  itemId: string;
  status: AuctionStatus;
  remainingSeconds: number;
  durationSeconds: number;
}

export interface BidBody {
  itemId: string;
  userId: string;
  bidAmount: number;
}

export interface AutoBidBody {
  itemId: string;
  userId: string;
  maxAmount: number;
}

export interface AdminControlBody {
  itemId: string;
  durationSeconds?: number;
}

export interface ConfigBody {
  systemBotEnabled: boolean;
  winnerPreference: WinnerPreference;
}

export interface StressBody {
  itemId: string;
  concurrency?: number;
  virtualUsers?: number;
  strategy?: 'race' | 'dispute';
  delayMs?: number;
  multiLot?: boolean;
}

export interface BilingualMessage {
  en: string;
  pt: string;
}
