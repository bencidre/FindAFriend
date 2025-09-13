// src/application/use-cases/register-pet.ts

import type { PetsRepository } from "@/domain/repositories/pets-repository";
import type { Age, EnergyLevel, Independence, Size } from "@prisma/client";

export type RegisterPetInput = {
  orgId: string;
  name: string;
  description?: string | undefined;
  age: Age;
  size: Size;
  energy: EnergyLevel;
  independence: Independence;
  environment?: string | undefined;
};

export class RegisterPetUseCase {
  constructor(private petsRepo: PetsRepository) {}
  async execute(input: RegisterPetInput) {
    const pet = await this.petsRepo.create(input);
    return { pet };
  }
}
