import fastify from "fastify";
import fastifyJwt from "@fastify/jwt";
import { env } from "@/env";
import { routes } from "./routes";

export function buildApp() {
  const app = fastify({ logger: true });
  app.register(fastifyJwt, { secret: env.JWT_SECRET });
  app.register(routes, { prefix: "/api" });
  return app;
}
