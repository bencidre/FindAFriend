// src/infra/http/schemas/pets.ts
import { z } from "zod";

export const createPetSchema = z.object({
  name: z.string(),
  description: z.string().optional(),
  age: z.enum(["BABY","YOUNG","ADULT","SENIOR"]),
  size: z.enum(["SMALL","MEDIUM","LARGE","GIANT"]),
  energy: z.enum(["LOW","MEDIUM","HIGH"]),
  independence: z.enum(["LOW","MEDIUM","HIGH"]),
  environment: z.string().optional(),
});

export const listPetsQuerySchema = z.object({
  city: z.string().min(1), // regra: obrigatório
  age: z.enum(["BABY","YOUNG","ADULT","SENIOR"]).optional(),
  size: z.enum(["SMALL","MEDIUM","LARGE","GIANT"]).optional(),
  energy: z.enum(["LOW","MEDIUM","HIGH"]).optional(),
  independence: z.enum(["LOW","MEDIUM","HIGH"]).optional(),
  environment: z.string().optional(),
});
