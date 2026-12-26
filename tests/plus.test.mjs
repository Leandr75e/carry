import test from 'node:test';
import assert from 'node:assert/strict';
import { PLUS_GEN } from '../public/js/content/plus_gen.js';

// réponses recalculées autrement : par énumération quand c'est possible
const count = (n, ok) => Array.from({ length: n }, (_, i) => i + 1).filter(ok).length;
const dice = (m, n) => n === 0 ? [[]] : dice(m, n - 1).flatMap(l => Array.from({ length: m }, (_, i) => [...l, i + 1]));
const pct = (space, ok) => 100 * space.filter(ok).length / space.length;
const pairs = n => { let s = 0; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) s++; return s; };
const paths = (m, n) => m === 0 || n === 0 ? 1 : paths(m - 1, n) + paths(m, n - 1);
const choose = (n, k) => k === 0 ? 1 : k > n ? 0 : choose(n - 1, k - 1) + choose(n - 1, k);
const stairs = n => n < 2 ? 1 : stairs(n - 1) + stairs(n - 2);
const F = {
  poignees: p => pairs(p.n), diagonales: p => pairs(p.n) - p.n, somme: p => count(p.n, () => true) * (p.n + 1) / 2,
  debits: p => 1 / (1 / p.x + 1 / p.y), vitesse: p => 2 / (1 / p.x + 1 / p.y), rattrapage: p => (100 / (100 - p.x) - 1) * 100,
  remises: p => p.x + p.y - p.x * p.y / 100,
  angle: p => { const x = (p.h * 60 + p.m) / 2 % 360, y = p.m * 6, d = Math.abs(x - y); return Math.min(d, 360 - d); },
  matchs: p => p.n - 1, chemins: p => paths(p.m, p.n), choix: p => choose(p.n, p.k),
  zeros: p => { let x = 1n; for (let i = 1n; i <= BigInt(p.n); i++) x *= i; return String(x).length - String(x).replace(/0+$/, '').length; },
  chiffre: p => Number(BigInt(p.b) ** BigInt(p.n) % 10n), multiples: p => count(p.n, k => k % p.x === 0 || k % p.y === 0), fibo: p => stairs(p.n),
  sommedes: p => pct(dice(6, 2), d => d[0] + d[1] === p.s), aumoins: p => pct(dice(p.m, p.n), d => d.includes(p.m)),
  urne: p => { const u = [...Array(p.r).fill(1), ...Array(p.b).fill(0)]; const s = u.flatMap((x, i) => u.filter((_, j) => j !== i).map(y => x + y)); return pct(s, v => v === 2); },
  binom: p => pct(dice(2, p.n), d => d.filter(x => x === 1).length === p.k),
  esperance: p => p.g * p.p + -p.l * (1 - p.p), ecarttype: p => Math.sqrt(p.p * p.g ** 2 - (p.p * p.g) ** 2),
  bayes: p => { const vrai = p.prev / 100 * p.se / 100, faux = (1 - p.prev / 100) * p.fp / 100; return 100 * vrai / (vrai + faux); },
  maxdes: p => pct(dice(p.n, 3), d => Math.max(...d) <= p.k),
  simple: p => p.c + p.c * p.r / 100 * p.n, effectif: p => { let v = 1; for (let i = 0; i < p.m; i++) v *= 1 + p.r / 100 / p.m; return (v - 1) * 100; },
  zc: p => { let v = 100; for (let i = 0; i < p.n; i++) v /= 1 + p.y / 100; return v; }, perp: p => { let v = 0; for (let t = 1; t < 3000; t++) v += p.c / (1 + p.r / 100) ** t; return v; },
  dv01: p => p.N * 1e6 * p.D / 1e4, convex: p => { const y = p.dy / 1e4; return (-p.D * y + p.Cx / 2 * y * y) * 100; },
  per: p => p.per * p.bpa, ve: p => p.eb * p.m - p.dette, wacc: p => (p.E * p.ke + (100 - p.E) * p.kd * (100 - p.t) / 100) / 100,
  mid: p => (p.ask - p.bid) / ((p.ask + p.bid) / 2) * 1e4, levier: p => p.L * p.x, var10: p => Math.sqrt(p.v ** 2 * p.n),
  sharpe: p => p.rm / p.s * Math.sqrt(252), beta: p => p.rho * p.sa * p.sm / p.sm ** 2, spreadcds: p => p.pd * (1 - p.R / 100) * 100,
  tranche: p => { let perdu = 0; for (let x = p.att; x < p.det; x++) if (x < p.perte) perdu++; return 100 * perdu / (p.det - p.att); },
  fx: p => p.n * 1000 / p.s,
  straddle: p => Math.max(p.S - p.K, 0) + Math.max(p.K - p.S, 0) - p.c - p.pp,
  bull: p => Math.max(p.S - p.K1, 0) - Math.max(p.S - p.K1 - p.w, 0) - p.cout,
  parite: p => p.c + p.K / (1 + p.r / 100) - p.S, delta: p => p.n * p.d * p.dS, gamma: p => p.n * p.G * p.dS ** 2 / 2, volj: p => Math.sqrt(p.s ** 2 / 252),
};

test('chaque famille de calculs : la réponse se recalcule autrement', () => {
  const vues = new Set();
  for (const g of PLUS_GEN) for (let k = 0; k < 60; k++) {
    const it = g(); vues.add(it.k);
    assert.ok(F[it.k], it.k);
    assert.ok(Number.isFinite(it.a) && it.d >= 1 && it.d <= 6 && it.e, it.k);
    assert.ok(Math.abs(F[it.k](it.p) - it.a) <= 1e-6 * Math.max(1, Math.abs(it.a)), `${it.k} ${JSON.stringify(it.p)} : ${it.a} contre ${F[it.k](it.p)}`);
    assert.ok(!/NaN|undefined|Infinity/.test(it.q + it.e), it.k);
  }
  assert.equal(vues.size, PLUS_GEN.length);
});
