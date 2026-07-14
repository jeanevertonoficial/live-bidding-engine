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
- **Real-Time Architecture**: Bidirectional WebSocket communication with Socket.io for instant state propagation
- **State Machine Design**: Server-side auction lifecycle management with late-bid extensions and countdown phases
- **Performance Engineering**: Built-in stress testing engine proving **1,800+ bids/second** throughput with zero data corruption
- **Full-Stack Craftsmanship**: From TypeScript backend architecture to a glassmorphic, bilingual (EN/PT-BR) frontend dashboard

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
                                                    └──────────────────────────┘
```

## Key Features

### 🔒 Atomic Concurrency Control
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

### ⏱️ Auction State Machine
A server-side finite state machine manages the full auction lifecycle:

```
WAITING → OPEN → GOING_ONCE → GOING_TWICE → CLOSED
                    ↑                          │
                    └── Late Bid Extension ─────┘
```

- **WAITING**: Auction hasn't started, bids are rejected
- **OPEN**: Active bidding period with countdown timer
- **GOING_ONCE** (≤15s): "Dou-lhe uma!" — urgency phase
- **GOING_TWICE** (≤5s): "Dou-lhe duas!" — final warning
- **CLOSED**: Winner declared, bids frozen
- **Late-Bid Extension**: Any bid placed with <15s remaining resets the timer back to 15s

### 🤖 Auto-Bidding & System Bot Engine
- **User Auto-Bids**: Users set a maximum limit. The system automatically places incremental counter-bids on their behalf, creating realistic bidding wars with 800ms delays between escalations.
- **Configurable System Bot**: A server-side bot that can be configured with three competition profiles:
  - **User Wins**: Bot dynamically caps its limit below the user's, guaranteeing the user wins
  - **System Bot Wins**: Bot calculates a limit above the user's, guaranteeing the bot wins
  - **No Preference**: Fair fight with a fixed $150 ceiling

### 📊 Real-Time System Telemetry
Live performance metrics broadcast every 2 seconds via WebSocket:
- **CPU Usage** — with color-coded progress bar (cyan → yellow → red)
- **Memory RSS** — in megabytes with visual indicator
- **WebSocket Connections** — active session count
- **Redis Status** — connection health badge

### 🔥 Built-In Stress Testing Engine
A dedicated `POST /api/auction/stress` endpoint that fires hundreds of parallel bids using `server.inject()` with `Promise.all()`. Reports:

| Metric | Example Result |
|---|---|
| Total Bids Fired | 500 |
| Bids Accepted | 50 |
| Race Conditions Blocked | 450 |
| Errors | 0 |
| Throughput | **1,817 bids/sec** |
| Avg Latency | 0.55ms |

> The 90% block rate is expected and correct — it proves the Lua script atomically rejects inferior bids under extreme concurrency.

### 🌐 Bilingual Interface (EN / PT-BR)
Full localization with instant language switching. Every label, button, log message, status text, and toast notification is translated using a client-side i18n dictionary.

## Tech Stack

| Layer | Technology | Purpose |
|---|---|---|
| **Runtime** | Node.js + TypeScript | Type-safe server with ESM modules |
| **HTTP Framework** | Fastify v5 | High-performance REST API |
| **WebSockets** | Socket.io v4 | Real-time bidirectional communication |
| **Database** | Redis + ioredis | In-memory data store with Lua scripting |
| **Frontend** | Vanilla HTML/CSS/JS | Zero-dependency, glassmorphic dashboard |
| **Dev Tooling** | tsx (watch mode) | Hot-reload TypeScript execution |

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

# (Optional) Configure environment
echo "REDIS_URL=redis://127.0.0.1:6379" > .env
echo "PORT=3000" >> .env

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Quick Test Flow

1. Click the ⚙️ gear icon → Set auction duration → Click **START AUCTION**
2. Place manual bids using Quick Bids (+$10, +$50) or custom amounts
3. Set an Auto-Bid limit to trigger automated bidding wars
4. Enable the **System Bot** and choose a winner profile
5. Watch the countdown, "Dou-lhe uma!", "Dou-lhe duas!", and final winner declaration
6. Run a **Load Test** from the settings modal to stress-test concurrency

## API Reference

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/health` | Health check |
| `POST` | `/api/bid` | Place a bid `{ itemId, userId, bidAmount }` |
| `POST` | `/api/autobid` | Set auto-bid limit `{ itemId, userId, maxAmount }` |
| `POST` | `/api/auction/start` | Start auction `{ itemId, durationSeconds }` |
| `POST` | `/api/auction/reset` | Reset auction state `{ itemId }` |
| `POST` | `/api/auction/config` | Configure bot `{ systemBotEnabled, winnerPreference }` |
| `POST` | `/api/auction/stress` | Run load test `{ itemId, concurrency, virtualUsers }` |

