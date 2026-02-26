import type { FastifyReply, FastifyRequest } from "fastify";
import { TrainingService } from "./training.service";

const service = new TrainingService();

export async function enqueueTrainingController(
  request: FastifyRequest<{ Body: { botId: string; source: string } }>,
  reply: FastifyReply
) {
  return reply.send(service.enqueue(request.body));
}
