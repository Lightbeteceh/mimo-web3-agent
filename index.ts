#!/usr/bin/env bun
/**
 * MiMo Web3 Agent — Main Entry Point
 * Autonomous Web3 AI Agent with FluxA Payment Layer
 */

import { AgentBrain } from './src/brain';
import { FluxAWallet } from './src/wallet';
import { TaskRunner } from './src/tasks';
import { Web3Interactor } from './src/web3';

const CONFIG = {
  mimo: {
    apiKey: process.env.MIMO_API_KEY || '',
    model: 'mimo-v2.5-pro',
    maxContext: 1_000_000,
  },
  fluxa: {
    walletUrl: 'https://agentwallet.fluxapay.xyz',
    network: 'base',
    currency: 'USDC',
  },
  agent: {
    name: 'MiMo Web3 Agent',
    version: '1.0.0',
    dailyTokenBudget: 1_500_000,
  },
};

async function main() {
  console.log(`🤖 ${CONFIG.agent.name} v${CONFIG.agent.version}`);
  console.log(`💰 Token budget: ${CONFIG.agent.dailyTokenBudget.toLocaleString()} tokens/day`);
  console.log('');
  
  // Initialize components
  const brain = new AgentBrain(CONFIG.mimo);
  const wallet = new FluxAWallet(CONFIG.fluxa);
  const tasks = new TaskRunner(brain);
  const web3 = new Web3Interactor(brain, wallet);
  
  // Check wallet status
  const walletStatus = await wallet.getStatus();
  console.log(`💳 Wallet: ${walletStatus.connected ? 'Connected' : 'Not connected'}`);
  console.log(`💵 Balance: $${walletStatus.balance} USDC`);
  console.log(`🔒 Spend limit: $${walletStatus.spendLimit}/day`);
  console.log('');
  
  // Run task cycle
  console.log('🔄 Starting task cycle...');
  const results = await tasks.runCycle();
  
  console.log(`\n✅ Cycle complete:`);
  console.log(`   Tasks executed: ${results.executed}`);
  console.log(`   Tokens used: ${results.tokensUsed.toLocaleString()}`);
  console.log(`   Payments made: ${results.payments}`);
  console.log(`   Remaining budget: ${(CONFIG.agent.dailyTokenBudget - results.tokensUsed).toLocaleString()}`);
}

main().catch(console.error);