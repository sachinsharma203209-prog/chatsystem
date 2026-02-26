import type { FastifyReply, FastifyRequest } from "fastify";
import { ChatService } from "./chat.service";

const service = new ChatService();

export async function createChatMessageController(
  request: FastifyRequest<{ Body: { botId: string; text: string } }>,
  reply: FastifyReply
) {
  return reply.send(service.createMessage(request.body));
}
