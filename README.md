# MiMo Web3 Agent
## Autonomous Web3 AI Agent — MiMo V2.5 Pro × FluxA Wallet

### 🌐 Live Demo
**[View Landing Page →](https://ziseven.zo.space/mimo-agent)**

### Problem
AI agents today can RESEARCH but can't PAY. They can ANALYZE but can't TRANSACT. Web3 services have APIs, but there's no standard way for AI agents to autonomously discover, evaluate, and pay for them.

### Solution
MiMo Web3 Agent = LLM Brain + FluxA Wallet + x402 Protocol

An AI agent that:
1. DISCOVERS Web3 services via on-chain data & APIs
2. EVALUATES cost/benefit using MiMo V2.5 Pro reasoning
3. PAYS for services via HTTP 402 micropayments (USDC)
4. VERIFIES delivery and logs everything on-chain

```
┌──────────────────────────────────────────────┐
│              Human Owner                      │
│         Sets rules & spending limits          │
└─────────────────┬────────────────────────────┘
                  │ Authorization
┌─────────────────▼────────────────────────────┐
│           MiMo V2.5 Pro Brain                 │
│     1M context • MIT license • #1 open-src   │
│                                               │
│  ┌─────────┐  ┌──────────┐  ┌────────────┐  │
│  │Discover │→ │ Evaluate │→ │   Execute   │  │
│  │services │  │ cost vs  │  │  & verify   │  │
│  │on-chain │  │ benefit  │  │  delivery   │  │
│  └─────────┘  └──────────┘  └────────────┘  │
└─────────────────┬────────────────────────────┘
                  │
┌─────────────────▼────────────────────────────┐
│          FluxA Agent Wallet                    │
│  ┌──────────────────────────────────────┐     │
│  │ Non-custodial co-wallet               │     │
│  │ HTTP 402 micropayments (USDC)         │     │
│  │ AgentCard virtual cards               │     │
│  │ Mandate-based spending limits          │     │
│  └──────────────────────────────────────┘     │
└──────────────────────────────────────────────┘
```

### How x402 Works (HTTP 402 Payment Protocol)
```
Agent ──GET /service──→ Provider
Agent ←──402 Payment Required── Provider
Agent ──POST /pay {USDC}──→ Provider
Agent ←──200 Service Data── Provider
```
The dormant HTTP 402 status code, finally used for machine-to-machine payments.

### Core Use Cases
1. **DeFi Arbitrage** — Agent discovers price differences across DEXes, evaluates slippage, executes trades
2. **Data Marketplace** — Agent buys on-chain analytics from data providers (Glassnode, Dune alternatives)
3. **RPC Node Access** — Agent purchases premium RPC endpoints when free tiers throttle
4. **Smart Contract Auditing** — Agent pays for automated audit tools, evaluates reports
5. **NFT Analytics** — Agent subscribes to rarity data, floor price alerts via micropayments

### Tech Stack
| Component | Technology |
|-----------|-----------|
| LLM Brain | MiMo V2.5 Pro (1M ctx, MIT, OpenAI-compatible API) |
| Payments | FluxA Agent Wallet + x402 Protocol |
| Blockchain | Base (L2), USDC stablecoin |
| Runtime | Bun + TypeScript |
| Deployment | Docker / Zo Computer |

### Project Structure
```
src/
├── brain.ts      # MiMo V2.5 Pro reasoning engine
├── wallet.ts     # FluxA wallet integration
├── discover.ts   # Web3 service discovery engine
├── evaluate.ts   # Cost/benefit analysis
├── execute.ts    # Task execution & payment flow
├── verify.ts     # Delivery verification
└── index.ts      # Main orchestrator
```

### Installation
```bash
git clone https://github.com/Lightbeteceh/mimo-web3-agent
cd mimo-web3-agent
cp .env.example .env
# Add MIMO_API_KEY and FLUXA_WALLET_URL
bun install
bun run start
```

### License
MIT
