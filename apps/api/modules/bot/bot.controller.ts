import type { FastifyReply, FastifyRequest } from "fastify";
import { BotService } from "./bot.service";

const service = new BotService();

export async function listBotsController(
  request: FastifyRequest<{ Querystring: { workspaceId?: string } }>,
  reply: FastifyReply
) {
  const workspaceId = request.query.workspaceId ?? "ws_001";
  return reply.send(service.list(workspaceId));
}
