<h1 align="center">⚡ Live Bidding Engine</h1>

<p align="center">
  <strong>A production-grade, real-time auction system built with TypeScript, Fastify, Redis, and WebSockets.</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Fastify-000000?style=for-the-badge&logo=fastify&logoColor=white" alt="Fastify" />
  <img src="https://img.shields.io/badge/Redis-DC382D?style=for-the-badge&logo=redis&logoColor=white" alt="Redis" />
  <img src="https://img.shields.io/badge/Socket.io-010101?style=for-the-badge&logo=socket.io&logoColor=white" alt="Socket.io" />
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white" alt="Node.js" />
</p>

<p align="center">
  <a href="#-english">English</a> •
  <a href="#-português-br">Português (BR)</a>
</p>

---

# 🇺🇸 English

## Overview

**Live Bidding Engine** is a high-performance, real-time auction system designed to demonstrate advanced backend engineering skills — atomic concurrency control, WebSocket-driven state machines, auto-bidding algorithms, and infrastructure stress testing — all wrapped in a premium, cyberpunk-themed dashboard UI.

This project was built as a **senior-level portfolio piece** to showcase expertise in:

- **Distributed Systems & Concurrency**: Atomic bid placement via Redis Lua scripts preventing race conditions under extreme parallel load
- **Real-Time Architecture**: Bidirectional WebSocket communication with Socket.io for instant state propagation across multiple auction rooms
- **State Machine Design**: Server-side auction lifecycle management with late-bid extensions and countdown phases
- **Performance Engineering**: Built-in stress testing engine proving **1,800+ bids/second** throughput with zero data corruption
- **Full-Stack Craftsmanship**: Modern refactored frontend with strict separation of concerns, glassmorphic UI elements, and a bilingual (EN/PT-BR) localization dictionary

## Architecture

<p align="center">
  <img src="docs/assets/architecture.png" alt="System Architecture" 
  style="width:85%;height:auto;margin:0 auto;display:block;border-radius:20px;" />
</p>

```
┌─────────────────┐      WebSocket (Socket.io)      ┌──────────────────────────┐
│  Browser Client  │◄──────────────────────────────►│   Fastify Server (TS)     │
│                  │   new_bid, auction_tick,        │                          │
│  • Bid Controls  │   system_stats, system_event   │  • Auction State Machine │
│  • Auto-Bid UI   │                                │  • Auto-Bid Engine       │
│  • Telemetry     │      REST API (HTTP)           │  • System Bot AI         │
│  • Stress Test   │──────────────────────────────►│  • Stress Test Runner    │
│  • i18n (EN/PT)  │   /api/bid, /api/auction/*     │  • Telemetry Broadcaster │
└─────────────────┘                                 └────────────┬─────────────┘
                                                                 │
                                                    Redis Lua Scripts (Atomic)
                                                                 │
                                                    ┌────────────▼─────────────┐
                                                    │         Redis            │
                                                    │                          │
                                                    │  • bid:{item}:amount     │
                                                    │  • bid:{item}:user       │
                                                    │  • auto_bids:{item}      │
                                                    │  • bid_history:{item}    │
                                                    │  • event_history:{item}  │
                                                    └──────────────────────────┘
```

## Key Features

### 🔒 Atomic Concurrency Control & High Load Handling
Every bid is processed through a **Redis Lua script** that executes atomically — compare-and-set in a single Redis operation. This eliminates race conditions even when thousands of bids arrive simultaneously.

```lua
-- Atomic bid placement: only succeeds if newAmount > currentAmount
local currentAmount = tonumber(redis.call('get', KEYS[1])) or 0
if newAmount > currentAmount then
  redis.call('set', KEYS[1], tostring(newAmount))
  redis.call('set', KEYS[2], newUser)
  return tostring(newAmount)
end
return nil  -- Rejected: race condition prevented
```

### 📦 Redis-Backed Bid & Log Persistence
To support real-time user switching between different lots without losing feed status:
- All valid bids are pushed to a Redis list `bid_history:${itemId}` capped at the last 30 entries.
- System logs (auction start, warning states, extensions) are saved in `event_history:${itemId}` capped at 35 entries.
- Active websocket sessions download and sync history automatically on connection or lot change.

