import { Trend, Counter } from 'k6/metrics';

export const tempoCheckout = new Trend('tempo_checkout', true);
export const pedidosCriados = new Counter('pedidos_criados');