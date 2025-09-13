// src/infra/http/controllers/orgs/register.ts
import { type FastifyInstance } from "fastify";
import { registerOrgSchema } from "@/infra/http/schemas/orgs";
import { PrismaOrgsRepository } from "@/infra/repositories/prisma-orgs-repository";
import { RegisterOrgUseCase } from "@/application/use-cases/register-org";

export async function registerOrg(app: FastifyInstance) {
  app.post("/orgs", async (req, reply) => {
    const body = registerOrgSchema.parse(req.body);
    const orgsRepo = new PrismaOrgsRepository();
    const useCase = new RegisterOrgUseCase(orgsRepo);
    const { org } = await useCase.execute(body);
    return reply.status(201).send({ id: org.id });
  });
}
