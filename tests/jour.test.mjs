import test from 'node:test';
import assert from 'node:assert/strict';
import { composeDaily, TAILLE } from '../public/js/compose.js';
import { sansCalculette } from '../public/js/effort.js';
import * as store from '../public/js/store.js';

test('séance du jour : courte, les quatre domaines, jamais deux exercices longs', () => {
  for (let tour = 0; tour < 56; tour++) {
    store.reset();
    const l = composeDaily(Math.random, tour);
    assert.equal(l.length, TAILLE);
    assert.equal(l[0].label, 'Calcul mental');
    for (const d of ['fin', 'py', 'logic']) assert.ok(l.some(i => i.dom === d), `${d}, tour ${tour}`);
    assert.ok(l.some(i => i.u?.startsWith('d_')), `dérivés, tour ${tour}`);
    assert.ok(l.filter(i => ['game', 'multi', 'open', 'fill', 'code'].includes(i.type)).length <= 1);
    assert.ok(!l.some(i => i.type === 'code'), 'pas de bloc à écrire');
    assert.ok(l.every(sansCalculette), `calculatrice demandée, tour ${tour}`);
    assert.ok(!l.some(i => i.game === 'arbitrage'));
    const ids = l.filter(i => i.id !== 'gen').map(i => i.id);
    assert.equal(new Set(ids).size, ids.length);
    JSON.parse(JSON.stringify(l));
  }
});

test('en enchaînant les séances, tous les formats et tous les thèmes passent', () => {
  store.reset();
  const tout = Array.from({ length: 8 }, (_, tour) => composeDaily(Math.random, tour)).flat();
  for (const t of ['mcq', 'num', 'multi', 'open', 'game']) assert.ok(tout.some(i => i.type === t), t);
  assert.ok(tout.some(i => i.bloc), 'un bloc Python');
  assert.ok(tout.some(i => i.type === 'bug' || i.type === 'order'));
  for (const p of ['d_', 'e_', 'm_']) assert.ok(tout.some(i => i.u?.startsWith(p) || i.sortie), p);
});

test('une ancienne séance longue n’est pas reprise, et le tour avance', () => {
  store.reset();
  store.garderSeance([{ id: 'a' }], 19);
  assert.equal(store.seanceEnCours(), null);
  assert.equal(store.prochainTour(), 0);
  assert.equal(store.prochainTour(), 1);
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

test('une erreur à revoir entre dans la séance sans chasser les dérivés', () => {
  for (let tour = 0; tour < 28; tour++) {
    store.reset();
    const x = store.pickItems(i => i.type === 'mcq' && i.dom === 'fin' && !i.u?.startsWith('d_'), 1)[0];
    store.state().srs[x.id] = { due: '2000-01-01', step: 0 };
    const l = composeDaily(Math.random, tour);
    assert.equal(l.length, TAILLE);
    assert.ok(l.some(i => i.id === x.id), 'l’erreur est là');
    assert.ok(l.some(i => i.u?.startsWith('d_')), 'les dérivés aussi');
  }
});