### ⏱️ Auction State Machine
A server-side finite state machine manages the full auction lifecycle independently for each lot:
```
WAITING → OPEN → GOING_ONCE → GOING_TWICE → CLOSED
                    ↑                          │
                    └── Late Bid Extension ─────┘
```
- **WAITING**: Auction hasn't started, bids are rejected.
- **OPEN**: Active bidding period with countdown timer.
- **GOING_ONCE** (≤15s): "Dou-lhe uma!" — urgency phase.
- **GOING_TWICE** (≤5s): "Dou-lhe duas!" — final warning.
- **CLOSED**: Winner declared, bids frozen.
- **Late-Bid Extension**: Any bid placed with <15s remaining resets the timer back to 15s.

### 🤖 Auto-Bidding & System Bot Engine
- **User Auto-Bids**: Users set a maximum limit. The system automatically places incremental counter-bids on their behalf, creating realistic bidding wars with 800ms delays.
- **Configurable System Bot**: A server-side bot that can be configured with three competition profiles:
  - **User Wins**: Bot dynamically caps its limit below the user's, guaranteeing the user wins.
  - **System Bot Wins**: Bot calculates a limit above the user's, guaranteeing the bot wins.
  - **No Preference**: Fair fight with a fixed $150 ceiling.

### 🎛️ Real-Time Multi-Lot Dashboard & Live Previews Modal
- **Lot Switching**: Allows users to focus on individual lots (`item1` to `item5`) from a select dropdown.
- **All Lots Preview Modal**: Access a grid showing all 5 active concurrent lots at once. Features color-coded countdown bars (green → yellow → red) and neon "Cyber Flash" alerts that highlight a lot's card for 800ms when a new bid is accepted.

### 📊 Real-Time System Telemetry
Live performance metrics broadcast every 2 seconds via WebSocket:
- **CPU Usage** — with color-coded progress bar (cyan → yellow → red).
- **Memory RSS** — in megabytes with visual indicator.
- **WebSocket Connections** — active session count.
- **Redis Status** — connection health badge.

### 🔥 Built-In Stress Testing Engine
A dedicated `POST /api/auction/stress` endpoint that fires hundreds of parallel bids using `server.inject()` with `Promise.all()`. Supports:
- **Dispute Strategy**: Adds configurable **stagger delays** (in ms) to simulate realistic pacing.
- **Multi-Lot Mode**: Distributes load across all 5 active lot timers concurrently.

| Metric | Example Result |
|---|---|
| Total Bids Fired | 1000 |
| Bids Accepted | 85 |
| Race Conditions Blocked | 915 |
| Errors | 0 |
| Throughput | **1,850+ bids/sec** |
| Avg Latency | 0.52ms |

---

## Tech Stack

| Layer | Technology | Purpose |
|---|---|---|
| **Runtime** | Node.js + TypeScript | Type-safe server with ESM modules |
| **HTTP Framework** | Fastify v5 | High-performance REST API |
| **WebSockets** | Socket.io v4 | Real-time bidirectional communication |
| **Database** | Redis + ioredis | In-memory data store with Lua scripting |
| **Frontend** | Clean Vanilla Web (HTML5/CSS3/ES6) | Structured modular dashboard (style.css & app.js separated) |
| **Dev Tooling** | tsx (watch mode) | Hot-reload TypeScript execution |

---

## Getting Started

### Prerequisites
- **Node.js** ≥ 18
- **Redis** server running locally (default `redis://127.0.0.1:6379`). You can quickly spin up Redis via Docker with:
  ```bash
  docker run -d --name redis-bidding -p 6379:6379 redis:alpine
  ```

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/live-bidding-engine.git
cd live-bidding-engine

# Install dependencies
npm install

# Configure environment
echo "REDIS_URL=redis://127.0.0.1:6379" > .env
echo "PORT=3000" >> .env

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 🐳 Docker Quick Start (Local Development)

You can spin up the entire stack (Node.js App + Redis) with a single command:

```bash
# Start the containers in the background with live-reload enabled
docker compose up -d

# View live container logs
docker compose logs -f
```

