import { SharedArray } from 'k6/data';

export const compras = new SharedArray('compras', function () {
  return JSON.parse(open('../data/compras.json'));
});