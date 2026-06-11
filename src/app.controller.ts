import { Produto } from './modelo/Produto';
import { Controller, Get, Post, Param, Body, NotFoundException, ParseIntPipe, Put, Delete } from '@nestjs/common';
import { AppService } from './app.service';


@Controller()
export class AppController {
  constructor(private readonly AppService: AppService) { }

  //Retornar um texto de funcionamento do Node
  @Get() // http://localHost:3000
  getStatus(): string {
    return "O node esta rodando" + new Date();
  }

  //rota para retornar todos produtos
  @Get("/produtos") //http://localHost:3000/produtos
  listarTodosProdutos(): Array<Produto> {
    console.log("entrou no método: listarTodosProdutos");
    return this.AppService.listarTodosProdutos();
  }

  //rota para incluir um produto recebe o Json da requisição
  @Post()
  public salvar(@Body() produto: Produto): Produto {
    console.log("entrou no metodo: salvar");
    return this.AppService.salvar(produto);
  }

  //rota para buscar por código
  @Get("/produtos/:codigo")
  //@Param e @Query sempre chegam como string — use Pipes para converter o tipo
  public buscarPorCodigo(@Param('codigo', ParseIntPipe) codigo: number): Produto {
    console.log("entrou no método: buscarPorId com o ID:", codigo);

    const cliente = this.AppService.buscarPorCodigo(codigo);

    if (!cliente) {
      throw new NotFoundException(`Produto com codigo ${codigo} não foi encontrado.`);
    }

    return cliente;
  }

  //rota para Alterar um produto
  @Put('/produtos/:codigo')
  public alterar(@Param('codigo', ParseIntPipe) codigo: number, @Body() produto: Produto): Produto {
    console.log("Entrou no metodo alterar");
    return this.AppService.atualizar(codigo, produto);
  }

  //rota para excluir um produto
  @Delete('/produtos/:codigo')
  public excluir(@Param('codigo', ParseIntPipe) codigo: number): object {
    this.AppService.excluir(codigo);
    return { mensagem: `Produto com codigo ${codigo} removido com sucesso.` };
  }

}

