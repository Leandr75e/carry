import test from 'node:test';
import assert from 'node:assert/strict';
import { composeDaily } from '../public/js/compose.js';
import * as store from '../public/js/store.js';

test('séance du jour : tous les thèmes, tous les formats, jamais trois QCM', () => {
  for (let k = 0; k < 60; k++) {
    store.reset();
    const l = composeDaily();
    assert.ok(l.length >= 17 && l.length <= 20, `${l.length} exercices`);
    for (const d of ['fin', 'py', 'quant', 'logic']) assert.ok(l.some(i => i.dom === d), d);
    for (const p of ['d_', 'e_', 'm_']) assert.ok(l.some(i => i.u?.startsWith(p)) || l.some(i => i.type === 'mcq' && i.sortie), p);
    for (const t of ['mcq', 'num', 'multi', 'open', 'game']) assert.ok(l.some(i => i.type === t), t);
    assert.ok(l.some(i => i.type === 'bug' || i.type === 'order'));
    assert.ok(l.some(i => i.bloc), 'un bloc Python');
    assert.ok(l.every((x, i) => !(x.type === 'mcq' && l[i + 1]?.type === 'mcq' && l[i + 2]?.type === 'mcq')));
    const ids = l.filter(i => i.id !== 'gen').map(i => i.id);
    assert.equal(new Set(ids).size, ids.length);
    JSON.parse(JSON.stringify(l));
  }
});

test('finir la séance du jour valide la journée une seule fois', () => {
  store.reset();
  store.garderSeance([{ type: 'num' }], 3);
  assert.equal(store.seanceEnCours().total, 3);
  assert.equal(store.finirSeance()[0].type, 'day');
  assert.equal(store.seanceEnCours(), null);
  assert.deepEqual(store.finirSeance(), []);
  assert.equal(store.state().seances, 1);
  assert.equal(store.liveStreak(), 1);
});
