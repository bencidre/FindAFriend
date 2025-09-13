// src/domain/repositories/pets-repository.ts
import type { Age, EnergyLevel, Independence, Pet, Size } from "@prisma/client";

export type PetFilters = {
  age?: Age | undefined;
  size?: Size | undefined;
  energy?: EnergyLevel | undefined;
  independence?: Independence | undefined;
  environment?: string | undefined;
};

export type CreatePetInput = {
  orgId: string;
  name: string;
  description?: string | undefined;
  age: Age;
  size: Size;
  energy: EnergyLevel;
  independence: Independence;
  environment?: string | undefined;
};

export interface PetsRepository {
  create(data: CreatePetInput): Promise<Pet>;
  findById(id: string): Promise<(Pet & { orgCity: string; orgWhatsapp: string }) | null>;
  findManyByCity(city: string, filters?: PetFilters): Promise<Pet[]>;
}
