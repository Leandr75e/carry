import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ITEMS, orderOk } from '../public/js/pool.js';
import * as store from '../public/js/store.js';
import { prem, pnl, leg, STRATS } from '../public/js/options.js';

const mcq = ITEMS.filter(i => i.type === 'mcq');

test('identifiants uniques et choix sans doublon', () => {
  assert.equal(new Set(ITEMS.map(i => i.id)).size, ITEMS.length);
  for (const i of mcq) assert.equal(new Set(i.o.map(o => o.trim())).size, i.o.length, i.id);
});

test('la longueur ne trahit pas la bonne réponse', () => {
  const part = cmp => mcq.filter(i => i.o.slice(1).every(x => cmp(x.length, i.o[0].length))).length / mcq.length;
  assert.ok(part((x, good) => x < good) <= 0.3, 'bonne réponse trop souvent la plus longue');
  assert.ok(part((x, good) => x > good) <= 0.3, 'bonne réponse trop souvent la plus courte');
});

test('remise en ordre : la solution est acceptée, les dépendances sont respectées', () => {
  for (const i of ITEMS.filter(x => x.type === 'order')) {
    const ref = i.lines.map((_, k) => k);
    assert.ok(orderOk(i, ref), i.id);
    assert.ok(!orderOk(i, [...ref].reverse()), i.id);
    i.deps?.forEach((d, k) => d.forEach(x => assert.ok(x < k, `${i.id} : dépendance ${x} de la ligne ${k}`)));
  }
});

test('un put acheté après coup ne ressuscite pas la série', () => {
  const s = store.state(), ago = n => store.addDays(store.dkey(), -n);
  Object.assign(s, { lastValid: ago(2), streak: 5, puts: 0, bps: 200 });
  store.buyPut();
  assert.equal(store.liveStreak(), 0);
  Object.assign(s, { lastValid: ago(2), streak: 5, puts: 1, bps: 200 });
  store.buyPut();
  assert.equal(store.liveStreak(), 5);
});

test('rejouer le même jour ne fait bouger ni la cote ni les compteurs', () => {
  const s = store.state(), q = ITEMS.find(i => i.id === 'brain:0'), code = ITEMS.find(i => i.type === 'code');
  Object.assign(s, { days: {}, code: {}, srs: {}, n: 0 });
  assert.equal(store.answer(q, true), true);
  const apres = s.rating.logic;
  assert.equal(store.answer(q, true), false);
  assert.equal(s.rating.logic, apres);
  assert.equal(s.n, 1);
  assert.equal(store.today().q.brain, 1);
  s.code[code.id] = true; // réussi un autre jour
  const py = s.rating.py;
  assert.equal(store.answer(code, true), false);
  assert.equal(s.rating.py, py);
  const gen = { id: 'gen', dom: 'fin', d: 2, type: 'num' };
  assert.equal(store.answer(gen, true), true);
  assert.equal(store.answer(gen, true), true);
});

test('une carte ne monte de boîte qu\'à son échéance', () => {
  const s = store.state(), q = ITEMS.find(i => i.id === 'brain:0');
  Object.assign(s, { days: {}, srs: {} });
  store.answer(q, false);
  for (let k = 0; k < 4; k++) store.answer(q, true);
  assert.equal(s.srs[q.id].box, 0);
  s.srs[q.id].due = store.dkey();
  store.answer(q, true);
  assert.equal(s.srs[q.id].box, 1);
  store.answer(q, false);
  assert.equal(s.srs[q.id].box, 0);
});

test('aucun choix ne se détache par sa longueur', () => {
  // en dessous de 20 signes (nombres, mots courts) la longueur n'est pas un indice
  const isoles = mcq.filter(i => i.kind !== 'out').filter(i => {
    const [a, b] = i.o.map(o => o.length).sort((x, y) => y - x);
    return a >= 20 && a >= 1.5 * b;
  });
  assert.deepEqual(isoles.map(i => i.id), []);
});

test('labo de payoffs : primes sans arbitrage', () => {
  const Ks = Array.from({ length: 17 }, (_, i) => 60 + 5 * i);
  for (const t of ['call', 'put']) for (const K of Ks) for (let w = 5; K - w >= 60 && K + w <= 140; w += 5)
    assert.ok(prem(t, K - w) - 2 * prem(t, K) + prem(t, K + w) > 0, `butterfly ${t} ${K - w}/${K}/${K + w}`);
  for (const K of Ks) assert.ok(Math.abs(prem('call', K) - prem('put', K) - (100 - K)) < 1e-9, `parité ${K}`);
  assert.equal(prem('call', 100), 7.97);
  assert.equal(Object.keys(STRATS).length, 10);
  assert.ok(Math.abs(pnl([leg('call', 1, 100)])(120) - 12.03) < 1e-9);
});

test('mini-jeux : XP pleine 3 fois par jour et par jeu', () => {
  store.reset();
  assert.equal(store.gameXp('mm', 0), 0);
  assert.deepEqual([1, 2, 3, 4].map(() => store.gameXp('mm', 40)), [40, 40, 40, 0]);
  assert.equal(store.gameXp('trade', 40), 40);
});

test('test de niveau refait : la bougie du jour garde son ouverture', () => {
  store.reset();
  const s = store.state(), note = v => Object.keys(s.rating).forEach(k => s.rating[k] = v);
  note(900); store.placementCandle(null);
  assert.deepEqual([store.today().o, store.today().h, store.today().l, store.today().c], [1100, 1100, 900, 900]);
  Object.assign(store.today(), { o: 1490, h: 1510, l: 1485, c: 1500 });
  const before = { ...store.today() };
  Object.assign(store.today(), { h: 1600, l: 800 }); // mouvements pendant le test
  note(1200); store.placementCandle(before);
  assert.deepEqual([store.today().o, store.today().h, store.today().l, store.today().c], [1490, 1510, 1200, 1200]);
});

test('brainteaser du jour : aucun ne revient avant un tour complet', () => {
  const n = ITEMS.filter(i => i.dom === 'logic').length;
  const ids = Array.from({ length: 90 }, (_, k) => store.dailyBrain(store.addDays('2026-12-23', k)).id);
  assert.ok(n >= 38);
  ids.forEach((id, k) => assert.ok(!ids.slice(Math.max(0, k - n + 1), k).includes(id), `${id} revient au jour ${k}`));
});

test('chaque unité Python a au moins 8 questions', () => {
  const n = {};
  for (const i of ITEMS.filter(x => x.dom === 'py' && x.type !== 'code')) n[i.u] = (n[i.u] || 0) + 1;
  for (const [u, k] of Object.entries(n)) assert.ok(k >= 8, `${u} : ${k}`);
  for (const u of ['comprehensions', 'dicts', 'objets', 'pandas']) assert.ok(n[u] >= 9, `${u} : ${n[u]}`);
});
