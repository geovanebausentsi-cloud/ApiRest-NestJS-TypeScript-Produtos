import { Produto } from './modelo/Produto';
import { Injectable, NotFoundException } from '@nestjs/common';


@Injectable()
export class AppService {

  // Array de Produtos:
  private listaProdutos: Array<Produto> = [];

  constructor() {
    const Produto1 = new Produto(1, 'Feirinha Plasvale', 'Feirinha Plasvale Pote', 3.99);
    const Produto2 = new Produto(2, 'Atum Pescador', 'Atum Pescador Ralado', 9.69);
    const Produto3 = new Produto(3, 'Cafe 3 Coracoes', 'Cafe 3 Coracoes Gourmet', 29.72);
    const Produto4 = new Produto(4, 'Carne Frango Kifrang', 'Carne Frango Kifrang 500g', 31.25);
    const Produto5 = new Produto(4, 'Repolho Roxo', 'Repolho Roxo Kg', 5.17);
    const Produto6 = new Produto(6, 'Abacate', 'Abacate Kg', 2.53);
    const Produto7 = new Produto(7, 'Alface', 'Alface Und', 2.89);
    const Produto8 = new Produto(8, 'Aipim', 'Aipim Kg', 8.15);
    const Produto9 = new Produto(9, 'Cenoura', 'Cenoura Kg', 4.12);
    const Produto10 = new Produto(10, 'Tomate', 'Tomate Kg', 7.25);
    const Produto11 = new Produto(11, 'Chocolate Nestle', 'Chocolate Nestle Cho', 2.99);
    const Produto12 = new Produto(12, 'Feijao Nico', 'Feijao Nico Preto Tp', 7.25);


    //adcionar os objetos ao array
    this.listaProdutos.push(Produto1, Produto2, Produto3, Produto4, Produto5, Produto6, Produto7, Produto8, Produto9, Produto10, Produto11, Produto12);

    console.log(this.listaProdutos)
  }

  //exibir todos produtos
  public listarTodosProdutos(): Array<Produto> {
    return this.listaProdutos;
  }

  //Incluir um produto 
  public salvar(produto: Produto): Produto {
    //cria um novo registro
    const incluirProduto = new Produto(
      this.obterProximoCodigo(),
      produto.descricao,
      produto.marca,
      produto.valor
    );

    this.listaProdutos.push(incluirProduto);
    return incluirProduto;
  }

  //obter próximo codigo
  public obterProximoCodigo(): number {
    if (this.listaProdutos.length == 0) {
      return 1
    } else {
      // Pega o último produto que foi adicionado na sua lista.
      let ultimoregistro = this.listaProdutos[
        this.listaProdutos.length - 1
      ];
      //Ele olha para o objeto do último produto que acabou de encontrar, pega o .codigo dele (por exemplo, cod 3) e soma + 1.
      return ultimoregistro.codigo + 1
    }
  }

  //Consultar pelo código 
  public buscarPorCodigo(codigo: number): Produto | undefined {
    return this.listarTodosProdutos().find(
      produto => produto.codigo === codigo
    );
  }

  //Alterar um produto
  public atualizar(codigo: number, produto: Produto): Produto {
    let indice = this.listaProdutos.findIndex(
      p => p.codigo == codigo
    );

    if (indice === -1) {
      throw new NotFoundException(`Produto com codigo ${codigo} não encontrado.`);
    }

    //garante que o código da URL prevalece
    produto.codigo = codigo;

    this.listaProdutos[indice] = produto;
    return produto;
  }

  //excluir um registro 
  public excluir(codigo: number): void {
    let indice = this.listaProdutos.findIndex(
      cliente => cliente.codigo == codigo
    );

    // não encontrado
    if (indice === -1) {
      throw new NotFoundException(`Produto com codigo ${codigo} não encontrado.`);
    }

    this.listaProdutos.splice(indice, 1);
  }

}
