// src/application/use-cases/register-org.ts
import bcrypt from "bcryptjs";
import type { OrgsRepository } from "@/domain/repositories/orgs-repository";

export type RegisterOrgInput = {
  name: string;
  email: string;
  password: string; // <- senha em claro chega aqui
  whatsapp: string;
  street: string;
  number: string;
  neighborhood: string;
  city: string;
  state: string;
  cep: string;
};

export class RegisterOrgUseCase {
  constructor(private orgsRepo: OrgsRepository) {}

  async execute(input: RegisterOrgInput) {
    const passwordHash = await bcrypt.hash(input.password, 10);

    // ✅ NÃO espalhe o input inteiro!
    const { password, ...rest } = input;

    const org = await this.orgsRepo.create({
      ...rest,
      passwordHash, // só esse vai para o banco
    });

    return { org };
  }
}