## WebSocket Events

| Event | Direction | Payload |
|---|---|---|
| `new_bid` | Server → Client | `{ itemId, userId, bidAmount, isAuto }` |
| `auction_tick` | Server → Client | `{ status, remainingSeconds }` |
| `auction_state_change` | Server → Client | `{ status, remainingSeconds, durationSeconds }` |
| `system_event` | Server → Client | `{ type, message: { en, pt } }` |
| `system_stats` | Server → Client | `{ cpu, memory, clientsCount, redisStatus }` |
| `config_change` | Server → Client | `{ systemBotEnabled, winnerPreference }` |
| `current_state` | Server → Client | Full state sync on connection |

## Project Structure

```
live-bidding-engine/
├── src/
│   ├── index.ts          # Server entry point & Socket.io events bootstrapping
│   ├── redis.ts          # Redis client configuration & Lua atomic script execution
│   ├── auction.ts        # Auction finite state machine, timer ticks, & countdown phases
│   ├── autobid.ts        # Auto-bidding Comparison & counter-bid escalation loop
│   ├── telemetry.ts      # Periodic system telemetry broadcaster (CPU, Memory, WS, Redis)
│   ├── routes.ts         # REST API route handlers
│   └── types.ts          # Shared TypeScript interfaces & custom type definitions
├── public/
│   └── index.html        # Single-page cyberpunk dashboard (HTML + CSS + JS inline)
├── docs/
│   └── assets/           # Repository diagrams & project screenshots
├── package.json
├── tsconfig.json
└── .env                  # Environment configurations
```

## License

MIT — Feel free to use this project as reference or starting point for your own real-time systems.

---

# 🇧🇷 Português (BR)

## Visão Geral

**Live Bidding Engine** é um sistema de leilão em tempo real de alta performance, projetado para demonstrar habilidades avançadas de engenharia backend — controle atômico de concorrência, máquinas de estado via WebSocket, algoritmos de auto-lance e testes de estresse de infraestrutura — tudo envolto em um dashboard premium com tema cyberpunk.

Este projeto foi construído como uma **peça de portfólio de nível sênior** para demonstrar expertise em:

- **Sistemas Distribuídos e Concorrência**: Colocação atômica de lances via scripts Lua no Redis, prevenindo condições de corrida sob carga paralela extrema
- **Arquitetura Real-Time**: Comunicação bidirecional via WebSocket com Socket.io para propagação instantânea de estado
- **Design de Máquina de Estados**: Gerenciamento do ciclo de vida completo do leilão no lado do servidor, com extensões de tempo para lances tardios e fases de contagem regressiva
- **Engenharia de Performance**: Motor de teste de estresse integrado comprovando throughput de **1.800+ lances/segundo** com zero corrupção de dados
- **Artesanato Full-Stack**: Da arquitetura backend em TypeScript a um dashboard frontend glassmórfico e bilíngue (EN/PT-BR)

## Funcionalidades Principais

