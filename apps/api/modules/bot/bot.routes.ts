import type { FastifyInstance } from "fastify";
import { listBotsController } from "./bot.controller";

export async function botRoutes(app: FastifyInstance) {
  app.get("/", listBotsController);
}
