// Integration seams for future infrastructure. The demos use local adapters only;
// these contracts deliberately contain no credentials or hidden network calls.

export interface EmbeddingAdapter {
  embed(text: string): Promise<number[]>;
}

export interface VectorStoreAdapter {
  upsert(documentId: string, chunks: { text: string; embedding: number[] }[]): Promise<void>;
  search(
    embedding: number[],
    topK: number,
  ): Promise<{ documentId: string; text: string; score: number }[]>;
}

export interface AnswerAdapter {
  groundedAnswer(question: string, contexts: string[]): Promise<string>;
}

export interface QueueAdapter<T> {
  publish(message: T, idempotencyKey: string): Promise<void>;
}

export const localIntegrationStatus = {
  llm: "not_configured",
  embeddings: "local_hash",
  vectorStore: "in_memory",
  queue: "in_memory",
  mcpTransport: "local_simulator",
} as const;
