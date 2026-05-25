/**
 * FluxA Wallet Integration
 * Non-custodial AI agent wallet with x402 protocol
 */

export interface WalletConfig {
  walletUrl: string;
  network: string;
  currency: string;
}

export interface WalletStatus {
  connected: boolean;
  balance: string;
  spendLimit: string;
  mandateId?: string;
}

export interface PaymentRequest {
  amount: string;
  recipient: string;
  description: string;
  protocol: 'x402' | 'aep2';
}

export interface PaymentResult {
  success: boolean;
  txHash?: string;
  error?: string;
}

export class FluxAWallet {
  private config: WalletConfig;
  private mandateId?: string;
  private transactionLog: PaymentResult[] = [];

  constructor(config: WalletConfig) {
    this.config = config;
  }

  async getStatus(): Promise<WalletStatus> {
    try {
      const response = await fetch(`${this.config.walletUrl}/api/wallet/status`);
      const data = await response.json();
      return {
        connected: data.connected || false,
        balance: data.balance || '0.00',
        spendLimit: data.spendLimit || '50.00',
        mandateId: data.mandateId,
      };
    } catch {
      return { connected: false, balance: '0.00', spendLimit: '0.00' };
    }
  }

  async requestAuthorization(): Promise<{ authUrl: string }> {
    const response = await fetch(`${this.config.walletUrl}/api/auth/request`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        agentId: 'mimo-web3-agent',
        permissions: ['pay', 'create-card'],
      }),
    });
    const data = await response.json();
    this.mandateId = data.mandateId;
    return { authUrl: data.authUrl };
  }

  async pay(request: PaymentRequest): Promise<PaymentResult> {
    if (!this.mandateId) return { success: false, error: 'No mandate authorized' };

    try {
      const response = await fetch(`${this.config.walletUrl}/api/payment/x402`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mandateId: this.mandateId,
          amount: request.amount,
          recipient: request.recipient,
          description: request.description,
          network: this.config.network,
          currency: this.config.currency,
        }),
      });
      const data = await response.json();
      const result: PaymentResult = { success: data.success, txHash: data.txHash, error: data.error };
      this.transactionLog.push(result);
      return result;
    } catch (error) {
      const result: PaymentResult = { success: false, error: String(error) };
      this.transactionLog.push(result);
      return result;
    }
  }

  async createVirtualCard(amount: string): Promise<{ cardId: string }> {
    if (!this.mandateId) throw new Error('No mandate authorized');

    const response = await fetch(`${this.config.walletUrl}/api/card/create`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        mandateId: this.mandateId,
        amount,
        network: this.config.network,
      }),
    });
    const data = await response.json();
    return { cardId: data.cardId };
  }

  getTransactionLog(): PaymentResult[] {
    return this.transactionLog;
  }
}