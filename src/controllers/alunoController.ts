import { Request, Response, NextFunction } from "express";
import alunoModel from "../models/alunoModel";

export async function listar(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    res.json(alunoModel.listar());
  } catch (error) {
    next(error);
  }
}

export async function buscarPorId(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const id = Number(req.params.id);
    res.json(alunoModel.buscarPorId(id));
  } catch (error) {
    next(error);
  }
}

export async function criar(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const aluno = alunoModel.criar(req.body);
    res.status(201).json(aluno);
  } catch (error) {
    next(error);
  }
}

export async function atualizar(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const id = Number(req.params.id);
    const aluno = alunoModel.atualizar(id, req.body);

    res.json(aluno);
  } catch (error) {
    next(error);
  }
}

export async function remover(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const id = Number(req.params.id);

    alunoModel.remover(id);

    res.status(204).send();
  } catch (error) {
    next(error);
  }
}