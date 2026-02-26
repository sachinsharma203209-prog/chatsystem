export class TrainingService {
  enqueue(input: { botId: string; source: string }) {
    return { jobId: "train_001", status: "queued", ...input };
  }
}
