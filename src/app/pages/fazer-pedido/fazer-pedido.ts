import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-fazer-pedido',
  imports: [FormsModule, CommonModule],
  templateUrl: './fazer-pedido.html',
  styleUrl: './fazer-pedido.css',
})
export class FazerPedido {
  descricao: string = ''
  valor: number  = 0
  mensagem: string = ''

  constructor(private http: HttpClient) {}

  salvarPedido(){
    const payload = {
      descricao: this.descricao,
      valor: this.valor
    }

    //vamos supor aqui que o Spring Boot Tem uma rota POST em /pedidos Para criar pedidos
    this.http.post('http://localhost:8080/pedido', payload).subscribe({
      next: (resposta: any) => {
        this.mensagem = 'Pedido cadastrado com sucesso!'
        //Limpar campos apos uso
        this.descricao = ''
        this.valor = 0
      },
      error: (erro) => {
        this.mensagem = 'erro ao cadastrar o pedido, olhe o console'
        console.error(erro)
      }
    })
  }
}
