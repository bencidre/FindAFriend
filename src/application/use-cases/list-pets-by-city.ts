// src/application/use-cases/list-pets-by-city.ts
import type { Pet } from "@prisma/client";
import type { PetFilters, PetsRepository } from "@/domain/repositories/pets-repository";

export class ListPetsByCityUseCase {
  constructor(private petsRepo: PetsRepository) {}

  async execute(params: { city: string; filters?: PetFilters }): Promise<{ pets: Pet[] }> {
    if (!params.city) throw new Error("City is required");
    const pets = await this.petsRepo.findManyByCity(params.city, params.filters);
    return { pets };
  }
}
