import { Component,ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import {CommonModule} from '@angular/common';

@Component({
  selector: 'app-checkout',
  standalone:true,
  imports: [ FormsModule, CommonModule],
  templateUrl: './checkout.html',
  styleUrl: './checkout.css'
})
export class Checkout {
  //1 -  as variaveis que o html tem que responder
  pedidoId: number = 1;
  metodo: string = 'CARTAO';
  numeroCartao: string = '';

  mensagem: string = ''; //guarda a resposta da API para a requisição

  // 2 - injetando motor HTML
  constructor(private http: HttpClient, private cdr: ChangeDetectorRef){}

  //3 - Afunção que dispara quando clicamos no botão 

  fazerPagamento(){
    const payload={
      pedidoId: this.pedidoId,
      metodo: this.metodo,
      numeroCartao: this.numeroCartao
    };

    // 4 - Disparando o POST do Spring Boot
    this.http.post('http://localhost:8080/pagamentos/checkout', payload, {responseType: 'text'})
    .subscribe({
      next: (resposta) => {
        this.mensagem = 'Sucesso: ' + resposta
        this.cdr.detectChanges()
      },
      error: (error) => {
        this.mensagem = 'falha' + error.error
        this.cdr.detectChanges()
      }
    })
  }
  }

