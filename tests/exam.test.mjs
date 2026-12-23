import test from 'node:test';
import assert from 'node:assert/strict';
import { buildExam } from '../public/js/mix.js';
import { DERIV_GEN, DERIV_MCQ, DERIV_UNITS } from '../public/js/content/deriv.js';

const units = DERIV_UNITS.map(u => u.id);
const mcqs = Object.entries(DERIV_MCQ).flatMap(([u, l]) => l.map((q, i) => ({ type: 'mcq', u, id: u + i })));

test('partiel blanc : 14 calculs et 6 QCM, chapitres variés, jamais deux QCM de suite', () => {
  for (let k = 0; k < 40; k++) {
    const x = buildExam(DERIV_GEN, mcqs, units);
    assert.equal(x.length, 20);
    assert.equal(x.filter(i => i.type === 'num').length, 14);
    assert.equal(new Set(x.filter(i => i.type === 'mcq').map(i => i.id)).size, 6);
    assert.ok(x.every((it, i) => !(it.type === 'mcq' && x[i + 1]?.type === 'mcq')));
    assert.ok(new Set(x.map(i => i.u)).size >= 12, 'au moins 12 chapitres');
  }
});
