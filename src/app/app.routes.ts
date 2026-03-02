import { Routes } from '@angular/router';

//paginas da aplicação
import { FazerPedido } from './pages/fazer-pedido/fazer-pedido';
import { ListarPedidos } from './pages/listar-pedidos/listar-pedidos';
import { Checkout } from './pages/checkout/checkout';

export const routes: Routes = [
    // Cada rota da aplicação
    {path: 'fazer-pedido', component: FazerPedido},
    {path: 'lista-pedidos', component: ListarPedidos},
    {path: 'checkout', component: Checkout},

    //Rota raiz localhost:4200/
    {path:'', redirectTo: '/lista-pedidos', pathMatch: 'full'}
];
