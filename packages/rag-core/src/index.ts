export type RAGChunk = { id: string; content: string; score: number };

export function rankChunks(chunks: RAGChunk[]) {
  return [...chunks].sort((a, b) => b.score - a.score);
}
