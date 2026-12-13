export const BASE_URL = __ENV.BASE_URL || 'http://localhost:3000';

export const thresholds = {
  // os seus thresholds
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
};