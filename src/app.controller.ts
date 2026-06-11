import { Produto } from './modelo/Produto';
import { Controller, Get, Post, Param, Body, ParseIntPipe, Put, Delete } from '@nestjs/common';
import { AppService } from './app.service';


@Controller()
export class AppController {
  //instancia da classe service que possui todas as implemntações das operações do banco de dados injetada pelo nest
  constructor(private readonly AppService: AppService) { }

  //Retornar um texto de funcionamento do Node
  @Get() // http://localHost:3000
  getStatus(): string {
    return " O node esta rodando :) " + new Date();
  }

  //rota para retornar todos produtos
  @Get("/produtos") //http://localHost:3000/produtos
  async listarTodosProdutos(): Promise<Array<Produto>> {
    console.log("entrou no método: listarTodosProdutos");
    return await this.AppService.listarTodosProdutos();
  }

  //rota para incluir um produto recebe o Json da requisição
  @Post('/produtos')
  async salvar(@Body() produto: Produto): Promise<Produto> {
    console.log("entrou no metodo: salvar");
    return await this.AppService.salvar(produto);
  }

  //rota para buscar por código
  @Get("/produtos/:codigo")
  //@Param e @Query sempre chegam como string — use Pipes para converter o tipo
  async buscarPorCodigo(@Param('codigo', ParseIntPipe) codigo: number): Promise<Produto | null> {
    console.log("entrou no método: buscarPorId com o ID:", codigo);
    return await this.AppService.buscarPorCodigo(codigo);
  }

  //rota para Alterar um produto
  @Put('/produtos/:codigo')
  async alterar(@Param('codigo', ParseIntPipe) codigo: number, @Body() produto: Produto): Promise<Produto> {
    console.log("Entrou no metodo alterar");
    return await this.AppService.atualizar(codigo, produto);
  }

  //rota para excluir um produto
  @Delete('/produtos/:codigo')
  async excluir(@Param('codigo', ParseIntPipe) codigo: number): Promise<object> {
    await this.AppService.excluir(codigo);
    return { mensagem: `Produto com codigo ${codigo} removido com sucesso.` };
  }

}


/**
 * STATUS 
 * Método: GET
 * URL: http://localhost:3000/
 * O que faz: Retorna o texto com a data para avisar que o servidor está online.
 */

/**
 * LISTAR TODOS 
 * Método: GET
 * URL: http://localhost:3000/produtos
 * O que faz: Retorna a lista de todos os produtos cadastrados.
 */

/**
 * CADASTRAR PRODUTO 
 * Método: POST
 * URL: http://localhost:3000/produtos
 * Corpo (JSON): { "descricao": "Teclado", "marca": "Logitech", "valor": 350.00 }
 */

/**
 * BUSCAR POR CÓDIGO 
 * Método: GET
 * URL: http://localhost:3000/produtos/5
 * Parâmetro: Substituir o '5' na URL pelo código do produto desejado.
 */

/**
 * ALTERAR PRODUTO 
 * Método: PUT
 * URL: http://localhost:3000/produtos/5
 * Parâmetro: Substituir o '5' na URL pelo código do produto que quer editar.
 * Corpo (JSON): { "descricao": "Teclado RGB", "marca": "Logitech G", "valor": 399.90 }
 */

/**
 * EXCLUIR PRODUTO
 * Método: DELETE
 * URL: http://localhost:3000/produtos/5
 * Parâmetro: Substituir o '5' na URL pelo código do produto que quer deletar.
 */