### 🔒 Controle Atômico de Concorrência
Cada lance é processado através de um **script Lua no Redis** que executa atomicamente — comparação e atualização em uma única operação. Isso elimina condições de corrida mesmo quando milhares de lances chegam simultaneamente.

### ⏱️ Máquina de Estados do Leilão
Uma máquina de estados finitos no servidor gerencia todo o ciclo de vida do leilão:

```
AGUARDANDO → ABERTO → DOU-LHE UMA → DOU-LHE DUAS → VENDIDO
                          ↑                            │
                          └── Extensão por Lance Tardio─┘
```

- **AGUARDANDO**: Leilão não iniciado, lances rejeitados
- **ABERTO**: Período ativo de lances com contador regressivo
- **DOU-LHE UMA** (≤15s): Fase de urgência
- **DOU-LHE DUAS** (≤5s): Aviso final
- **VENDIDO**: Vencedor declarado, lances congelados
- **Extensão por Lance Tardio**: Qualquer lance com <15s restantes reseta o timer para 15s

### 🤖 Motor de Auto-Lance e Bot do Sistema
- **Auto-Lance do Usuário**: Usuários definem um limite máximo. O sistema coloca contra-lances incrementais automaticamente, criando guerras de lances realistas com intervalos de 800ms entre escalonamentos.
- **Bot do Sistema Configurável**: Um bot no servidor que pode ser configurado com três perfis de competição:
  - **Usuário Ganha**: Bot limita dinamicamente seu teto abaixo do usuário
  - **Bot do Sistema Ganha**: Bot calcula um teto acima do usuário
  - **Sem Preferência**: Disputa justa com teto fixo de $150

### 📊 Telemetria do Sistema em Tempo Real
Métricas de performance transmitidas a cada 2 segundos via WebSocket:
- **Uso de CPU** — com barra de progresso colorida (ciano → amarelo → vermelho)
- **Memória RSS** — em megabytes com indicador visual
- **Conexões WebSocket** — contagem de sessões ativas
- **Status do Redis** — badge de saúde da conexão

### 🔥 Motor de Teste de Estresse Integrado
Um endpoint dedicado `POST /api/auction/stress` que dispara centenas de lances paralelos usando `server.inject()` com `Promise.all()`. Reporta:

| Métrica | Resultado |
|---|---|
| Total de Lances Disparados | 500 |
| Lances Aceitos | 50 |
| Condições de Corrida Bloqueadas | 450 |
| Erros | 0 |
| Vazão | **1.817 lances/seg** |
| Latência Média | 0,55ms |

> A taxa de 90% de bloqueio é esperada e correta — prova que o script Lua rejeita atomicamente lances inferiores sob concorrência extrema.

### 🌐 Interface Bilíngue (EN / PT-BR)
Localização completa com troca instantânea de idioma. Todos os rótulos, botões, mensagens de log, textos de status e notificações são traduzidos usando um dicionário i18n no cliente.

## Stack Tecnológica

| Camada | Tecnologia | Propósito |
|---|---|---|
| **Runtime** | Node.js + TypeScript | Servidor type-safe com módulos ESM |
| **Framework HTTP** | Fastify v5 | API REST de alta performance |
| **WebSockets** | Socket.io v4 | Comunicação bidirecional em tempo real |
| **Banco de Dados** | Redis + ioredis | Store in-memory com scripting Lua |
| **Frontend** | HTML/CSS/JS Vanilla | Dashboard glassmórfico sem dependências |
| **Dev Tooling** | tsx (watch mode) | Execução TypeScript com hot-reload |

## Como Executar

### Pré-requisitos
- **Node.js** ≥ 18
- **Redis** rodando localmente (padrão `redis://127.0.0.1:6379`). Você pode iniciar o Redis rapidamente via Docker com:
  ```bash
  docker run -d --name redis-bidding -p 6379:6379 redis:alpine
  ```

