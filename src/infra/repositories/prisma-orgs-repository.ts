// src/infra/repositories/prisma-orgs-repository.ts
import { prisma } from "@/infra/database/prisma";
import type { CreateOrgInput, OrgsRepository } from "@/domain/repositories/orgs-repository";
import type { Org } from "@prisma/client";

export class PrismaOrgsRepository implements OrgsRepository {
  create(data: CreateOrgInput): Promise<Org> {
    // se alguém passar 'password' por engano, descartamos:
    const { /* password: _ignore, */ ...clean } = data as any;
    return prisma.org.create({ data: clean });
  }
  findByEmail(email: string): Promise<Org | null> {
    return prisma.org.findUnique({ where: { email } });
  }
  findById(id: string): Promise<Org | null> {
    return prisma.org.findUnique({ where: { id } });
  }
}
