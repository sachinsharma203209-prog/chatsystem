import type { FastifyReply, FastifyRequest } from "fastify";
import { WorkspaceService } from "./workspace.service";

const service = new WorkspaceService();

export async function listWorkspacesController(_request: FastifyRequest, reply: FastifyReply) {
  return reply.send(service.list());
}
