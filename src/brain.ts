/**
 * Agent Brain — MiMo V2.5 Pro Integration
 * Core reasoning engine for autonomous task execution
 */

export interface BrainConfig {
  apiKey: string;
  model: string;
  maxContext: number;
}

export interface BrainResponse {
  content: string;
  tokensUsed: number;
  reasoning: string;
}

export class AgentBrain {
  private config: BrainConfig;
  private tokenUsage: number = 0;
  private history: Array<{ role: string; content: string }> = [];

  constructor(config: BrainConfig) {
    this.config = config;
  }

  /**
   * Process a task prompt through MiMo V2.5 Pro
   */
  async think(prompt: string, context?: string): Promise<BrainResponse> {
    const fullPrompt = context 
      ? `Context:\n${context}\n\nTask:\n${prompt}`
      : prompt;

    this.history.push({ role: 'user', content: fullPrompt });

    // Call MiMo API (OpenAI-compatible endpoint)
    const response = await fetch('https://api.mimo.xiaomi.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.config.apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: this.config.model,
        messages: this.history,
        max_tokens: 4096,
        temperature: 0.7,
      }),
    });

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content || '';
    const tokensUsed = data.usage?.total_tokens || 0;

    this.tokenUsage += tokensUsed;
    this.history.push({ role: 'assistant', content });

    return {
      content,
      tokensUsed,
      reasoning: this.extractReasoning(content),
    };
  }

  /**
   * Multi-step reasoning for complex tasks
   */
  async reason(task: string, steps: number = 3): Promise<string[]> {
    const results: string[] = [];
    let context = '';

    for (let i = 0; i < steps; i++) {
      const prompt = `Step ${i + 1}/${steps}: ${task}\n\nPrevious context: ${context || 'None'}`;
      const response = await this.think(prompt);
      results.push(response.content);
      context = results.join('\n---\n');
    }

    return results;
  }

  /**
   * Get total token usage
   */
  getTokenUsage(): number {
    return this.tokenUsage;
  }

  /**
   * Reset conversation history
   */
  reset(): void {
    this.history = [];
  }

  private extractReasoning(content: string): string {
    const match = content.match(/<reasoning>([\s\S]*?)<\/reasoning>/);
    return match?.[1]?.trim() || '';
  }
}