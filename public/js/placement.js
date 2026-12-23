// Test de calibrage adaptatif : estimation bayésienne du niveau par domaine
import * as store from './store.js';
import { ITEMS } from './pool.js';
import { runSession } from './session.js';

const SEQ = ['fin', 'py', 'logic', 'fin', 'quant', 'py', 'fin', 'py', 'quant', 'fin', 'logic', 'py', 'fin', 'quant', 'py', 'fin', 'quant', 'logic'];
const GRID = Array.from({ length: 49 }, (_, i) => 700 + i * 25);
const prior = () => GRID.map(t => Math.exp(-((t - 1100) ** 2) / (2 * 260 ** 2)));
const mean = post => GRID.reduce((s, t, i) => s + t * post[i], 0) / post.reduce((a, b) => a + b, 0);

export function runPlacement(onDone, onClose) {
  // test refait : on retient la bougie du jour avant que les réponses ne la déplacent
  const before = store.state().placed ? { ...store.today() } : null;
  const post = { fin: prior(), py: prior(), quant: prior(), logic: prior() };
  const used = new Set(), ans = { fin: [0, 0], py: [0, 0], quant: [0, 0], logic: [0, 0] };
  const pickNext = () => {
    const dom = SEQ[used.size], target = mean(post[dom]) + 40;
    const c = ITEMS.filter(i => i.dom === dom && !used.has(i.id) && (i.type === 'mcq' || i.type === 'num' || i.type === 'bug') && (target > 1250 || !['numpy', 'pandas'].includes(i.u)))
      .map(i => [i, Math.abs(i.r - target) + Math.random() * 120]).sort((a, b) => a[1] - b[1]);
    used.add(c[0][0].id); return c[0][0];
  };
  runSession([pickNext()], {
    total: SEQ.length, silent: true, title: 'Calibrage',
    onClose,
    next: () => pickNext(),
    onAnswer: (item, ok) => {
      const g = item.type === 'mcq' ? 1 / item.o.length : 0;
      post[item.dom] = post[item.dom].map((w, i) => { const p = g + (1 - g) / (1 + 10 ** ((item.r - GRID[i]) / 320)); return w * (ok ? p : 1 - p); });
      ans[item.dom][1]++; if (ok) ans[item.dom][0]++;
    },
    onEnd: () => {
      const s = store.state();
      for (const k in post) s.rating[k] = Math.round(mean(post[k]));
      s.placed = true;
      if (!before) s.n = 18; // test refait : les réponses sont déjà comptées, on garde le total
      store.placementCandle(before); onDone(ans);
    },
  });
}
export const label = r => r < 950 ? 'Débutant' : r < 1100 ? 'Bases en reprise' : r < 1250 ? 'Intermédiaire' : r < 1400 ? 'Solide' : r < 1550 ? 'Avancé' : 'Expert';
