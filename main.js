import http from 'k6/http';
import { fail } from 'k6';
import { BASE_URL, thresholds } from './config/config.js';
import compra from './tests/compra.js';
export { navegacao } from './tests/navegacao.js';
export default compra;

export const options = {
    scenarios: {
    // Modelo FECHADO: você controla a quantidade de usuários
    compra: {
      executor: 'ramping-vus',
      stages: [
        { duration: '30s', target: 10 }, // ramp-up
        { duration: '1m', target: 10 },  // carga estável
        { duration: '30s', target: 0 },  // ramp-down
      ],
    },
    // Modelo ABERTO: você controla o throughput
    navegacao: {
      executor: 'constant-arrival-rate',
      rate: Number(__ENV.RATE || 10), // 10 iterações por segundo
      timeUnit: '1s',
      duration: '2m',
      preAllocatedVUs: 20,
      maxVUs: 100,
      exec: 'navegacao',
    },
  },
  thresholds: {
    'http_req_duration{name:login}': ['avg<400'],
    'http_req_failed{name:login}': ['rate<0.01'],
    'http_req_duration{name:cadastro}': ['avg<400'],
    'http_req_failed{name:cadastro}': ['rate<0.01'],  
    'http_req_duration{name:perfil}': ['avg<400'],
    'http_req_failed{name:perfil}': ['rate<0.01'],
    'http_req_duration{name:lista}': ['avg<400'],
    'http_req_failed{name:lista}': ['rate<0.01'],
    'http_req_duration{name:produto}': ['avg<400'],   
    'http_req_failed{name:produto}': ['rate<0.01'],
    'http_req_duration{name:carrinho}': ['avg<400'],   
    'http_req_failed{name:carrinho}': ['rate<0.01'],
    'http_req_duration{name:pedido}': ['avg<400'],   
    'http_req_failed{name:pedido}': ['rate<0.01'],
    'http_req_duration{name:busca}': ['avg<400'],
    'http_req_failed{name:busca}': ['rate<0.01'],
    'http_req_duration{name:categorias}': ['avg<400'],
    'http_req_failed{name:categorias}': ['rate<0.01'],  
    'http_req_duration{name:estoque}': ['avg<400'],
    'http_req_failed{name:estoque}': ['rate<0.01']

  },
};