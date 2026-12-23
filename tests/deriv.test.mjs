import test from 'node:test';
import assert from 'node:assert/strict';
import { marginPath, hedge } from '../public/js/content/deriv.js';

test('appel de marge : le compte remonte à la marge initiale', () => {
  const j = marginPath({ s: 1, n: 4, Q: 1000, F0: 80, IM: 6000, MM: 4500, closes: [79.2, 78.4, 79.0] });
  assert.deepEqual(j.map(d => d.avant), [20800, 17600, 26400]);
  assert.deepEqual(j.map(d => d.appel), [0, 6400, 0]);
  assert.deepEqual(j.map(d => d.apres), [20800, 24000, 26400]);
});

test('ratio de couverture optimal, contrats et variance éliminée', () => {
  const r = hedge(.8, .65, .81, 2_000_000, 42_000);
  assert.equal(r.h.toFixed(3), '0.642');
  assert.equal(r.n.toFixed(1), '30.6');
  assert.equal(Math.round(r.n), 31);
  assert.equal(Math.round(r.variance * 100), 64);
});
