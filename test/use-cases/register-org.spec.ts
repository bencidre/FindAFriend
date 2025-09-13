// test/use-cases/register-org.spec.ts
import { describe, it, expect } from "vitest";
import { RegisterOrgUseCase } from "@/application/use-cases/register-org";
import { InMemoryOrgsRepository } from "../mocks/in-memory-orgs-repo";

describe("RegisterOrgUseCase", () => {
  it("deve registrar uma ORG com endereço e whatsapp", async () => {
    const repo = new InMemoryOrgsRepository();
    const sut = new RegisterOrgUseCase(repo);

    const { org } = await sut.execute({
      name: "ONG Patinhas",
      email: "contato@patinhas.org",
      password: "123456",
      whatsapp: "11988887777",
      street: "Rua A", number: "100", neighborhood: "Centro",
      city: "São Paulo", state: "SP", cep: "01000-000",
    });

    expect(org.id).toBeDefined();
    expect(org.city).toBe("São Paulo");
  });
});
