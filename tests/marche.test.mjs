import test from 'node:test';
import assert from 'node:assert/strict';
import { MARCHES, TOURS, nouvelleCotation, cotationValide, coter, pnl, noteMarche } from '../public/js/content/marche.js';
import { graine } from './calcul.test.mjs';

const REF = {
  // centile : on compte les combinaisons en entiers exacts (BigInt), sans passer par les probabilités
  centile: ({ n }) => { let c = new Map([[0, 1n]]); for (let k = 0; k < n; k++) { const d = new Map(); for (const [s, v] of c) for (let f = 1; f <= 6; f++) d.set(s + f, (d.get(s + f) || 0n) + v); c = d; }
    const total = 6n ** BigInt(n); let cumul = 0n; for (let s = n; s <= 6 * n; s++) { cumul += c.get(s); if (cumul * 10n >= total * 9n) return s; } },
  // E[max] = Σ P(max ≥ v)
  maxi: ({ k }) => { let s = 0; for (let v = 1; v <= 100; v++) s += 1 - ((v - 1) / 100) ** k; return s; },
  racine: ({ N }) => { let x = N; for (let i = 0; i < 60; i++) x = (x + N / x) / 2; return x; },
  obligation: ({ n, c, y }) => { let v = 100; for (let t = 0; t < n; t++) v = (v + c) / (1 + y / 100); return v; },
  compose: ({ r, n }) => { let c = 100; for (let i = 0; i < n; i++) c += c * r / 100; return c; },
  rente: ({ r, n }) => { let v = 0; for (let t = 1; t <= n; t++) v += 100 / (1 + r / 100) ** t; return v; },
  primes: ({ N }) => { const no = new Set(); let c = 0; for (let i = 2; i < N; i++) if (!no.has(i)) { c++; for (let j = i * i; j < N; j += i) no.add(j); } return c; },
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
