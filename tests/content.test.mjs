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
