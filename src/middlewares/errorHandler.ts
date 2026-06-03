import { Request, Response, NextFunction } from "express";
import {
  ValidationError,
  NotFoundError,
  ConflictError
} from "../errors";

export function errorHandler(
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
) {

  if (err instanceof ValidationError) {
    return res.status(400).json({
      erro: err.message
    });
  }

  if (err instanceof NotFoundError) {
    return res.status(404).json({
      erro: err.message
    });
  }

  if (err instanceof ConflictError) {
    return res.status(409).json({
      erro: err.message
    });
  }

  return res.status(500).json({
    erro: "Erro interno do servidor"
  });
}