export type AiTaskInput = {
  taskName: string;
  payload: Record<string, unknown>;
};

export type AiTaskOutput = {
  accepted: boolean;
  summary?: string;
  metadata?: Record<string, unknown>;
};

export interface AiProvider {
  run(input: AiTaskInput): Promise<AiTaskOutput>;
}

