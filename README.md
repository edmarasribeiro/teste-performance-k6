# Teste de performance com K6 - API de eCommerce

## Objetivo
Os testes realizados no projeto têm como objetivo validar o fluxo de navegação dos usuários em uma API de eCommerce. Foram realizados testes de carga, estresse e performance. A meta é que cada endpoint responda em até 400ms em média, com no máximo 1% de erro.


## Como executar
1. Subir a API: clonar https://github.com/tiagotaq/ecommerce_performance_lab_api, `npm install`, `npm start`
2. Nesta pasta: `k6 run main.js`
3. Carga alta: `RATE=30 k6 run main.js`

## Estrutura de pastas
```
teste-performance-k6/
├── main.js                  # Cenários de carga (options) e setup
├── config/
│   └── config.js            # URL da API e thresholds (SLO)
├── tests/
│   ├── compra.js            # Jornada de compra (modelo fechado)
│   └── navegacao.js         # Navegação no catálogo (modelo aberto)
├── utils/
│   ├── dados.js             # Leitura da massa de dados (SharedArray)
│   └── metricas.js          # Métricas customizadas
├── data/
│   └── compras.json         # Massa de dados (produto e quantidade)
├── relatorio-final.html     # Relatório do web dashboard
└── README.md
```

## Conceitos aplicados
| Conceito | Arquivo | Como apliquei |
|---|---|---|
| Stages (ramp-up e ramp-down) | main.js | Sobe até 10 usuários em 30s, mantém por 1 minuto e desce a 0 em 30s|
| Think time (sleep) | tests/compra.js | Pausa de 1s entre os passos, simulando o tempo do cliente|
| Checks | tests/compra.js e tests/navegacao.js	| Verifico o status de cada resposta |
| Thresholds | config/config.js, usado no main.js | Feito por endpoint - média abaixo de 400ms e menos de 1% de erro|
| Dados dinâmicos | tests/compra.js | E-mail único no cadastro, com __VU, __ITER e Date.now()|
| Reaproveitamento de dados | tests/compra.js | O token do login é usado no perfil, carrinho e pedido |
| Variáveis de ambiente | config/config.js e main.js | BASE_URL define o endereço da API e RATE, a carga do modelo aberto |
| SharedArray (Data Driven) | utils/dados.js e data/compras.json | Produtos e quantidades lidos do arquivo e sorteados nos testes |
| Função setup | main.js | Consulta /status e cancela o teste se a API estiver fora |
| Métricas customizadas | utils/metricas.js, usadas em tests/compra.js | tempo_checkout mede a duração do pedido e pedidos_criados conta os pedidos com sucesso |
| Modelo fechado | main.js | Cenário compra com ramping-vus: controlo a quantidade de usuários |
| Modelo aberto | main.js | Cenário navegacao com constant-arrival-rate: controlo as iterações por segundo (padrão 10) |
| Modularização | Projeto por completo | Separado em config, utils, tests, data e main.js |

## Problemas encontrados
| Endpoint | Problema | Medido | SLO | Quando aparece |
|---|---|---|---|---|
## Problemas encontrados
Execução: `k6 run -e RATE=30 main.js`

| Endpoint | Problema | Medido | SLO | Quando aparece |
|---|---|---|---|---|
| POST /orders | Erros 503 ("Falha temporária ao processar a solicitação") | 90,83% de erros (109 de 120) | até 1% | Carga normal e alta |
| GET /search/products | Latência alta | média de 1,96s | até 400ms | Carga alta (RATE=30) |
| GET /products | Latência alta | média de 816,68ms | até 400ms | Carga alta (RATE=30) |
