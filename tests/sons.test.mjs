import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { SONS } from '../public/js/fx.js';

test('chaque son demandé dans le code existe', () => {
  const dir = new URL('../public/js/', import.meta.url);
  const fichiers = readdirSync(dir, { recursive: true }).filter(f => f.endsWith('.js') && !f.startsWith('content'));
  const appels = fichiers.flatMap(f => [...readFileSync(new URL(f, dir), 'utf8').matchAll(/\bsound\(([^;]*?)\)/g)].flatMap(m => [...m[1].split(',')[0].matchAll(/'([a-z]+)'/g)].map(x => x[1])));
  assert.ok(appels.length > 30);
  for (const son of appels) assert.ok(SONS[son], son);
});
