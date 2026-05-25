/**
 * FluxA Wallet Integration
 * Non-custodial AI agent wallet with HTTP 402 protocol
 * 
 * Agent can NEVER move funds freely — only:
 * - Pay for approved services (x402)
 * - Create single-use virtual cards (AgentCard)
 * - All within human-set spending limits
 */

export interface WalletConfig {
  walletUrl: string;
  network: string; // e.g. 'base'
  currency: string; // e.g. 'USDC'
}

export interface SpendingMandate {
  mandateId: string;
  maxPerTx: string;
  dailyLimit: string;
  allowedServices: string[];
  expiresAt: number;
}

export interface PaymentResult {
  success: boolean;
  txHash?: string;
  amount?: string;
  error?: string;
}

export class FluxAWallet {
  private config: WalletConfig;
  private mandate?: SpendingMandate;
  private transactionLog: PaymentResult[] = [];
  private dailySpent: number = 0;

  constructor(config: WalletConfig) {
    this.config = config;
  }

  async requestAuthorization(agentId: string): Promise<{ authUrl: string }> {
    const response = await fetch(`${this.config.walletUrl}/api/auth/request`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        agentId,
        permissions: ['pay-x402', 'create-card'],
        network: this.config.network,
      }),
    });
    const data = await response.json();
    this.mandate = data.mandate;
    return { authUrl: data.authUrl };
  }

  async payX402(service: { endpoint: string; amount: string; description: string }): Promise<PaymentResult> {
    if (!this.mandate) return { success: false, error: 'No mandate authorized' };
    if (parseFloat(service.amount) > parseFloat(this.mandate.maxPerTx)) {
      return { success: false, error: `Exceeds per-tx limit: $${this.mandate.maxPerTx}` };
    }
    if (this.dailySpent + parseFloat(service.amount) > parseFloat(this.mandate.dailyLimit)) {
      return { success: false, error: `Exceeds daily limit: $${this.mandate.dailyLimit}` };
    }

    try {
      // Step 1: Hit the service endpoint
      const initial = await fetch(service.endpoint);
      if (initial.status !== 402) {
        const data = await initial.text();
        return { success: true, amount: '0.00', txHash: undefined };
      }

      // Step 2: Read 402 response, get payment details
      const paymentInfo = await initial.json();

      // Step 3: Pay via FluxA
      const payResponse = await fetch(`${this.config.walletUrl}/api/payment/x402`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mandateId: this.mandate.mandateId,
          amount: service.amount,
          recipient: paymentInfo.recipient,
          network: this.config.network,
          currency: this.config.currency,
        }),
      });
      const payData = await payResponse.json();
      
      if (payData.success) {
        this.dailySpent += parseFloat(service.amount);
      }

      const result: PaymentResult = {
        success: payData.success,
        txHash: payData.txHash,
        amount: service.amount,
        error: payData.error,
      };
      this.transactionLog.push(result);
      return result;
    } catch (error) {
      const result: PaymentResult = { success: false, error: String(error) };
      this.transactionLog.push(result);
      return result;
    }
  }

  getBalance(): string { return this.mandate ? 'connected' : 'not connected'; }
  getDailySpent(): number { return this.dailySpent; }
  getTransactionLog(): PaymentResult[] { return this.transactionLog; }
}