The application will be available at [http://localhost:3000](http://localhost:3000). Any changes to local files inside `src` or `public` will trigger an automatic restart inside the container (hot-reload).

To stop the services:
```bash
docker compose down
```

### 📦 Production Build

To build and run the optimized production container locally:

```bash
# Build the production target image
docker build --target production -t live-bidding-engine:prod .

# Run the production container (assumes Redis is running at host port 6379)
docker run -d -p 3000:3000 --name live-bidding-prod \
  -e REDIS_URL=redis://host.docker.internal:6379 \
  live-bidding-engine:prod
```

---

## API Reference

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/health` | Health check |
| `POST` | `/api/bid` | Place a bid `{ itemId, userId, bidAmount }` |
| `POST` | `/api/autobid` | Set auto-bid limit `{ itemId, userId, maxAmount }` |
| `POST` | `/api/auction/start` | Start auction `{ itemId, durationSeconds }` |
| `POST` | `/api/auction/reset` | Reset auction state `{ itemId }` |
| `POST` | `/api/auction/config` | Configure bot `{ systemBotEnabled, winnerPreference }` |
| `POST` | `/api/auction/stress` | Run load test `{ itemId, concurrency, virtualUsers, strategy, delayMs, multiLot }` |

---

## Project Structure

```
live-bidding-engine/
├── src/
│   ├── index.ts          # Server entry point & Socket.io room logic
│   ├── redis.ts          # Redis client configuration & Lua atomic script execution
│   ├── auction.ts        # Auction finite state machine, timer ticks, & countdown phases
│   ├── autobid.ts        # Auto-bidding Comparison & counter-bid escalation loop
│   ├── telemetry.ts      # Periodic system telemetry broadcaster (CPU, Memory, WS, Redis)
│   ├── routes.ts         # REST API route handlers
│   └── types.ts          # Shared TypeScript interfaces & custom type definitions
├── public/
│   ├── index.html        # Clean, modular semantic HTML layout
│   ├── style.css         # Premium cyberpunk layout styling & keyframe animations
│   └── app.js            # WebSocket handlers, UI updates, & translation scripts
├── docs/
│   └── assets/           # Repository diagrams & project screenshots
├── package.json
├── tsconfig.json
└── .env                  # Environment configurations
```

---

# 🇧🇷 Português (BR)

## Visão Geral

**Live Bidding Engine** é um sistema de leilão em tempo real de alta performance, projetado para demonstrar habilidades avançadas de engenharia backend — controle atômico de concorrência, máquinas de estado via WebSocket, algoritmos de auto-lance e testes de estresse de infraestrutura — tudo envolto em um dashboard premium com tema cyberpunk.

Este projeto foi construído como uma **peça de portfólio de nível sênior** para demonstrar expertise em:

- **Sistemas Distribuídos e Concorrência**: Colocação atômica de lances via scripts Lua no Redis, prevenindo condições de corrida sob carga paralela extrema
- **Arquitetura Real-Time**: Comunicação bidirecional via WebSocket com Socket.io para propagação instantânea de estado entre salas exclusivas por lote
- **Design de Máquina de Estados**: Gerenciamento do ciclo de vida completo do leilão no lado do servidor, com extensões de tempo para lances tardios e fases de contagem regressiva
- **Engenharia de Performance**: Motor de teste de estresse integrado comprovando throughput de **1.800+ lances/segundo** com zero corrupção de dados
- **Artesanato Full-Stack**: Arquitetura frontend moderna, limpa e modular com separação rígida de responsabilidades, componentes estéticos e tradução instantânea em 2 idiomas

## Arquitetura

```
┌─────────────────┐      WebSocket (Socket.io)      ┌──────────────────────────┐
│  Browser Client  │◄──────────────────────────────►│   Fastify Server (TS)     │
│                  │   new_bid, auction_tick,        │                          │
│  • Bid Controls  │   system_stats, system_event   │  • Auction State Machine │
│  • Auto-Bid UI   │                                │  • Auto-Bid Engine       │
│  • Telemetry     │      REST API (HTTP)           │  • System Bot AI         │
│  • Stress Test   │──────────────────────────────►│  • Stress Test Runner    │
│  • i18n (EN/PT)  │   /api/bid, /api/auction/*     │  • Telemetry Broadcaster │
└─────────────────┘                                 └────────────┬─────────────┘
                                                                 │
                                                    Redis Lua Scripts (Atomic)
                                                                 │
                                                    ┌────────────▼─────────────┐
                                                    │         Redis            │
                                                    │                          │
                                                    │  • bid:{item}:amount     │
                                                    │  • bid:{item}:user       │
                                                    │  • auto_bids:{item}      │
                                                    │  • bid_history:{item}    │
                                                    │  • event_history:{item}  │
                                                    └──────────────────────────┘
```

## Funcionalidades Principais

### 🔒 Controle Atômico de Concorrência e Alta Carga
Cada lance é processado através de um **script Lua no Redis** que executa atomicamente — comparação e atualização em uma única operação. Isso elimina condições de corrida mesmo quando milhares de lances chegam simultaneamente de múltiplos computadores na mesma rede.

### 📦 Persistência de Lances e Logs com Redis
Para suportar alternâncias de abas entre lotes concorrentes sem perder o histórico do feed:
- Lances bem-sucedidos alimentam o cache do Redis na chave `bid_history:${itemId}` limitada em 30 registros.
- Logs de eventos (início, ticks importantes, alertas de tempo) são guardados em `event_history:${itemId}` limitado em 35 registros.
- O dashboard recupera e reconstrói visualmente os painéis a partir do Redis ao abrir ou mudar de lote.

### ⏱️ Máquina de Estados do Leilão
Uma máquina de estados finitos no servidor gerencia todo o ciclo de vida de cada item de forma assíncrona:
```
AGUARDANDO → ABERTO → DOU-LHE UMA → DOU-LHE DUAS → VENDIDO
                           ↑                            │
                           └── Extensão por Lance Tardio─┘
```
- **AGUARDANDO**: Leilão não iniciado, lances são rejeitados.
- **ABERTO**: Período ativo de lances com contador regressivo.
- **DOU-LHE UMA** (≤15s): Fase de urgência com pulsação amarela no relógio.
- **DOU-LHE DUAS** (≤5s): Aviso final piscando em vermelho com pulso.
- **VENDIDO**: Vencedor declarado, lances congelados.
- **Extensão por Lance Tardio**: Qualquer lance com <15s restantes reseta o timer para 15s.

### 🤖 Motor de Auto-Lance e Bot do Sistema
- **Auto-Lance do Usuário**: Usuários definem um limite máximo. O sistema coloca contra-lances incrementais automaticamente, criando disputas reais com intervalos de 800ms.
- **Bot do Sistema Configurável**: Um bot no servidor que pode ser configurado com três perfis de competição:
  - **Usuário Ganha**: Bot limita dinamicamente seu teto abaixo do usuário.
  - **Bot do Sistema Ganha**: Bot calcula um teto acima do usuário.
  - **Sem Preferência**: Disputa justa com teto fixo de $150.

### 🎛️ Dashboard Multi-Lote Real-Time & Modal de Previsões
- **Troca de Contexto**: Acompanhe o leilão do lote selecionado (`Lote 1` ao `Lote 5`).
- **Modal de Lotes Lado a Lado**: Acesse a visualização geral para ver os 5 lotes operando concorrentemente. Inclui barras de tempo dinâmicas e o efeito **Cyber Flash**, que emite um brilho neon azul por 800ms sobre o card do respectivo lote no momento exato em que ele recebe um lance no servidor.

### 📊 Telemetria do Sistema em Tempo Real
Métricas de performance transmitidas a cada 2 segundos via WebSocket:
- **Uso de CPU** — com barra de progresso colorida (ciano → amarelo → vermelho).
- **Memória RSS** — em megabytes com indicador visual.
- **Conexões WebSocket** — contagem de sessões ativas.
- **Status do Redis** — badge de saúde da conexão.

### 🔥 Motor de Teste de Estresse Integrado
Um endpoint dedicado `POST /api/auction/stress` que dispara centenas de lances paralelos usando `server.inject()` com `Promise.all()`. Suporta:
- **Estratégia Dispute**: Simula comportamento humano adicionando intervalos configuráveis (**stagger delay** em milissegundos).
- **Modo Multi-Lote**: Distribui o teste de estresse entre todos os 5 temporizadores simultaneamente.

| Métrica | Resultado |
|---|---|
| Total de Lances Disparados | 1000 |
| Lances Aceitos | 85 |
| Condições de Corrida Bloqueadas | 915 |
| Erros | 0 |
| Vazão | **1.850+ lances/seg** |
| Latência Média | 0,52ms |

---

## Estrutura do Projeto

```
live-bidding-engine/
├── src/
│   ├── index.ts          # Ponto de entrada do servidor e controle de WebSocket rooms
│   ├── redis.ts          # Configuração do cliente Redis e execução de scripts Lua atômicos
│   ├── auction.ts        # Máquina de estados do leilão, ticks do timer e contagem regressiva
│   ├── autobid.ts        # Comparação de lances automáticos e loop de escalonamento recursivo
│   ├── telemetry.ts      # Transmissor periódico de telemetria do sistema (CPU, Memória, WS, Redis)
│   ├── routes.ts         # Handlers e rotas da API REST
│   └── types.ts          # Definições de tipos e interfaces TypeScript compartilhadas
├── public/
│   ├── index.html        # Estrutura HTML limpa, semântica e organizada
│   ├── style.css         # Estilização completa do layout cyberpunk e animações de keyframe
│   └── app.js            # Handlers de WebSockets, manipulação de DOM e internacionalização
├── docs/
│   └── assets/           # Imagens e diagramas do repositório
├── package.json
├── tsconfig.json
└── .env                  # Configurações de variáveis de ambiente
```

---

## 🚀 Como Começar

### Pré-requisitos
- **Node.js** ≥ 18
- **Redis** rodando localmente (padrão `redis://127.0.0.1:6379`). Você pode subir um container Redis de testes rapidamente com:
  ```bash
  docker run -d --name redis-bidding -p 6379:6379 redis:alpine
  ```

### Instalação Tradicional

```bash
# Clonar o repositório
git clone https://github.com/YOUR_USERNAME/live-bidding-engine.git
cd live-bidding-engine

# Instalar dependências
npm install

# Configurar ambiente
echo "REDIS_URL=redis://127.0.0.1:6379" > .env
echo "PORT=3000" >> .env

# Iniciar servidor de desenvolvimento
npm run dev
```

### 🐳 Docker Quick Start (Desenvolvimento Local)

Você pode subir toda a infraestrutura (Aplicação Node.js + Redis) com um único comando:

```bash
# Inicia os containers em segundo plano com Live-Reload ativado
docker compose up -d

# Visualizar logs em tempo real
docker compose logs -f
```

A aplicação estará disponível em [http://localhost:3000](http://localhost:3000). Qualquer alteração no código local (em `src` ou `public`) reiniciará o container automaticamente.

Para parar os serviços:
```bash
docker compose down
```

### 📦 Imagem de Produção

Para construir e rodar a imagem otimizada de produção localmente:

```bash
# Build da imagem final de produção
docker build --target production -t live-bidding-engine:prod .

# Executar o container de produção (com Redis rodando na porta 6379 do host)
docker run -d -p 3000:3000 --name live-bidding-prod \
  -e REDIS_URL=redis://host.docker.internal:6379 \
  live-bidding-engine:prod
```

---

## Referência da API

| Método | Endpoint | Descrição |
|---|---|---|
| `GET` | `/health` | Checagem de integridade (Health check) |
| `POST` | `/api/bid` | Efetua um lance `{ itemId, userId, bidAmount }` |
| `POST` | `/api/autobid` | Define o limite do auto-lance `{ itemId, userId, maxAmount }` |
| `POST` | `/api/auction/start` | Inicia o leilão `{ itemId, durationSeconds }` |
| `POST` | `/api/auction/reset` | Reseta o estado do leilão `{ itemId }` |
| `POST` | `/api/auction/config` | Configura o comportamento do bot `{ systemBotEnabled, winnerPreference }` |
| `POST` | `/api/auction/stress` | Executa o teste de estresse `{ itemId, concurrency, virtualUsers, strategy, delayMs, multiLot }` |

---

<p align="center">
  <strong>Built with ❤️ and a passion for real-time systems.</strong>
  <br/>
  <em>Construído com ❤️ e paixão por sistemas em tempo real.</em>
</p>
