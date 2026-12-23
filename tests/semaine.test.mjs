process.env.TZ = 'Europe/Paris';
import test from 'node:test';
import assert from 'node:assert/strict';
import { lundi, plusJours, joursSemaine, tirerObjectifs, avancement, GROUPES } from '../public/js/content/semaine.js';

test('la semaine commence le lundi, dimanche compris dans la précédente', () => {
  assert.equal(lundi('2026-12-28'), '2026-12-28'); // lundi
  assert.equal(lundi('2027-01-03'), '2026-12-28'); // dimanche, à cheval sur deux années
  assert.equal(lundi('2027-01-04'), '2027-01-04');
});

test('les changements d’heure ne décalent aucun jour', () => {
  for (const k of ['2027-03-28', '2027-10-31']) { // dimanches de changement d'heure à Paris
    assert.equal(joursSemaine(k).length, 7);
    assert.equal(new Set(joursSemaine(k)).size, 7);
    assert.equal(joursSemaine(k)[6], k);
    assert.equal(plusJours(plusJours(k, -1), 1), k);
  }
});

test('trois objectifs, un par groupe, stables toute la semaine et variés d’une semaine à l’autre', () => {
  const vus = new Set();
  for (let w = 0; w < 20; w++) {
    const l = plusJours('2027-01-04', 7 * w), o = tirerObjectifs(l);
    assert.deepEqual(tirerObjectifs(plusJours(l, 6)), o);
    o.forEach((id, i) => assert.ok(GROUPES[i].some(g => g[0] === id)));
    vus.add(o.join());
  }
  assert.ok(vus.size >= 5);
});

test('l’avancement additionne les jours de la semaine seulement', () => {
  const days = { '2026-12-27': { q: { seance: 5 } }, '2026-12-28': { q: { seance: 1 } }, '2027-01-03': { q: { seance: 1 } }, '2027-01-04': { q: { seance: 1 } }, '2027-01-01': {} };
  assert.deepEqual(avancement(days, '2026-12-30', ['seance'])[0], { id: 'seance', label: 'Terminer 3 séances', n: 3, v: 2, done: false });
});

test('coffre de la semaine : une récompense fixe par semaine réussie, sans tirage', async () => {
  const store = await import('../public/js/store.js');
  const { COFFRES } = await import('../public/js/content/semaine.js');
  store.reset();
  assert.equal(store.weekChestReady(), false);
  const gagner = () => { store.semaine().forEach(o => store.count(o.id, o.n)); };
  gagner();
  assert.equal(store.openWeekChest().c, COFFRES[0]);
  assert.equal(store.state().cos.accent, 'emeraude');
  assert.equal(store.openWeekChest(), null, 'une seule fois par semaine');
});
