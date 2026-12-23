import test from 'node:test';
import assert from 'node:assert/strict';
import { ECONO_UNITS, ECONO_MCQ, ECONO_OPEN, ECONO_GEN, ECONO_SORTIE, tPval, tCrit } from '../public/js/content/econo.js';
import { TRACKS } from '../public/js/content/lessons.js';

test('dix unités, chacune avec cours, QCM, calcul, question rédigée et sortie à lire', () => {
  assert.equal(ECONO_UNITS.length, 10);
  assert.equal(TRACKS.find(t => t.id === 'eco').units, ECONO_UNITS);
  const gens = ECONO_GEN.map(g => g());
  for (const { id, cards } of ECONO_UNITS) {
    assert.ok(cards.length >= 3, id);
    assert.ok(ECONO_MCQ[id].length >= 5, id);
    assert.ok(gens.some(g => g.u === id), `calcul ${id}`);
    assert.ok(ECONO_OPEN.some(o => o[1] === id), `rédigée ${id}`);
    const s = ECONO_SORTIE[id]();
    assert.deepEqual([s.u, s.type, s.o.length, new Set(s.o).size], [id, 'mcq', 4, 4]);
    assert.ok(s.code.includes('\n'), id);
  }
});

test('lois de Student : valeurs de table', () => {
  assert.ok(Math.abs(tPval(2.228, 10) - .05) < 2e-4);
  assert.ok(Math.abs(tCrit(20) - 2.086) < 5e-4);
});
