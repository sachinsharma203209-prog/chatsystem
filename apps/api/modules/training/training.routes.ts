import type { FastifyInstance } from "fastify";
import { enqueueTrainingController } from "./training.controller";

export async function trainingRoutes(app: FastifyInstance) {
  app.post("/", enqueueTrainingController);
}
