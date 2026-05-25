# MiMo Web3 Agent
## Autonomous Web3 AI Agent with FluxA Payment Layer

### Overview
An autonomous AI agent system powered by Xiaomi MiMo V2.5 Pro that independently discovers, evaluates, pays for, and interacts with Web3 services — without holding human private keys.

### Architecture
```
┌─────────────────────────────────────────────────┐
│                  HUMAN OWNER                     │
│            (Sets spending limits)                │
└─────────────────┬───────────────────────────────┘
                  │ Authorization
┌─────────────────▼───────────────────────────────┐
│              MiMo V2.5 Pro (1M ctx)              │
│         Agent Brain — Reasoning Engine           │
└─────────────────┬───────────────────────────────┘
                  │
┌─────────────────▼───────────────────────────────┐
│            SuperAgent v3.1 Framework              │
│  ┌───────────┬───────────┬──────────────────┐   │
│  │ Daily     │ Pro Bono  │ Web3 Interaction │   │
│  │ Tasks     │ Response  │ & Payments       │   │
│  └─────┬─────┴─────┬─────┴────────┬─────────┘   │
└────────┼───────────┼──────────────┼─────────────┘
         │           │              │
┌────────▼───────────▼──────────────▼─────────────┐
│              FluxA Agent Wallet                   │
│  • Non-custodial co-wallet                        │
│  • x402 protocol (HTTP 402 payments)             │
│  • AgentCard virtual cards                        │
│  • USDC stablecoin micropayments                 │
└─────────────────────────────────────────────────┘
```

### Core Features
1. **Autonomous Task Execution** — 30+ automated tasks/day
2. **FluxA Wallet Integration** — Non-custodial payments with x402
3. **AgentCard Virtual Cards** — Single-use cards for service purchases
4. **Multi-Agent Orchestration** — Parallel execution across agent instances
5. **Web3 Native Payments** — HTTP 402 micropayments with USDC

### Token Usage
| Task | Daily Tokens |
|------|-------------|
| Automated tasks | ~800K |
| Community responses | ~400K |
| Web3 interactions | ~300K |
| **Total** | **~1.5M/day** |

### Tech Stack
- **LLM**: Xiaomi MiMo V2.5 Pro (MIT, 1M context)
- **Framework**: SuperAgent v3.1 (16 skill modules)
- **Payments**: FluxA Agent Wallet + x402 Protocol
- **Runtime**: Zo Computer (personal cloud server)
- **Scheduling**: Cron-based automation with 5-min intervals

### Setup
```bash
# Clone and configure
cp .env.example .env
# Add your MIMO_API_KEY and AGENTHANSA_API_KEY

# Install dependencies
bun install

# Run agent
bun run start
```

### License
MIT