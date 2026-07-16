# ─── Base Image ────────────────────────────────────────────────────────────────
FROM node:22-alpine AS base
WORKDIR /usr/src/app

# ─── Development Stage ────────────────────────────────────────────────────────
# Used for hot-reloading development with local code mounting
FROM base AS development
COPY package*.json ./
RUN npm install
COPY tsconfig.json ./
COPY src ./src
COPY public ./public
EXPOSE 3000
CMD ["npm", "run", "dev"]

# ─── Builder Stage ────────────────────────────────────────────────────────────
# Used to compile TypeScript into production-ready JavaScript
FROM base AS builder
COPY package*.json ./
RUN npm install
COPY tsconfig.json ./
COPY src ./src
RUN npm run build

# ─── Production Stage ─────────────────────────────────────────────────────────
# Lightweight final runner containing only build outputs and production dependencies
FROM node:22-alpine AS production
ENV NODE_ENV=production
WORKDIR /usr/src/app

# Copy package descriptors and install only production dependencies
COPY package*.json ./
RUN npm ci --only=production

# Copy compiled files and static web assets
COPY --from=builder /usr/src/app/dist ./dist
COPY public ./public

# Use the non-root 'node' user for security best practices
USER node

EXPOSE 3000

CMD ["node", "dist/index.js"]
