import { AgentBrain } from './brain';
import { FluxAWallet, PaymentRequest } from './wallet';

export interface ServiceDiscovery {
  name: string;
  url: string;
  price: string;
  protocol: 'x402' | 'aep2';
  description: string;
}

export class Web3Interactor {
  private brain: AgentBrain;
  private wallet: FluxAWallet;

  constructor(brain: AgentBrain, wallet: FluxAWallet) {
    this.brain = brain;
    this.wallet = wallet;
  }

  async discoverServices(): Promise<ServiceDiscovery[]> {
    const response = await this.brain.think(
      'Search for x402-enabled API services relevant to AI agents. List name, URL, price, and description.'
    );
    return this.parseServices(response.content);
  }

  async evaluateService(service: ServiceDiscovery): Promise<{ score: number; reasoning: string }> {
    const response = await this.brain.think(
      `Evaluate this service for an autonomous AI agent:\n` +
      `Name: ${service.name}\nPrice: ${service.price}\nDescription: ${service.description}\n` +
      `Score 1-10 and explain why.`
    );
    const score = parseInt(response.content.match(/(\d+)/)?.[1] || '0');
    return { score, reasoning: response.content };
  }

  async purchaseAccess(service: ServiceDiscovery): Promise<{ success: boolean; txHash?: string }> {
    const request: PaymentRequest = {
      amount: service.price.replace('$', ''),
      recipient: service.url,
      description: `Access: ${service.name}`,
      protocol: service.protocol,
    };
    const result = await this.wallet.pay(request);
    return { success: result.success, txHash: result.txHash };
  }

  async autonomousInteraction(prompt: string): Promise<string> {
    const response = await this.brain.think(
      `You are an autonomous Web3 agent with wallet access. Task: ${prompt}\n` +
      `Available capabilities: x402 payments, virtual cards, service discovery.\n` +
      `Plan and execute the task step by step.`
    );
    return response.content;
  }

  private parseServices(content: string): ServiceDiscovery[] {
    const services: ServiceDiscovery[] = [];
    const lines = content.split('\n');
    for (const line of lines) {
      const match = line.match(/[-•*]\s*(.+?):\s*(.+?)\s*-\s*\$(.+?)\s*\((x402|aep2)\)/i);
      if (match) {
        services.push({
          name: match[1].trim(),
          url: match[2].trim(),
          price: `$${match[3].trim()}`,
          protocol: match[4].toLowerCase() as 'x402' | 'aep2',
          description: line,
        });
      }
    }
    return services;
  }
}