import test from 'node:test';
import assert from 'node:assert/strict';
import { MACRO_UNITS, MACRO_MCQ, MACRO_OPEN, MACRO_GEN, MACRO_SCEN } from '../public/js/content/macro.js';
import { TRACKS } from '../public/js/content/lessons.js';
import { composeSession } from '../public/js/compose.js';

test('neuf unités de macro et micro, chacune avec cours, QCM, calcul et question rédigée', () => {
  assert.equal(MACRO_UNITS.length, 9);
  assert.equal(TRACKS.find(t => t.id === 'macro').units, MACRO_UNITS);
  const gens = MACRO_GEN.map(g => g());
  for (const { id, cards } of MACRO_UNITS) {
    assert.ok(cards.length >= 3, id);
    assert.ok(MACRO_MCQ[id].length >= 5, id);
    assert.ok(gens.some(g => g.u === id), `calcul ${id}`);
    assert.ok(MACRO_OPEN.some(o => o[1] === id), `rédigée ${id}`);
  }
});

test('publication : les trois réactions sortent, jamais la réponse « mixte »', () => {
  const vus = new Set(Array.from({ length: 300 }, () => MACRO_SCEN.m_news().v));
  assert.deepEqual([...vus].sort(), ['bas', 'haut', 'nul']);
});

test('la séance de 30 minutes contient un calcul de macro ou de micro', () => {
  for (let k = 0; k < 40; k++) {
    const l = composeSession(30);
    assert.ok(l.some(i => i.type === 'num' && i.u?.startsWith('m_')));
  }
});
