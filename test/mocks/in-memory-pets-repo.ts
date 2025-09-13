// src/infra/repositories/prisma-pets-repository.ts
import { prisma } from "@/infra/database/prisma";
import type {
  CreatePetInput,
  PetFilters,
  PetsRepository,
} from "@/domain/repositories/pets-repository";

// Use inline type para não gerar import em runtime
type Pet = import("@prisma/client").Pet;

export class PrismaPetsRepository implements PetsRepository {
  async create(data: CreatePetInput): Promise<Pet> {
    const { description, environment, ...rest } = data;

    return prisma.pet.create({
      data: {
        ...rest,
        description: description ?? null, // normalize undefined -> null
        environment: environment ?? null,
      },
    });
  }

  async findById(id: string): Promise<(Pet & { orgCity: string; orgWhatsapp: string }) | null> {
    const petWithOrg = await prisma.pet.findUnique({
      where: { id },
      include: { org: { select: { city: true, whatsapp: true } } },
    });
    if (!petWithOrg) return null;

    const { org, ...pet } = petWithOrg;
    return { ...(pet as Pet), orgCity: org.city, orgWhatsapp: org.whatsapp };
  }

  async findManyByCity(city: string, filters: PetFilters = {}): Promise<Pet[]> {
    const where: any = { org: { city: { equals: city, mode: "insensitive" } } };

    if (filters.age !== undefined) where.age = filters.age;
    if (filters.size !== undefined) where.size = filters.size;
    if (filters.energy !== undefined) where.energy = filters.energy;
    if (filters.independence !== undefined) where.independence = filters.independence;
    if (filters.environment !== undefined) {
      where.environment = { equals: filters.environment, mode: "insensitive" };
    }

    return prisma.pet.findMany({ where, orderBy: { createdAt: "desc" } });
  }
}
