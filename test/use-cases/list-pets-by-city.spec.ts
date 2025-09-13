// test/mocks/in-memory-pets-repo.ts
import { randomUUID } from "crypto";
import type { Pet } from "@prisma/client";
import type {
  CreatePetInput,
  PetFilters,
  PetsRepository,
} from "@/domain/repositories/pets-repository";

export class InMemoryPetsRepository implements PetsRepository {
  public items: (Pet & { orgCity: string; orgWhatsapp: string })[] = [];

  async create(data: CreatePetInput): Promise<Pet> {
    const now = new Date();
    const pet: Pet = {
      id: randomUUID(),
      name: data.name,
      description: data.description ?? null,
      age: data.age,
      size: data.size,
      energy: data.energy,
      independence: data.independence,
      environment: data.environment ?? null,
      orgId: data.orgId,
      createdAt: now,
      updatedAt: now,
    };
    // valores “fake” só para testes
    this.items.push({ ...pet, orgCity: "São Paulo", orgWhatsapp: "11999999999" });
    return pet;
  }

  async findById(id: string): Promise<(Pet & { orgCity: string; orgWhatsapp: string }) | null> {
    return this.items.find(p => p.id === id) ?? null;
  }

  async findManyByCity(city: string, filters: PetFilters = {}): Promise<Pet[]> {
    const env = filters.environment?.toLowerCase();

    return this.items
      .filter(p => p.orgCity.toLowerCase() === city.toLowerCase())
      .filter(p => filters.age === undefined || p.age === filters.age)
      .filter(p => filters.size === undefined || p.size === filters.size)
      .filter(p => filters.energy === undefined || p.energy === filters.energy)
      .filter(p => filters.independence === undefined || p.independence === filters.independence)
      .filter(p => env === undefined || (p.environment !== null && p.environment.toLowerCase() === env))
      // devolve apenas o tipo Pet (sem orgCity/orgWhatsapp)
      .map(({ orgCity, orgWhatsapp, ...pet }) => pet);
  }
}

// (Opcional) Se quiser também export default, descomente:
// export default InMemoryPetsRepository;