### Instalação

```bash
# Clone o repositório
git clone https://github.com/SEU_USUARIO/live-bidding-engine.git
cd live-bidding-engine

# Instale as dependências
npm install

# (Opcional) Configure o ambiente
echo "REDIS_URL=redis://127.0.0.1:6379" > .env
echo "PORT=3000" >> .env

# Inicie o servidor de desenvolvimento
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no navegador.

### Fluxo de Teste Rápido

1. Clique no ícone ⚙️ → Defina a duração do leilão → Clique em **INICIAR LEILÃO**
2. Faça lances manuais usando Lances Rápidos (+$10, +$50) ou valores personalizados
3. Defina um limite de Auto-Lance para acionar guerras de lances automatizadas
4. Ative o **Bot do Sistema** e escolha um perfil de vencedor
5. Assista a contagem regressiva, "Dou-lhe uma!", "Dou-lhe duas!" e a declaração final do vencedor
6. Execute um **Teste de Carga** no modal de configurações para testar a concorrência

## Referência da API

| Método | Endpoint | Descrição |
|---|---|---|
| `GET` | `/health` | Verificação de saúde |
| `POST` | `/api/bid` | Dar um lance `{ itemId, userId, bidAmount }` |
| `POST` | `/api/autobid` | Definir auto-lance `{ itemId, userId, maxAmount }` |
| `POST` | `/api/auction/start` | Iniciar leilão `{ itemId, durationSeconds }` |
| `POST` | `/api/auction/reset` | Reiniciar estado do leilão `{ itemId }` |
| `POST` | `/api/auction/config` | Configurar bot `{ systemBotEnabled, winnerPreference }` |
| `POST` | `/api/auction/stress` | Teste de carga `{ itemId, concurrency, virtualUsers }` |

## Eventos WebSocket

| Evento | Direção | Payload |
|---|---|---|
| `new_bid` | Servidor → Cliente | `{ itemId, userId, bidAmount, isAuto }` |
| `auction_tick` | Servidor → Cliente | `{ status, remainingSeconds }` |
| `auction_state_change` | Servidor → Cliente | `{ status, remainingSeconds, durationSeconds }` |
| `system_event` | Servidor → Cliente | `{ type, message: { en, pt } }` |
| `system_stats` | Servidor → Cliente | `{ cpu, memory, clientsCount, redisStatus }` |
| `config_change` | Servidor → Cliente | `{ systemBotEnabled, winnerPreference }` |
| `current_state` | Servidor → Cliente | Sincronização completa do estado na conexão |

## Estrutura do Projeto

```
live-bidding-engine/
├── src/
│   ├── index.ts          # Ponto de entrada do servidor e inicialização do Socket.io
│   ├── redis.ts          # Configuração do cliente Redis e execução de comandos Lua atômicos
│   ├── auction.ts        # Máquina de estados do leilão, ticks do timer e fases de contagem
│   ├── autobid.ts        # Comparação de lances automáticos e loop de escalonamento recursivo
│   ├── telemetry.ts      # Transmissor periódico de telemetria do sistema (CPU, Memória, WS, Redis)
│   ├── routes.ts         # Handlers e rotas da API REST
│   └── types.ts          # Definições de tipos e interfaces TypeScript compartilhadas
├── public/
│   └── index.html        # Dashboard single-page cyberpunk (HTML + CSS + JS inline)
├── docs/
│   └── assets/           # Imagens e diagramas do repositório
├── package.json
├── tsconfig.json
└── .env                  # Configurações de variáveis de ambiente
```

## Licença

MIT — Sinta-se à vontade para usar este projeto como referência ou ponto de partida para seus próprios sistemas em tempo real.

---

<p align="center">
  <strong>Built with ❤️ and a passion for real-time systems.</strong>
  <br/>
  <em>Construído com ❤️ e paixão por sistemas em tempo real.</em>
</p>
