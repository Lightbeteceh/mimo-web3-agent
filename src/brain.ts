/**
 * MiMo V2.5 Pro Brain — Core reasoning engine
 * 
 * Handles:
 * - Service evaluation (cost/benefit analysis)
 * - Decision making (should we pay for this?)
 * - Multi-step reasoning for complex Web3 tasks
 */

export interface BrainConfig {
  apiKey: string;
  model: string;
  maxContext: number;
  maxTokensPerTask: number;
  ownerRules: string[];
}

export interface BrainResponse {
  content: string;
  tokensUsed: number;
  decision: 'proceed' | 'skip' | 'manual_review';
  reasoning: string;
}

export class AgentBrain {
  private config: BrainConfig;
  private tokenUsage: number = 0;
  private history: Array<{ role: string; content: string }> = [];

  constructor(config: BrainConfig) {
    this.config = config;
  }

  async think(prompt: string, context?: string): Promise<BrainResponse> {
    const systemPrompt = `You are an autonomous Web3 agent. Rules:
${this.config.ownerRules.map(r => `- ${r}`).join('\n')}
Always respond with JSON: {"decision": "proceed|skip|manual_review", "reasoning": "...", "action": "..."}`;

    const messages = [
      { role: 'system', content: systemPrompt },
      ...this.history,
      { role: 'user', content: context ? `Context:\n${context}\n\nTask:\n${prompt}` : prompt },
    ];

    const response = await fetch('https://api.mimo.xiaomi.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.config.apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: this.config.model,
        messages,
        max_tokens: 4096,
        temperature: 0.3, // Lower for more deterministic decisions
      }),
    });

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content || '{}';
    const tokensUsed = data.usage?.total_tokens || 0;
    this.tokenUsage += tokensUsed;

    let parsed: any = {};
    try { parsed = JSON.parse(content); } catch { parsed = { decision: 'manual_review', reasoning: content }; }

    this.history.push({ role: 'user', content: prompt });
    this.history.push({ role: 'assistant', content });

    return {
      content,
      tokensUsed,
      decision: parsed.decision || 'manual_review',
      reasoning: parsed.reasoning || '',
    };
  }

  async evaluateService(service: any, budget: number): Promise<BrainResponse> {
    return this.think(
      `Should I purchase this Web3 service?\n\nService: ${JSON.stringify(service, null, 2)}\nBudget remaining: $${budget} USDC\n\nEvaluate: necessity, cost efficiency, alternatives, risk.`,
    );
  }

  getTokenUsage(): number { return this.tokenUsage; }
  reset(): void { this.history = []; }
}
