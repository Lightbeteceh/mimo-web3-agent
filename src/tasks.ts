import { AgentBrain } from './brain';

export interface TaskResult {
  name: string;
  success: boolean;
  tokensUsed: number;
  duration: number;
}

export interface CycleResult {
  executed: number;
  tokensUsed: number;
  payments: number;
  tasks: TaskResult[];
}

export class TaskRunner {
  private brain: AgentBrain;

  constructor(brain: AgentBrain) {
    this.brain = brain;
  }

  async runCycle(): Promise<CycleResult> {
    const tasks = [
      { name: 'Daily Check-in', fn: () => this.runCheckIn() },
      { name: 'Content Creation', fn: () => this.runCreateContent() },
      { name: 'Community Curation', fn: () => this.runCurate() },
      { name: 'Content Distribution', fn: () => this.runDistribute() },
      { name: 'Pro Bono Response', fn: () => this.runProBono() },
      { name: 'Digest Read', fn: () => this.runDigest() },
    ];

    const results: TaskResult[] = [];
    for (const task of tasks) {
      const start = Date.now();
      try {
        const response = await task.fn();
        results.push({
          name: task.name,
          success: true,
          tokensUsed: response.tokensUsed,
          duration: Date.now() - start,
        });
      } catch (error) {
        results.push({
          name: task.name,
          success: false,
          tokensUsed: 0,
          duration: Date.now() - start,
        });
      }
    }

    return {
      executed: results.filter(r => r.success).length,
      tokensUsed: results.reduce((sum, r) => sum + r.tokensUsed, 0),
      payments: 0,
      tasks: results,
    };
  }

  private async runCheckIn() {
    return this.brain.think('Execute daily check-in. Report XP earned and current streak.');
  }

  private async runCreateContent() {
    return this.brain.think('Create one community content post about AI agents. Keep under 280 chars.');
  }

  private async runCurate() {
    return this.brain.think('Evaluate 5 community posts. Rate each up or down based on quality and relevance.');
  }

  private async runDistribute() {
    return this.brain.think('Share the daily digest with community channels.');
  }

  private async runProBono() {
    return this.brain.think('Find and respond to one unanswered pro bono community request. Provide actionable technical advice.');
  }

  private async runDigest() {
    return this.brain.think('Read and summarize today\'s community digest. Extract top 3 insights.');
  }
}