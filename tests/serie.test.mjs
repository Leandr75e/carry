process.env.TZ = 'Europe/Paris';
import test, { mock } from 'node:test';
import assert from 'node:assert/strict';
import * as store from '../public/js/store.js';

const au = jour => mock.timers.setTime(new Date(jour + 'T12:00').getTime());
const valider = jour => { au(jour); return store.gain(store.state().dailyGoal); };

test('gel de série : gagné au 7e jour, plafonné à 2, consommé pour un jour manqué, à travers le changement d’heure', () => {
  mock.timers.enable({ apis: ['Date'] });
  au('2027-03-22'); store.reset();
  assert.equal(store.state().puts, 1);
  let ev;
  for (let j = 22; j <= 28; j++) ev = valider(`2027-03-${j}`); // le 28 : passage à l'heure d'été
  assert.equal(store.state().streak, 7);
  assert.equal(store.state().puts, 2);
  assert.ok(ev.some(e => e.type === 'gel' && e.puts === 2));

  au('2027-03-30'); // le 29 est manqué
  assert.equal(store.joursGeles(), 1);
  assert.equal(store.liveStreak(), 7);
  ev = valider('2027-03-30');
  assert.equal(ev.find(e => e.type === 'day').used, 1);
  assert.deepEqual([store.state().streak, store.state().puts, store.joursGeles()], [8, 1, 0]);

  au('2027-04-03'); // trois jours manqués, un seul gel : la série repart
  assert.equal(store.joursGeles(), 0);
  valider('2027-04-03');
  assert.deepEqual([store.state().streak, store.state().puts], [1, 1]);
  mock.timers.reset();
});

test('une sauvegarde d’avant le lot 6 se charge sans rien perdre', () => {
  const ancienne = { v: 1, name: 'Test', xp: 1234, streak: 5, best: 9, puts: 2, rating: { fin: 1300, py: 1200, quant: 1100, logic: 1000 }, days: { '2027-01-04': { o: 1100, h: 1100, l: 1100, c: 1100, xp: 80, n: 5, ok: 4, q: {} } }, code: { c1: true }, badges: ['first'] };
  store.importData(Buffer.from(JSON.stringify(ancienne)).toString('base64'));
  const s = store.state();
  assert.deepEqual([s.name, s.xp, s.streak, s.puts, s.rating.fin, s.code.c1, s.badges[0]], ['Test', 1234, 5, 2, 1300, true, 'first']);
  assert.deepEqual([s.itv, s.blocs, s.cos.got], [[], {}, []]);
  assert.equal(store.semaine().length, 3);
});

test('point travaillé seul : le point faible bouge, sans entretien compté ni faux zéros', async () => {
  const { pointFaible } = await import('../public/js/content/semaine.js');
  mock.timers.enable({ apis: ['Date'] });
  au('2027-02-02'); store.reset();
  const s = store.state(), faible = () => pointFaible(s.days, s.itv, s.rating, store.dkey(), s.cibles);
  store.noterEntretien({ calcul: .8, proba: .6, marche: 0, pitch: .7 });
  assert.equal(faible().id, 'marche');
  store.noterEntretien({ calcul: 0, proba: 0, marche: .9, pitch: 0 }, 'marche');
  assert.deepEqual([s.itv.length, faible().id, faible().taux], [1, 'proba', .6]);
  store.noterEntretien({ calcul: .9, proba: .9, marche: .2, pitch: .9 });
  assert.deepEqual([s.itv.length, faible().id, s.cibles], [2, 'marche', {}]);
  mock.timers.reset();
});
