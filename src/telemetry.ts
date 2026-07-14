/**
 * System Telemetry
 *
 * Periodically broadcasts CPU usage, memory, WebSocket connection count,
 * and Redis health status to all connected clients.
 */

import type { Server as SocketServer } from 'socket.io';
import { redis } from './redis.js';

let startUsage = process.cpuUsage();
let startTimeStamp = process.hrtime();

/**
 * Initializes the periodic telemetry broadcast loop.
 * Emits `system_stats` every 2 seconds to all clients in the `item:item1` room.
 */
export function startTelemetryBroadcast(io: SocketServer) {
  setInterval(() => {
    const elapsedUsage = process.cpuUsage(startUsage);
    const elapsedTime = process.hrtime(startTimeStamp);

    const elapsedTimeUs = elapsedTime[0] * 1_000_000 + elapsedTime[1] / 1000;
    const totalCpuUs = elapsedUsage.user + elapsedUsage.system;
    const cpuPercent = elapsedTimeUs > 0 ? (totalCpuUs / elapsedTimeUs) * 100 : 0;

    startUsage = process.cpuUsage();
    startTimeStamp = process.hrtime();

    const memUsage = process.memoryUsage();
    const rssMb = (memUsage.rss / 1024 / 1024).toFixed(1);

    const redisStatus = redis.status;

    io.to('item:item1').emit('system_stats', {
      cpu: Number(cpuPercent.toFixed(1)),
      memory: Number(rssMb),
      clientsCount: io.engine.clientsCount,
      redisStatus: redisStatus === 'ready' ? 'connected' : 'disconnected'
    });
  }, 2000);
}
