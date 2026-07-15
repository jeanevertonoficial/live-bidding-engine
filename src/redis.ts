import { Redis } from 'ioredis';
import dotenv from 'dotenv';

dotenv.config();

const redisUrl = process.env.REDIS_URL || 'redis://127.0.0.1:6379';
export const redis = new Redis(redisUrl);

// Extend the ioredis interface to include our custom Lua script command
declare module 'ioredis' {
  interface Redis {
    placeBidScript(
      amountKey: string,
      userKey: string,
      newAmount: string | number,
      newUser: string
    ): Promise<string | null>;
  }
}

// Define the Lua script for atomic bid processing
redis.defineCommand('placeBidScript', {
  numberOfKeys: 2,
  lua: `
    local amountKey = KEYS[1]
    local userKey = KEYS[2]
    local newAmount = tonumber(ARGV[1])
    local newUser = ARGV[2]

    local currentAmountStr = redis.call('get', amountKey)
    local currentAmount = currentAmountStr and tonumber(currentAmountStr) or 0

    if not currentAmountStr or newAmount > currentAmount then
      redis.call('set', amountKey, tostring(newAmount))
      redis.call('set', userKey, newUser)
      return tostring(newAmount)
    else
      return nil
    end
  `
});

/**
 * Places a bid atomically using the Lua script.
 * Returns the new bid amount if successful, or null if the bid was not higher than the current.
 */
export async function placeBid(
  itemId: string,
  userId: string,
  bidAmount: number,
  isAuto: boolean = false
): Promise<number | null> {
  const amountKey = `bid:${itemId}:amount`;
  const userKey = `bid:${itemId}:user`;

  const result = await redis.placeBidScript(amountKey, userKey, bidAmount, userId);
  if (result === null) {
    return null;
  }

  const newAmount = Number(result);
  // Persist bid to Redis history list
  await addBidToHistory(itemId, userId, newAmount, isAuto);

  return newAmount;
}

/**
 * Persists a successful bid in the history list in Redis (caps at 30).
 */
export async function addBidToHistory(
  itemId: string,
  userId: string,
  amount: number,
  isAuto: boolean
): Promise<void> {
  const key = `bid_history:${itemId}`;
  const data = JSON.stringify({ userId, amount, isAuto, timestamp: Date.now() });
  await redis.rpush(key, data);
  await redis.ltrim(key, -30, -1);
}

/**
 * Retrieves the bids history for a given item.
 */
export async function getBidHistory(itemId: string): Promise<any[]> {
  const key = `bid_history:${itemId}`;
  const list = await redis.lrange(key, 0, -1);
  return list.map((item: string) => JSON.parse(item));
}

/**
 * Persists a system event in the history list in Redis (caps at 35).
 */
export async function addEventToHistory(
  itemId: string,
  type: string,
  messageObj: { en: string; pt: string }
): Promise<void> {
  const key = `event_history:${itemId}`;
  const data = JSON.stringify({ type, message: messageObj, timestamp: Date.now() });
  await redis.rpush(key, data);
  await redis.ltrim(key, -35, -1);
}

/**
 * Retrieves the system events history for a given item.
 */
export async function getEventHistory(itemId: string): Promise<any[]> {
  const key = `event_history:${itemId}`;
  const list = await redis.lrange(key, 0, -1);
  return list.map((item: string) => JSON.parse(item));
}

/**
 * Retrieves the current highest bid details for a given item.
 */
export async function getCurrentBid(
  itemId: string
): Promise<{ amount: number; user: string | null } | null> {
  const amountKey = `bid:${itemId}:amount`;
  const userKey = `bid:${itemId}:user`;

  const [amountStr, user] = await redis.mget(amountKey, userKey);

  if (!amountStr) {
    return null;
  }

  return {
    amount: Number(amountStr),
    user: user || null
  };
}

/**
 * Stores an auto-bid configuration (maximum limit) for a user on a specific item.
 */
export async function setAutoBid(
  itemId: string,
  userId: string,
  maxAmount: number
): Promise<void> {
  const key = `auto_bids:${itemId}`;
  await redis.hset(key, userId, maxAmount.toString());
}

/**
 * Retrieves all configured auto-bids (user mappings to max amount limit) for an item.
 */
export async function getAutoBids(
  itemId: string
): Promise<Record<string, number>> {
  const key = `auto_bids:${itemId}`;
  const data = await redis.hgetall(key);
  const result: Record<string, number> = {};
  for (const [user, val] of Object.entries(data)) {
    result[user] = Number(val);
  }
  return result;
}

/**
 * Clears all auto-bids for a given item.
 */
export async function clearAutoBids(itemId: string): Promise<void> {
  const key = `auto_bids:${itemId}`;
  await redis.del(key);
}

/**
 * Resets the current bid keys, auto-bids, and histories for a given item.
 */
export async function resetAuctionState(itemId: string): Promise<void> {
  const amountKey = `bid:${itemId}:amount`;
  const userKey = `bid:${itemId}:user`;
  const autoBidsKey = `auto_bids:${itemId}`;
  const bidsHistoryKey = `bid_history:${itemId}`;
  const eventHistoryKey = `event_history:${itemId}`;
  await redis.del(amountKey, userKey, autoBidsKey, bidsHistoryKey, eventHistoryKey);
}

