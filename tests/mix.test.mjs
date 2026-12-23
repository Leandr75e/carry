import test from 'node:test';
import assert from 'node:assert/strict';
import { mixer } from '../public/js/mix.js';

test('combat de boss : jamais plus de deux QCM d’affilée, même avec 85 % de QCM', () => {
  for (let essai = 0; essai < 50; essai++) {
    const qcm = Array.from({ length: 34 }, (_, i) => ({ type: 'mcq', id: 'q' + i }));
    const autres = Array.from({ length: 6 }, (_, i) => ({ type: i % 2 ? 'bug' : 'order', id: 'a' + i }));
    const next = mixer(qcm, autres, () => ({ type: 'num', id: 'gen' }));
    let serie = 0;
    for (let k = 0; k < 40; k++) {
      const it = next();
      assert.ok(it);
      serie = it.type === 'mcq' ? serie + 1 : 0;
      assert.ok(serie <= 2);
    }
  }
});
