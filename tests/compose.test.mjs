import test from 'node:test';
import assert from 'node:assert/strict';
import { composeSession, PLAN } from '../public/js/compose.js';
import { alternate } from '../public/js/mix.js';

const sansTriple = l => l.every((x, i) => !(x.type === 'mcq' && l[i + 1]?.type === 'mcq' && l[i + 2]?.type === 'mcq'));

test('séances de 5, 15 et 30 minutes : bonne taille, formats variés, jamais trois QCM', () => {
  for (const m of [5, 15, 30]) for (let k = 0; k < 40; k++) {
    const l = composeSession(m), taille = Object.values(PLAN[m]).reduce((a, b) => a + b, 0);
    assert.equal(l.length, taille, `${m} min`);
    assert.ok(sansTriple(l), `${m} min : ${l.map(i => i.type).join(' ')}`);
    assert.ok(new Set(l.map(i => i.type)).size >= 4, `${m} min`);
    assert.equal(new Set(l.filter(i => i.id !== 'gen').map(i => i.id)).size, l.filter(i => i.id !== 'gen').length);
    if (m >= 15) for (const t of ['mcq', 'num', 'multi', 'open', 'game']) assert.ok(l.some(i => i.type === t), `${m} min sans ${t}`);
    assert.equal(l.filter(i => i.bloc).length, PLAN[m].bloc);
    assert.ok(l.every(i => i.type !== 'code' || i.step === 3), 'pas d’écriture libre hors bloc débloqué');
    assert.ok(l.every(i => !i.bloc || i.step === 0), 'bloc jamais lu : on commence par lire');
    assert.ok(l.filter(i => i.u?.startsWith('d_')).length >= (m === 5 ? 2 : 6), 'les dérivés restent la colonne vertébrale');
  }
});

test('alternance : des calculs sont intercalés quand il ne reste que des QCM', () => {
  const l = alternate(Array.from({ length: 7 }, () => ({ type: 'mcq' })), () => ({ type: 'num' }));
  assert.ok(sansTriple(l));
  assert.equal(l.filter(i => i.type === 'mcq').length, 7);
});
