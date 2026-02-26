import type { FastifyInstance } from "fastify";
import { listWorkspacesController } from "./workspace.controller";

export async function workspaceRoutes(app: FastifyInstance) {
  app.get("/", listWorkspacesController);
}
