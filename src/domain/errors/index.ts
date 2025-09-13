// src/domain/errors/index.ts
export class ResourceNotFoundError extends Error {
  constructor(message = "Resource not found") { super(message); }
}
export class InvalidCredentialsError extends Error {
  constructor() { super("Invalid credentials"); }
}
