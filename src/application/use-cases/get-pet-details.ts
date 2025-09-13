// src/application/use-cases/get-pet-details.ts
import type { PetsRepository } from "@/domain/repositories/pets-repository"; // ✅

import { ResourceNotFoundError } from "@/domain/errors";

export class GetPetDetailsUseCase {
  constructor(private petsRepo: PetsRepository) {}

  async execute({ petId }: { petId: string }) {
    const pet = await this.petsRepo.findById(petId);
    if (!pet) throw new ResourceNotFoundError();
    // regra: contato com ORG via WhatsApp → expor whatsapp nos detalhes
    return { pet };
  }
}
