import { FastifyReply, FastifyRequest } from "fastify";
import { AuthService } from "./auth.service";

const service = new AuthService();

export async function loginController(request: FastifyRequest, reply: FastifyReply) {
  const token = await service.login(request.body as { email: string; password: string });
  return reply.send({ token });
}
