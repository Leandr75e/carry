import test from 'node:test';
import assert from 'node:assert/strict';
import { bilan } from '../public/js/content/bilan.js';

test('bilan d’entretien : un score par famille et les deux plus faibles à retravailler', () => {
  const b = bilan({ calcul: [{ ok: true, nom: 'Variations' }, { ok: false, nom: 'Règle de 72' }], proba: [{ ok: true }, { ok: true }], marche: 0, pitch: { note: 5 / 6, manques: ['Le risque'] } });
  assert.deepEqual(b.scores, { calcul: .5, proba: 1, marche: 0, pitch: 5 / 6 });
  assert.deepEqual(b.faibles.map(f => f.id), ['marche', 'calcul']);
  assert.match(b.faibles[1].conseil, /règle de 72/);
});
