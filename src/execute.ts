/**
 * Execute & Verify — Task execution with x402 payment flow
 * 
 * Flow: Discover → Brain.Evaluate → Pay (x402) → Verify → Log
 */

import { AgentBrain } from './brain';
import { FluxAWallet } from './wallet';
import { ServiceDiscovery, Service } from './discover';

export interface TaskResult {
  service: Service;
  decision: string;
  paymentResult?: any;
  data?: string;
  verified: boolean;
  tokensUsed: number;
}

export class TaskExecutor {
  private brain: AgentBrain;
  private wallet: FluxAWallet;
  private discovery: ServiceDiscovery;
  private results: TaskResult[] = [];

  constructor(brain: AgentBrain, wallet: FluxAWallet, discovery: ServiceDiscovery) {
    this.brain = brain;
    this.wallet = wallet;
    this.discovery = discovery;
  }

  async execute(query: string, budget: number): Promise<TaskResult[]> {
    const services = await this.discovery.search({ maxPrice: budget });
    
    for (const service of services) {
      const evalResult = await this.brain.evaluateService(service, budget);
      
      if (evalResult.decision === 'proceed') {
        // x402 Payment Flow
        const payment = await this.wallet.payX402({
          endpoint: service.endpoint,
          amount: service.pricePerCall,
          description: `${service.name} — ${query}`,
        });

        this.results.push({
          service,
          decision: evalResult.decision,
          paymentResult: payment,
          verified: payment.success,
          tokensUsed: evalResult.tokensUsed,
        });

        budget -= parseFloat(service.pricePerCall);
      } else {
        this.results.push({
          service,
          decision: evalResult.decision,
          verified: false,
          tokensUsed: evalResult.tokensUsed,
        });
      }
    }

    return this.results;
  }

  getResults(): TaskResult[] { return this.results; }
  getTotalSpent(): number { return this.wallet.getDailySpent(); }
  getTotalTokens(): number { return this.brain.getTokenUsage(); }
}
