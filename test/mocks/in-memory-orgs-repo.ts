// test/mocks/in-memory-orgs-repo.ts
// test/mocks/in-memory-orgs-repo.ts
import type { Org } from "@prisma/client";
import type { CreateOrgInput, OrgsRepository } from "@/domain/repositories/orgs-repository";
import { randomUUID } from "node:crypto";

export class InMemoryOrgsRepository implements OrgsRepository {
  public items: Org[] = [];
  async create(data: CreateOrgInput) {
    const org: Org = { id: randomUUID(), createdAt: new Date(), updatedAt: new Date(), ...data };
    this.items.push(org);
    return org;
  }
  findByEmail(email: string) { return Promise.resolve(this.items.find(o => o.email === email) ?? null); }
  findById(id: string) { return Promise.resolve(this.items.find(o => o.id === id) ?? null); }
}
