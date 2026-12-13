import http from 'k6/http';
import { check } from 'k6';
import { BASE_URL } from '../config/config.js';
import { compras } from '../utils/dados.js';


export function navegacao() {
  const id = compras[Math.floor(Math.random() * compras.length)].productId;

  const busca = http.get(`${BASE_URL}/search/products?q=notebook`, { tags: { name: 'busca' } });
  check(busca, { 'busca retornou 200': (r) => r.status === 200 });

  const categorias = http.get(`${BASE_URL}/categories`, { tags: { name: 'categorias' } });
  check(categorias, { 'categorias retornou 200': (r) => r.status === 200 });

  // DESAFIO: consulte o estoque (GET /products/{id}/stock), com tag 'estoque' e check
  const estoque = http.get(`${BASE_URL}/products/${id}/stock`, { tags: { name: 'estoque' } });
  check(estoque, { 'estoque retornou 200': (r) => r.status === 200 });

}