import test from 'node:test';
import assert from 'node:assert/strict';
import { deTete, PAPIER } from '../public/js/effort.js';
import { GENERATORS } from '../public/js/content/gen.js';
import { MULTI_GEN } from '../public/js/content/multi.js';
import { PROBAS } from '../public/js/content/probas.js';
import { CALCULS } from '../public/js/content/calcul.js';
import { ITEMS, byId } from '../public/js/pool.js';

test('tout calcul annonce s’il se fait de tête', () => {
  const fabriques = [...GENERATORS, ...MULTI_GEN, ...[...PROBAS, ...CALCULS].map(c => () => c.gen(Math.random))];
  for (const fab of fabriques) for (let n = 0; n < 200; n++) {
    const it = fab();
    assert.equal(typeof deTete(it), 'boolean', it.k || it.q);
  }
  for (const it of ITEMS.filter(i => i.type === 'num')) assert.equal(typeof deTete(it), 'boolean', it.id);
  for (const id of PAPIER) assert.ok(ITEMS.find(i => i.id === id && i.type === 'num'), id);
});

test('exponentielles, puissances et Black-Scholes demandent la calculatrice', () => {
  for (const fab of GENERATORS) {
    const it = fab();
    if (/continu\b|continus|N\(d1\)|intérêts composés/.test(it.q) && !/box|ratio/i.test(it.k || '') && !['fwd_rate', 'simple'].includes(it.k)) assert.equal(deTete(it), false, it.q);
  }
});
