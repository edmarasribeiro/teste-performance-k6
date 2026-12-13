import http from 'k6/http';
import { check, sleep } from 'k6';
import { BASE_URL } from '../config/config.js';
import { compras } from '../utils/dados.js';
import { tempoCheckout, pedidosCriados } from '../utils/metricas.js';

 
    export default function () {
      const params = { headers: { 'Content-Type': 'application/json' } };
    
      // Dados dinâmicos: um e-mail diferente a cada execução
      const usuario = {
        name: 'Cliente Teste',
        email: `cliente_${__VU}_${__ITER}_${Date.now()}@teste.com`,
        password: '123456',
      };
    
      // 1. Cadastro
      const cadastro = http.post(`${BASE_URL}/auth/register`, JSON.stringify(usuario), { ...params, tags: { name: 'cadastro' } });
      check(cadastro, { 'cadastro retornou 201': (r) => r.status === 201 });
      sleep(1);
    
      // 2. Login
      const login = http.post(`${BASE_URL}/auth/login`, JSON.stringify({
      email: usuario.email,
      password: usuario.password,
      }), { ...params, tags: { name: 'login' } });
    
        // Reaproveitamento de dados: guardamos o token do login
      const token = login.json('token');
      sleep(1);
    
      // 3. Consultar meu usuário (rota protegida)
      const perfil = http.get(`${BASE_URL}/auth/me`, {
        headers: { Authorization: `Bearer ${token}` },
        tags: { name: 'perfil' },
      });
    
      // DESAFIO A: crie um check para o login (qual status você espera?)
        check(login, {
        'login retornou 200': (r) => r.status === 200,
      });
    
        sleep(1);
        
      // Sorteia uma linha da massa de dados
      const compra = compras[Math.floor(Math.random() * compras.length)];
      const auth = {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
      };
    
      // 4. Listar produtos (já feito, use como modelo)
      const lista = http.get(`${BASE_URL}/products`, { tags: { name: 'lista' } });
      check(lista, { 'lista retornou 200': (r) => r.status === 200 });
      sleep(1);
    
      // DESAFIO C: ver o produto sorteado (GET /products/{id}) + check + sleep
      const produto = http.get(`${BASE_URL}/products/${compra.productId}`, { tags: { name: 'produto' } });
      check(produto, { 'produto retornou 200': (r) => r.status === 200 });
      sleep(1);
    
    
      // DESAFIO D: colocar no carrinho (POST /cart/items) + check + sleep
      const carrinho = http.post(`${BASE_URL}/cart/items`, JSON.stringify({
        productId: compra.productId,
        quantity: compra.quantity,
      }), { ...auth, tags: { name: 'carrinho' } });
      check(carrinho, { 'carrinho retornou 201': (r) => r.status === 201 });
      sleep(1);
    
      // DESAFIO E: finalizar o pedido (POST /orders) + check
      const pedido = http.post(`${BASE_URL}/orders`, null, { ...auth, tags: { name: 'pedido' } });
      check(pedido, { 'pedido retornou 201': (r) => r.status === 201 });
      if (pedido.status !== 201) {
      console.log(`pedido falhou: status=${pedido.status} body=${pedido.body}`);
    }
      sleep(1);
    
      tempoCheckout.add(pedido.timings.duration);   // duração da requisição "pedido"
      if (pedido.status === 201) {
        pedidosCriados.add(1);
    }
}