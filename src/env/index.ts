// src/env/index.ts
import "dotenv/config";           // <-- carrega .env
import { z } from "zod";

const envSchema = z.object({
  DATABASE_URL: z.string().min(1, "Required"),
  JWT_SECRET: z.string().min(16, "Use a stronger secret (>=16 chars)"),
  PORT: z.coerce.number().int().default(3333),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  console.error("❌ Invalid environment variables:", parsed.error.format());
  process.exit(1);
}

export const env = parsed.data;
