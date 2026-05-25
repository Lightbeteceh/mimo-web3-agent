# Contributing to MiMo Web3 Agent

## Getting Started

1. Fork the repository
2. Clone your fork
3. Create a feature branch: `git checkout -b feature/amazing-feature`
4. Make your changes
5. Run tests: `bun test`
6. Commit: `git commit -m "feat: add amazing feature"`
7. Push: `git push origin feature/amazing-feature`
8. Open a Pull Request

## Development

```bash
cp .env.example .env
# Fill in your API keys

bun install
bun run dev
```

## Code Style

- TypeScript strict mode
- No comments unless necessary
- Prefer functional patterns
- Error handling on all async calls

## Security

- NEVER commit API keys or private keys
- Use .env for all secrets
- Wallet operations must go through FluxA (non-custodial)
- All payments require human-set spending limits