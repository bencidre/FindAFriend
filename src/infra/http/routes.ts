import type { FastifyInstance } from "fastify";
import { registerOrg } from "./controllers/orgs/register";
import { authenticate } from "./controllers/auth/authenticate";
import { createPet } from "./controllers/pets/create";
import { listPets } from "./controllers/pets/list";
import { showPet } from "./controllers/pets/show";

export async function routes(app: FastifyInstance) {
  app.get("/health", () => ({ ok: true })); // -> /api/health
  await registerOrg(app);
  await authenticate(app);
  await createPet(app);
  await listPets(app);
  await showPet(app);
}
