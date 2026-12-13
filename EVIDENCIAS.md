# Evidências dos problemas encontrados

**SLO:** duração média de até 400 ms e até 1% de erros por endpoint.

**Como reproduzir** (com a API rodando em `http://localhost:3000`):

- Carga normal: `k6 run main.js`
- Carga alta: `k6 run -e RATE=30 main.js`

## Resumo

| Endpoint | Métrica | Carga normal (RATE=10) | Carga alta (RATE=30) | SLO |
|---|---|---|---|---|
| POST /orders | Taxa de erros | 90,76% | 90,83% | até 1% |
| GET /search/products | Duração média | 63 ms | 1,96 s | até 400 ms |
| GET /products | Duração média | 210 ms | 816,68 ms | até 400 ms |

![Thresholds, parte 1](evidencias/01-thresholds-a.png)

![Thresholds, parte 2](evidencias/01-thresholds-b.png)

## 1. POST /orders: taxa de erros acima do SLO

**O que observei:** com 1 usuário e 5 repetições, nenhum pedido falhou. Com vários usuários ao mesmo tempo, a maioria dos pedidos passou a retornar erro.

**Request** (`tests/compra.js`):

```javascript
const pedido = http.post(`${BASE_URL}/orders`, null, { ...auth, tags: { name: 'pedido' } });
check(pedido, { 'pedido retornou 201': (r) => r.status === 201 });
```

**Resultado na carga alta:** 90,83% de erros (109 de 120).

**Resposta da API:** status 503, `{"error":"Falha temporária ao processar a solicitação"}`

**Por que é erro da aplicação:** o status é 503 (falha no servidor) e o passo anterior, adicionar ao carrinho, teve 100% de sucesso.

![Log com o erro 503](evidencias/02-erro-503-a.png)

![Mais ocorrências do erro 503](evidencias/02-erro-503-b.png)

## 2. GET /search/products: latência acima do SLO

**O que observei:** na carga normal a busca respondeu rápido. Ao aumentar a carga, a média passou para quase 2 segundos.

**Request** (`tests/navegacao.js`):

```javascript
const busca = http.get(`${BASE_URL}/search/products?q=notebook`, { tags: { name: 'busca' } });
check(busca, { 'busca retornou 200': (r) => r.status === 200 });
```

**Resultado na carga alta:** média de 1,96 s, mediana de 2 s e p(95) de 2,01 s, sem erros.

![Tempos por endpoint](evidencias/03-tempos.png)

## 3. GET /products: latência acima do SLO

**O que observei:** a listagem já era mais lenta que os outros endpoints e ultrapassou o limite com a carga alta.

**Request** (`tests/compra.js`):

```javascript
const lista = http.get(`${BASE_URL}/products`, { tags: { name: 'lista' } });
check(lista, { 'lista retornou 200': (r) => r.status === 200 });
```

**Resultado na carga alta:** média de 816,68 ms e p(95) de 816,01 ms, sem erros.

## Visão geral no web dashboard

![Gráficos do web dashboard](evidencias/04-dashboard.png)

Os gráficos somam todos os endpoints. Por isso a taxa de erros geral fica perto de 1%, embora o POST /orders tenha 90,83% de erros. O grande volume de requisições de busca, categorias e estoque dilui o problema.

## Arquivos das execuções

- [Carga normal](evidencias/resultado-normal.txt)
- [Carga alta](evidencias/resultado-carga-alta.txt)

## Conclusão

Os três endpoints não atendem ao SLO. O de pedidos falha já na carga normal. A busca e a listagem ficam lentas quando a quantidade de requisições aumenta.