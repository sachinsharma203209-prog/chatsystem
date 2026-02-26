import type { FastifyInstance } from "fastify";
import { getSubscriptionController } from "./subscription.controller";

export async function subscriptionRoutes(app: FastifyInstance) {
  app.get("/", getSubscriptionController);
}
