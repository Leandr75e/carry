import test from 'node:test';
import assert from 'node:assert/strict';
import { composeDaily } from '../public/js/compose.js';
import * as store from '../public/js/store.js';

test('séance du jour : tous les thèmes, tous les formats, jamais trois QCM', () => {
  for (let k = 0; k < 60; k++) {
    store.reset();
    const l = composeDaily();
    assert.ok(l.length >= 18 && l.length <= 21, `${l.length} exercices`);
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

test('une séance interrompue garde ses compteurs, et une séance annulée ne valide rien', () => {
  store.reset();
  const acquis = { xp: 30, ok: 2, done: 3, tentes: 3, r0: {}, c0: 1000 };
  const avant = store.state().seances;
  store.garderSeance([{ id: 'a' }], 4, acquis);
  assert.deepEqual(store.seanceEnCours().acquis, acquis);
  store.annulerSeance();
  assert.equal(store.seanceEnCours(), null);
  assert.equal(store.seanceFaite(), false);
  assert.equal(store.state().seances, avant);
});
