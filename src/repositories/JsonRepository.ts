export class JsonRepository<T extends { id: number }> {
    protected dados: T[] = [];
  
    listar(): T[] {
      return this.dados;
    }
  
    buscarPorId(id: number): T | undefined {
      return this.dados.find(item => item.id === id);
    }
  
    criar(item: T): T {
      this.dados.push(item);
      return item;
    }
  
    atualizar(id: number, novoItem: T): T | undefined {
      const indice = this.dados.findIndex(item => item.id === id);
  
      if (indice === -1) return undefined;
  
      this.dados[indice] = novoItem;
      return novoItem;
    }
  
    remover(id: number): boolean {
      const indice = this.dados.findIndex(item => item.id === id);
  
      if (indice === -1) return false;
  
      this.dados.splice(indice, 1);
      return true;
    }
  }