// src/infra/http/controllers/auth/authenticate.ts
import { type FastifyInstance } from "fastify";
import { authSchema } from "@/infra/http/schemas/orgs";
import { PrismaOrgsRepository } from "@/infra/repositories/prisma-orgs-repository";
import { AuthenticateOrgUseCase } from "@/application/use-cases/authenticate-org";

export async function authenticate(app: FastifyInstance) {
  app.post("/sessions", async (req, reply) => {
    const { email, password } = authSchema.parse(req.body);
    const useCase = new AuthenticateOrgUseCase(new PrismaOrgsRepository());
    const { org } = await useCase.execute({ email, password });
    const token = await reply.jwtSign({ sub: org.id });
    return reply.status(200).send({ token });
  });
}
