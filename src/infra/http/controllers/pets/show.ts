// src/infra/http/controllers/pets/show.ts
import { type FastifyInstance } from "fastify";
import { z } from "zod";
import { GetPetDetailsUseCase } from "@/application/use-cases/get-pet-details";
import { PrismaPetsRepository } from "@/infra/repositories/prisma-pets-repository";

export async function showPet(app: FastifyInstance) {
  app.get("/pets/:id", async (req, reply) => {
    const { id } = z.object({ id: z.string().uuid() }).parse(req.params);
    const useCase = new GetPetDetailsUseCase(new PrismaPetsRepository());
    const { pet } = await useCase.execute({ petId: id });
    // incluir whatsapp da ORG nos detalhes para contato do adotante
    return reply.send({
      ...pet,
      contact: { whatsapp: (pet as any).orgWhatsapp },
    });
  });
}
