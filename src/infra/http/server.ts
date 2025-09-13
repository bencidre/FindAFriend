// src/infra/http/server.ts
import { env } from "@/env";
import { buildApp } from "./app";

const app = buildApp();
app.listen({ port: env.PORT, host: "0.0.0.0" }).then(() => {
  console.log(`HTTP server running on :${env.PORT}`);
});
