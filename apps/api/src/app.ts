import Fastify from "fastify";
import { authRoutes } from "../modules/auth/auth.routes";
import { botRoutes } from "../modules/bot/bot.routes";
import { chatRoutes } from "../modules/chat/chat.routes";
import { subscriptionRoutes } from "../modules/subscription/subscription.routes";
import { trainingRoutes } from "../modules/training/training.routes";
import { workspaceRoutes } from "../modules/workspace/workspace.routes";

export function buildApp() {
  const app = Fastify({ logger: true });

  app.get("/health", async () => ({ ok: true }));
  app.register(authRoutes, { prefix: "/auth" });
  app.register(workspaceRoutes, { prefix: "/workspace" });
  app.register(botRoutes, { prefix: "/bot" });
  app.register(chatRoutes, { prefix: "/chat" });
  app.register(trainingRoutes, { prefix: "/training" });
  app.register(subscriptionRoutes, { prefix: "/subscription" });

  return app;
}
