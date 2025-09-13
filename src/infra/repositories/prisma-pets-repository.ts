// src/infra/repositories/prisma-pets-repository.ts
import { prisma } from "@/infra/database/prisma";
import type { CreatePetInput, PetFilters, PetsRepository } from "@/domain/repositories/pets-repository";
// 👇 ESTE precisa ser type-only
import type { Pet } from "@prisma/client";

export class PrismaPetsRepository implements PetsRepository {
  async create(data: CreatePetInput): Promise<Pet> {
    const { description, environment, ...rest } = data;
    return prisma.pet.create({
      data: {
        ...rest,
        // normaliza opcionais para null (Prisma não gosta de `undefined` presente)
        description: description ?? null,
        environment: environment ?? null,
      },
    });
  }

  async findById(id: string): Promise<(Pet & { orgCity: string; orgWhatsapp: string }) | null> {
    const petWithOrg = await prisma.pet.findUnique({
      where: { id },
      include: {
        org: { select: { city: true, whatsapp: true } },
      },
    });
    if (!petWithOrg) return null;

    // remove o `org` e devolve somente Pet + infos da ORG pedidas no contrato
    const { org, ...pet } = petWithOrg; // `pet` aqui é `Pet`
    return {
      ...(pet as Pet),
      orgCity: org.city,
      orgWhatsapp: org.whatsapp,
    };
  }

  async findManyByCity(city: string, filters: PetFilters = {}): Promise<Pet[]> {
    const where: any = {
      org: { city: { equals: city, mode: "insensitive" } },
    };
    if (filters.age !== undefined) where.age = filters.age;
    if (filters.size !== undefined) where.size = filters.size;
    if (filters.energy !== undefined) where.energy = filters.energy;
    if (filters.independence !== undefined) where.independence = filters.independence;
    if (filters.environment !== undefined) {
      where.environment = { equals: filters.environment, mode: "insensitive" };
    }

    return prisma.pet.findMany({
      where,
      orderBy: { createdAt: "desc" },
    });
  }
}
