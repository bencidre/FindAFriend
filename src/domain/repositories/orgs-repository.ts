// src/domain/repositories/orgs-repository.ts
import type { Org } from "@prisma/client";

export interface CreateOrgInput {
  name: string;
  email: string;
  passwordHash: string;
  whatsapp: string;
  street: string;
  number: string;
  neighborhood: string;
  city: string;
  state: string;
  cep: string;
}

export interface OrgsRepository {
  create(data: CreateOrgInput): Promise<Org>;
  findByEmail(email: string): Promise<Org | null>;
  findById(id: string): Promise<Org | null>;
}
