import { Produto } from './modelo/Produto';
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class AppService {

  constructor(
    @InjectRepository(Produto)
    private produtoRepository: Repository<Produto>
  ) { }

  //exibir todos produtos existentes no banco de dados
  public async listarTodosProdutos(): Promise<Array<Produto>> {
    return await this.produtoRepository.find();
  }

  //Incluir um produto
  public async salvar(produto: Produto): Promise<Produto> {
    // código gerado automaticamente pelo AUTO_INCREMENT do banco
    return await this.produtoRepository.save(produto);
  }

  //Consultar pelo código
  public async buscarPorCodigo(codigo: number): Promise<Produto | null> {
    const produto = await this.produtoRepository.findOneBy({ codigo });

    if (!produto) {
      throw new NotFoundException(`Produto com codigo ${codigo} não encontrado.`);
    }

    return produto;
  }

  //Alterar um produto
  public async atualizar(codigo: number, produto: Produto): Promise<Produto> {
    //Verifica se o produto existe no banco de dados
    const editProduto = await this.produtoRepository.findOneBy({ codigo });

    if (!editProduto) {
      throw new NotFoundException(`Produto com codigo ${codigo} não encontrado.`);
    }

    //Atualiza apenas os campos necessários
    editProduto.descricao = produto.descricao;
    editProduto.marca = produto.marca;
    editProduto.valor = produto.valor;

    //Salva as alterações
    await this.produtoRepository.save(editProduto);

    //Retorna o registro alterado
    return editProduto;
  }

  //excluir um registro
  public async excluir(codigo: number): Promise<void> {
    await this.buscarPorCodigo(codigo); // lança 404 se não existir
    await this.produtoRepository.delete(codigo);
  }

}