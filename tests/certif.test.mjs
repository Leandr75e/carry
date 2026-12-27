import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PARAS, QUESTIONS, THEMES, EXAMENS, seuil, noter, tirerExamen, corriger, tirerSeance, erreurs, maitrise, estimation, paraById } from '../public/js/certif.js';

test('la répartition suit le programme : 120 questions, 33 A et 87 C, 12 thèmes', () => {
  assert.equal(THEMES.length, 12);
  assert.equal(PARAS.reduce((s, p) => s + p.n, 0), 120);
  assert.equal(PARAS.filter(p => p.cat === 'A').reduce((s, p) => s + p.n, 0), 33);
  const parTheme = THEMES.map(t => PARAS.filter(p => p.t === t.t).reduce((s, p) => s + p.n, 0));
  assert.deepEqual(parTheme, [14, 6, 3, 2, 6, 25, 21, 25, 7, 3, 2, 6]);
  assert.ok(PARAS.every(p => p.fiche.length > 150 && ['A', 'C'].includes(p.cat)));
});

test('chaque paragraphe a assez de questions, à trois choix distincts', () => {
  for (const p of PARAS) assert.ok(QUESTIONS.filter(q => q.para === p.id).length >= Math.max(5, Math.ceil(p.n * 2.5)), p.id);
  for (const q of QUESTIONS) {
    assert.equal(q.o.length, 3, q.id); assert.equal(new Set(q.o).size, 3, q.id);
    assert.ok(q.q && q.e && q.o.every(Boolean), q.id);
  }
  assert.equal(new Set(QUESTIONS.map(q => q.q)).size, QUESTIONS.length);
});

test('la bonne réponse ne se devine pas à sa longueur', () => {
  const part = f => QUESTIONS.filter(q => q.o.slice(1).every(x => f(x.length, q.o[0].length))).length / QUESTIONS.length;
  assert.ok(part((x, g) => x < g) < .34);
  assert.ok(part((x, g) => x > g) < .34);
});

test('les seuils : 27 sur 33 et 70 sur 87', () => {
  assert.equal(seuil(33), 27); assert.equal(seuil(87), 70); assert.equal(seuil(11), 9); assert.equal(seuil(15), 12);
});

test('un examen blanc respecte le nombre de questions de chaque paragraphe', () => {
  const x = tirerExamen('complet');
  assert.equal(x.length, 120); assert.equal(new Set(x.map(q => q.id)).size, 120);
  for (const p of PARAS) assert.equal(x.filter(q => q.para === p.id).length, p.n, p.id);
  const c = tirerExamen('court');
  assert.equal(c.filter(q => q.cat === 'A').length, EXAMENS.court.A);
  assert.equal(c.filter(q => q.cat === 'C').length, EXAMENS.court.C);
});

test('un examen blanc préfère les questions pas encore vues', () => {
  const vu = {};
  const premier = tirerExamen('complet', vu); premier.forEach(q => noter(vu, q.id, true));
  const second = tirerExamen('complet', vu), deja = new Set(premier.map(q => q.id));
  assert.ok(second.filter(q => deja.has(q.id)).length < 10);
});

test('il faut réussir les deux catégories', () => {
  const x = tirerExamen('complet');
  const copie = (fA, fC) => { let a = 0, c = 0; return x.map(q => (q.cat === 'A' ? a++ < fA : c++ < fC) ? 1 : 0); };
  assert.equal(corriger(x, copie(6, 17)).recu, true);
  assert.equal(corriger(x, copie(7, 0)).recu, false);
  assert.equal(corriger(x, copie(0, 18)).recu, false);
  const vide = corriger(x, x.map(() => null));
  assert.equal(vide.A.ok + vide.C.ok, 0); assert.equal(vide.recu, false);
});

test('une séance sert les erreurs d’abord, puis des questions nouvelles', () => {
  const vu = {}, fautes = QUESTIONS.filter(q => q.t === 7).slice(0, 3);
  fautes.forEach(q => noter(vu, q.id, false));
  const s = tirerSeance(q => q.t === 7, vu, 10);
  assert.equal(s.length, 10); assert.equal(new Set(s.map(q => q.id)).size, 10);
  assert.ok(fautes.every(f => s.some(q => q.id === f.id)));
  assert.equal(erreurs(vu).length, 3);
  assert.equal(tirerSeance(q => q.para === '6.9', {}, 10).length, QUESTIONS.filter(q => q.para === '6.9').length);
});

test('la maîtrise et l’estimation suivent les réponses', () => {
  assert.ok(Math.abs(estimation({}).A - 11) <= 1);
  assert.ok(Math.abs(estimation({}).C - 29) <= 1);
  const vu = {}; QUESTIONS.forEach(q => noter(vu, q.id, true));
  assert.deepEqual(estimation(vu), { A: 33, C: 87 });
  assert.equal(maitrise(q => q.t === 3, vu), 1);
  noter(vu, QUESTIONS[0].id, false);
  assert.ok(maitrise(q => q.para === QUESTIONS[0].para, vu) < 1);
  assert.ok(paraById[QUESTIONS[0].para]);
});
