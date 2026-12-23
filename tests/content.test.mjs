import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ITEMS, orderOk } from '../public/js/pool.js';
import * as store from '../public/js/store.js';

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
