import test from 'node:test';
import assert from 'node:assert/strict';
import { CALCULS, tirerCalculs } from '../public/js/content/calcul.js';

export const graine = s => () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648;
const N = x => { const t = 1 / (1 + 0.2316419 * Math.abs(x)), p = 1 - Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI) * t * (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429)))); return x >= 0 ? p : 1 - p; };
// recalcul indépendant de chaque réponse
const REF = {
  pct: ({ x, n }) => n / 100 * x,
  var: ({ a, b }) => (b / a - 1) * 100,
  compose: ({ x, y }) => (100 * (1 + x / 100) - 100 * (1 + x / 100) * y / 100) - 100,
  mult: ({ x, y }) => Array.from({ length: y }).reduce(s => s + x, 0),
  atm: ({ S, s, T }) => S * (2 * N(s / 100 * Math.sqrt(T) / 2) - 1), // Black-Scholes à taux nul, call à la monnaie
  vol: ({ d }) => Math.sqrt(252 * d * d),
  double: ({ r }) => { let c = 1, n = 0; while (c * (1 + r / 100) < 2) { c *= 1 + r / 100; n++; } return n + Math.log(2 / c) / Math.log(1 + r / 100); },
  duration: ({ D, pb }) => -D * pb * 0.01,
  retour: ({ x }) => (100 / (100 - x) - 1) * 100,
};

test('calcul mental : chaque réponse attendue est recalculée et dans la tolérance', () => {
  const rng = graine(7);
  for (const c of CALCULS) for (let k = 0; k < 300; k++) {
    const x = c.gen(rng);
    assert.ok(Number.isFinite(x.a), c.id);
    assert.ok(Math.abs(REF[c.id](x.p) - x.a) <= x.tol + 1e-6, `${c.id} ${x.q} attendu ${x.a}, recalculé ${REF[c.id](x.p)}`);
    assert.ok(x.marge && x.q && x.e && !/undefined|NaN/.test(x.q + x.e), c.id);
  }
});

test('un tirage donne des familles différentes', () => {
  const l = tirerCalculs(8, graine(3));
  assert.equal(new Set(l.map(c => c.id)).size, 8);
});
