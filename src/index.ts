/**
 * Live Bidding Engine — Entry Point
 *
 * Bootstraps the Fastify server, registers plugins (CORS, static files),
 * initializes Socket.io, and wires up all modules.
 */

import Fastify from 'fastify';
import cors from '@fastify/cors';
import fastifyStatic from '@fastify/static';
import { Server as SocketServer } from 'socket.io';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

import { registerRoutes } from './routes.js';
import { sendCurrentState } from './auction.js';
import { startTelemetryBroadcast } from './telemetry.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const port = Number(process.env.PORT) || 3000;

// ─── Server Setup ───────────────────────────────────────────────────────────────

const server = Fastify({ logger: true });

await server.register(cors, {
  origin: '*',
  methods: ['GET', 'POST']
});

await server.register(fastifyStatic, {
  root: path.join(__dirname, '../public'),
  prefix: '/',
});

// ─── Socket.io Setup ────────────────────────────────────────────────────────────

const io = new SocketServer(server.server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

// ─── Register API Routes ────────────────────────────────────────────────────────

registerRoutes(server, io);

// ─── WebSocket Connection Handling ──────────────────────────────────────────────

io.on('connection', async (socket) => {
  server.log.info(`Client connected: ${socket.id}`);

  const queryItemId = socket.handshake.query.itemId as string;
  if (queryItemId) {
    const room = `item:${queryItemId}`;
    await socket.join(room);
    server.log.info(`Client ${socket.id} joined room ${room} on connection`);
    await sendCurrentState(socket, queryItemId, server.log);
  }

  socket.on('join', async (itemId: string) => {
    if (!itemId) return;
    const room = `item:${itemId}`;
    await socket.join(room);
    server.log.info(`Client ${socket.id} joined room ${room} via join event`);
    await sendCurrentState(socket, itemId, server.log);
  });

  socket.on('disconnect', () => {
    server.log.info(`Client disconnected: ${socket.id}`);
  });
});

// ─── Start Telemetry ────────────────────────────────────────────────────────────

startTelemetryBroadcast(io);

// ─── Boot ───────────────────────────────────────────────────────────────────────

const start = async () => {
  try {
    await server.listen({ port, host: '0.0.0.0' });
    console.log(`Server is running at http://localhost:${port}`);
  } catch (err) {
    server.log.error(err);
    process.exit(1);
  }
};

start();
