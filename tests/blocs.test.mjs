import test from 'node:test';
import assert from 'node:assert/strict';
import * as store from '../public/js/store.js';
import { BLOCS, blocItem } from '../public/js/content/blocs.js';

test('un bloc se débloque palier par palier, puis revient à J+1, J+3, J+7, J+16', () => {
  store.reset();
  const id = BLOCS[0].id, st = () => store.blocState(id);
  store.answer(blocItem(id, 2), true);
  assert.equal(st().step, 0, 'on ne saute pas de palier');
  for (let k = 0; k < 3; k++) store.answer(blocItem(id, k), true);
  assert.equal(st().step, 3);
  store.answer(blocItem(id, 3), true);
  assert.equal(st().due, store.addDays(store.dkey(), 1));
  store.answer(blocItem(id, 3), true);
  assert.equal(st().due, store.addDays(store.dkey(), 1), 'réécrire avant l’échéance n’avance pas');
  for (const j of [3, 7, 16]) {
    st().due = store.dkey();
    store.answer(blocItem(id, 3), true);
    assert.equal(st().due, store.addDays(store.dkey(), j));
  }
  store.answer(blocItem(id, 3), false);
  assert.equal(st().due, store.addDays(store.dkey(), 1), 'raté : on recommence le calendrier');
});

test('séance : le bloc à réécrire passe avant le bloc en cours et le neuf', () => {
  store.reset();
  assert.equal(store.nextBlocs(1)[0].step, 0);
  store.answer(blocItem('mc', 0), true);
  assert.deepEqual([store.nextBlocs(1)[0].bloc, store.nextBlocs(1)[0].step], ['mc', 1]);
  store.state().blocs.bs = { step: 3, box: 1, due: store.dkey(), seen: store.dkey() };
  assert.deepEqual(store.nextBlocs(2).map(i => i.bloc), ['bs', 'mc']);
});

test('la chaîne entière : écriture libre ouverte seulement après B1 à B5 réussis', () => {
  store.reset();
  for (let k = 0; k < 3; k++) store.answer(blocItem('ml_chaine', k), true);
  assert.equal(store.verrou('ml_chaine'), true);
  assert.ok(!store.nextBlocs(99).some(i => i.bloc === 'ml_chaine'));
  for (const id of BLOCS.find(b => b.id === 'ml_chaine').requis) {
    for (let k = 0; k < 4; k++) store.answer(blocItem(id, k), true);
    store.answer(blocItem(id, 3), false); // un raté ensuite ne referme pas la porte
  }
  assert.equal(store.verrou('ml_chaine'), false);
  assert.ok(store.nextBlocs(99).some(i => i.bloc === 'ml_chaine' && i.step === 3));
});
