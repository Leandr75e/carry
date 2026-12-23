import test from 'node:test';
import assert from 'node:assert/strict';
import { PROBAS } from '../public/js/content/probas.js';
import { graine } from './calcul.test.mjs';

const faces = n => Array.from({ length: n }, (_, i) => i + 1);
const moy = l => l.reduce((s, x) => s + x, 0) / l.length;
// toutes les suites de longueur k sur les valeurs données
const suites = (vals, k) => k === 0 ? [[]] : suites(vals, k - 1).flatMap(s => vals.map(v => [...s, v]));
// recalcul par énumération, itération ou simulation, sans la formule de l'application
const REF = {
  maxdes: ({ n }) => moy(suites(faces(n), 2).map(([a, b]) => Math.max(a, b))),
  piles: ({ k }) => { let e = Array(k + 1).fill(0); for (let it = 0; it < 4000; it++) e = e.map((_, j) => j === k ? 0 : 1 + e[j + 1] / 2 + e[0] / 2); return e[0]; },
  bayes: ({ p, g, n }) => { // population de 10 millions de gérants
    const doues = 1e7 * p / 100; let a = doues, b = 1e7 - doues; for (let i = 0; i < n; i++) { a = a * g / 100; b = b / 2; } return a / (a + b) * 100; },
  relance: ({ n }) => Math.max(...faces(n + 1).map(seuil => moy(suites(faces(n), 2).map(([x, y]) => x >= seuil ? x : y)))),
  urne: ({ r, b }) => { const u = [...Array(r).fill('r'), ...Array(b).fill('n')]; let ok = 0, tot = 0; u.forEach((x, i) => u.forEach((y, j) => { if (i !== j) { tot++; ok += x === y; } })); return ok / tot * 100; },
  six: ({ k }) => { const l = suites(faces(6), k); return l.filter(s => s.includes(6)).length / l.length * 100; },
  fourmis: ({ n }) => { const l = suites([1, -1], n); return l.filter(s => s.every((d, i) => { // aucune paire voisine face à face
    const j = (i + 1) % n; return !(d === 1 && s[j] === -1) && !(d === -1 && s[j] === 1); })).length / l.length * 100; },
  ruine: ({ N, c }) => { let p = Array.from({ length: N + 1 }, (_, i) => i === N ? 1 : 0); for (let it = 0; it < 20000; it++) for (let i = 1; i < N; i++) p[i] = (p[i - 1] + p[i + 1]) / 2; return p[c] * 100; },
  collec: ({ n }) => { let e = 0; const E = Array(n + 1).fill(0); for (let vu = n - 1; vu >= 0; vu--) E[vu] = (1 + (n - vu) / n * E[vu + 1]) / (1 - vu / n); e = E[0]; return e; },
  horloge: ({ h, m }) => { const H = (h + m / 60) * 360 / 12, M = m * 360 / 60, d = ((H - M) % 360 + 360) % 360; return Math.min(d, 360 - d); },
  portes: ({ n }) => { let ok = 0; for (let prix = 0; prix < n; prix++) for (let choix = 0; choix < n; choix++) { // en changeant, on gagne dès que le premier choix était faux
    ok += choix !== prix; } return ok / (n * n) * 100; },
  peters: ({ k }) => faces(k).reduce((s, n) => s + 0.5 ** n * 2 ** n, 0),
};

test('probabilités : chaque réponse est recalculée autrement', () => {
  const rng = graine(11);
  for (const c of PROBAS) for (let t = 0; t < 12; t++) {
    const x = c.gen(rng);
    assert.ok(Math.abs(REF[c.id](x.p) - x.a) <= Math.max(x.tol, 1e-6), `${c.id} ${JSON.stringify(x.p)} : attendu ${x.a}, recalculé ${REF[c.id](x.p)}`);
    assert.ok(x.e.length > 60 && !/undefined|NaN/.test(x.q + x.e), c.id);
  }
});
