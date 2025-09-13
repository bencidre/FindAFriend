// src/infra/http/schemas/orgs.ts
import { z } from "zod";

export const registerOrgSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
  whatsapp: z.string().min(8),
  street: z.string(),
  number: z.string(),
  neighborhood: z.string(),
  city: z.string(),
  state: z.string().length(2),
  cep: z.string(),
});

export const authSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});
