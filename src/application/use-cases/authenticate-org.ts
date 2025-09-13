// src/application/use-cases/authenticate-org.ts
import type { OrgsRepository } from "@/domain/repositories/orgs-repository";
import bcrypt from "bcryptjs";
import { InvalidCredentialsError } from "@/domain/errors";

export class AuthenticateOrgUseCase {
  constructor(private orgsRepo: OrgsRepository) {}

  async execute({ email, password }: { email: string; password: string }) {
    const org = await this.orgsRepo.findByEmail(email);
    if (!org) throw new InvalidCredentialsError();
    const ok = await bcrypt.compare(password, org.passwordHash);
    if (!ok) throw new InvalidCredentialsError();
    return { org };
  }
}
