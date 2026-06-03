import { JsonRepository } from "../repositories/JsonRepository";
import {
  ValidationError,
  NotFoundError,
  ConflictError
} from "../errors";

export interface Aluno {
  id: number;
  nome: string;
  idade: number;
}

class AlunoModel extends JsonRepository<Aluno> {

  override criar(aluno: Aluno): Aluno {

    if (!aluno.nome?.trim()) {
      throw new ValidationError("Nome é obrigatório");
    }

    if (aluno.idade <= 0) {
      throw new ValidationError("Idade inválida");
    }

    if (this.buscarPorId(aluno.id)) {
      throw new ConflictError("ID já cadastrado");
    }

    return super.criar(aluno);
  }

  override atualizar(id: number, aluno: Aluno): Aluno {

    const existente = this.buscarPorId(id);

    if (!existente) {
      throw new NotFoundError("Aluno não encontrado");
    }

    return super.atualizar(id, aluno)!;
  }

  override remover(id: number): boolean {

    if (!this.buscarPorId(id)) {
      throw new NotFoundError("Aluno não encontrado");
    }

    return super.remover(id);
  }
}

export default new AlunoModel();