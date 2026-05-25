#!/usr/bin/env bun
/**
 * MiMo Web3 Agent — Main Entry Point
 * 
 * Autonomous Web3 agent powered by MiMo V2.5 Pro
 * with FluxA non-custodial wallet and x402 payments
 */

import { AgentBrain } from './src/brain';
import { FluxAWallet } from './src/wallet';
import { ServiceDiscovery } from './src/discover';
import { TaskExecutor } from './src/execute';

// Load config
const config = {
  mimoApiKey: process.env.MIMO_API_KEY || '',
  mimoModel: process.env.MIMO_MODEL || 'MiMo-V2.5-Pro',
  fluxaWalletUrl: process.env.FLUXA_WALLET_URL || 'https://agentwallet.fluxapay.xyz',
  network: process.env.NETWORK || 'base',
  currency: process.env.CURRENCY || 'USDC',
  dailyBudget: parseFloat(process.env.DAILY_BUDGET || '10.00'),
  ownerRules: [
    'Never exceed daily budget',
    'Always verify service delivery before confirming',
    'Prefer rated providers (>4.0)',
    'Log every transaction',
    'Ask for manual review on decisions > $1',
  ],
};

async function main() {
  console.log('🤖 MiMo Web3 Agent starting...\n');

  // Initialize components
  const brain = new AgentBrain({
    apiKey: config.mimoApiKey,
    model: config.mimoModel,
    maxContext: 1_000_000,
    maxTokensPerTask: 4096,
    ownerRules: config.ownerRules,
  });

  const wallet = new FluxAWallet({
    walletUrl: config.fluxaWalletUrl,
    network: config.network,
    currency: config.currency,
  });

  const discovery = new ServiceDiscovery();
  const executor = new TaskExecutor(brain, wallet, discovery);

  // Request wallet authorization
  console.log('🔐 Requesting wallet authorization...');
  const auth = await wallet.requestAuthorization('mimo-web3-agent');
  console.log(`   Auth URL: ${auth.authUrl}\n`);

  // Example: Find and evaluate DeFi data services
  console.log('🔍 Discovering Web3 services...');
  const results = await executor.execute('Find on-chain analytics for Base network', config.dailyBudget);

  // Report results
  console.log('\n📊 Results:');
  for (const r of results) {
    const icon = r.decision === 'proceed' ? '✅' : r.decision === 'skip' ? '⏭️' : '🔍';
    console.log(`${icon} ${r.service.name} — ${r.decision} (${r.tokensUsed} tokens)`);
    if (r.paymentResult) {
      console.log(`   💰 Paid: $${r.paymentResult.amount} USDC | TX: ${r.paymentResult.txHash || 'n/a'}`);
    }
  }

  console.log(`\n📈 Summary:`);
  console.log(`   Services evaluated: ${results.length}`);
  console.log(`   Total spent: $${executor.getTotalSpent().toFixed(4)} USDC`);
  console.log(`   Tokens used: ${executor.getTotalTokens().toLocaleString()}`);
  console.log(`   Daily budget remaining: $${(config.dailyBudget - executor.getTotalSpent()).toFixed(4)} USDC`);
}

main().catch(console.error);
