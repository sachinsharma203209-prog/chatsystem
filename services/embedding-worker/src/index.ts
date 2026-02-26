export async function processEmbeddingJob(jobId: string) {
  console.log(`embedding-worker processing ${jobId}`);
}

void processEmbeddingJob("job_seed_001");
