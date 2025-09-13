// src/infra/http/controllers/pets/create.ts
import type { FastifyInstance } from "fastify";
import { verifyJwt } from "@/infra/http/middlewares/verify-jwt";
import { createPetSchema } from "@/infra/http/schemas/pets";
import { RegisterPetUseCase, type RegisterPetInput } from "@/application/use-cases/register-pet";
import { PrismaPetsRepository } from "@/infra/repositories/prisma-pets-repository";

export async function createPet(app: FastifyInstance) {
  app.post("/pets", { preHandler: [verifyJwt] }, async (req, reply) => {
    const body = createPetSchema.parse(req.body);
    const orgId = (req.user as any).sub as string;

    const payload: RegisterPetInput = {
      orgId,
      name: body.name,
      age: body.age,
      size: body.size,
      energy: body.energy,
      independence: body.independence,
      ...(body.description !== undefined && { description: body.description }),
      ...(body.environment !== undefined && { environment: body.environment }),
    };

    const useCase = new RegisterPetUseCase(new PrismaPetsRepository());
    const { pet } = await useCase.execute(payload);
    return reply.status(201).send({ id: pet.id });
  });
}
