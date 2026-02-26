import type { FastifyReply, FastifyRequest } from "fastify";
import { SubscriptionService } from "./subscription.service";

const service = new SubscriptionService();

export async function getSubscriptionController(
  request: FastifyRequest<{ Querystring: { workspaceId?: string } }>,
  reply: FastifyReply
) {
  const workspaceId = request.query.workspaceId ?? "ws_001";
  return reply.send(service.getCurrent(workspaceId));
}
