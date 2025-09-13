// src/infra/http/controllers/pets/list.ts
import type { FastifyInstance } from "fastify";
import { listPetsQuerySchema } from "@/infra/http/schemas/pets";
import { ListPetsByCityUseCase } from "@/application/use-cases/list-pets-by-city";
import { PrismaPetsRepository } from "@/infra/repositories/prisma-pets-repository";
import type { PetFilters } from "@/domain/repositories/pets-repository";

export async function listPets(app: FastifyInstance) {
  app.get("/pets", async (req) => {
    const query = listPetsQuerySchema.parse(req.query);
    const { city, ...maybeFilters } = query;

    // mantém apenas chaves com valor definido
    const filters: PetFilters = {};
    if (maybeFilters.age !== undefined) filters.age = maybeFilters.age;
    if (maybeFilters.size !== undefined) filters.size = maybeFilters.size;
    if (maybeFilters.energy !== undefined) filters.energy = maybeFilters.energy;
    if (maybeFilters.independence !== undefined) filters.independence = maybeFilters.independence;
    if (typeof maybeFilters.environment === "string") filters.environment = maybeFilters.environment;

    const useCase = new ListPetsByCityUseCase(new PrismaPetsRepository());
    const { pets } = await useCase.execute({ city, filters });
    return { pets };
  });
}
