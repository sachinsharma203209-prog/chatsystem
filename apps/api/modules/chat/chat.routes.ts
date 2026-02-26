import type { FastifyInstance } from "fastify";
import { createChatMessageController } from "./chat.controller";

export async function chatRoutes(app: FastifyInstance) {
  app.post("/messages", createChatMessageController);
}
