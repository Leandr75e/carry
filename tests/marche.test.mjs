import test from 'node:test';
import assert from 'node:assert/strict';
import { MARCHES, TOURS, nouvelleCotation, cotationValide, coter, pnl, noteMarche } from '../public/js/content/marche.js';
import { graine } from './calcul.test.mjs';

const REF = {
  entiers: ({ n }) => { let s = 0; for (let i = 1; i <= n; i++) s += i; return s; },
  carres: ({ n }) => { let s = 0; for (let i = 1; i <= n; i++) s += i * i; return s; },
  compose: ({ r, n }) => { let c = 100; for (let i = 0; i < n; i++) c += c * r / 100; return c; },
  rente: ({ r, n }) => { let v = 0; for (let t = 1; t <= n; t++) v += 100 / (1 + r / 100) ** t; return v; },
  comb: ({ n }) => { let l = [1]; for (let i = 0; i < n; i++) l = [...l, 0].map((v, k, a) => v + (a[k - 1] || 0)); return l[4]; }, // triangle de Pascal
  primes: ({ N }) => { const no = new Set(); let c = 0; for (let i = 2; i < N; i++) if (!no.has(i)) { c++; for (let j = i * i; j < N; j += i) no.add(j); } return c; },
  secondes: ({ d }) => d * 24 * 60 * 60 / 1000,
  produit: ({ a, b, c }) => Array(c).fill(a * b).reduce((s, x) => s + x, 0),
};

test('market making : la vraie valeur de chaque grandeur est recalculée', () => {
  const rng = graine(5);
  for (const m of MARCHES) for (let k = 0; k < 40; k++) {
    const x = m.gen(rng);
    assert.ok(Math.abs(REF[m.id](x.p) - x.val) <= 0.01, `${m.id} ${JSON.stringify(x.p)} : ${x.val} / ${REF[m.id](x.p)}`);
    assert.ok(x.largeur > 0 && x.q && x.e, m.id);
  }
});

test('l’intervieweur achète au-dessus du milieu, vend en dessous ; inventaire et P&L suivent', () => {
  const m = { val: 100, largeur: 10 };
  assert.equal(cotationValide(m, 90, 100), '');
  assert.match(cotationValide(m, 90, 101), /trop large/);
  assert.match(cotationValide(m, 95, 95), /au-dessus/);
  let e = coter(nouvelleCotation(), m, 80, 90); // il achète à 90 ce qui vaut 100
  assert.deepEqual([e.inv, e.cash, pnl(e, m.val)], [-1, 90, -10]);
  e = coter(e, m, 110, 120); // il vend à 110 ce qui vaut 100
  assert.deepEqual([e.inv, e.cash, pnl(e, m.val)], [0, -20, -20]);
  e = coter(e, m, 96, 106); // la valeur est dans la fourchette : le trade te rapporte
  assert.equal(pnl(e, m.val), -20 + 4);
  assert.equal(noteMarche(e, m), 1);
  assert.equal(TOURS, 4);
});
