import { NextFunction, Request, Response } from "express";
import { ZodError } from "zod";
import { AppError } from "../lib/errors";

// Express identifies error-handling middleware by arity (4 params) — keep all of them.
export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  if (err instanceof ZodError) {
    res.status(400).json({
      error: "ValidationError",
      message: "Request validation failed",
      details: err.issues.map((issue) => ({
        path: issue.path.join("."),
        message: issue.message,
      })),
    });
    return;
  }

  if (err instanceof AppError) {
    res.status(err.statusCode).json({ error: err.name, message: err.message });
    return;
  }

  // eslint-disable-next-line no-console
  console.error("Unexpected error:", err);
  res.status(500).json({ error: "InternalServerError", message: "Something went wrong" });
}

export function notFoundHandler(req: Request, res: Response): void {
  res.status(404).json({ error: "NotFound", message: `Route ${req.method} ${req.path} not found` });
}
