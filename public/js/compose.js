// Séances de 5, 15 et 30 minutes : formats alternés, les dérivés en colonne vertébrale.
import * as store from './store.js';
import { generate } from './content/gen.js';
import { multiItem } from './content/multi.js';
import { ECONO_SORTIE } from './content/econo.js';
import { MACRO_SCEN } from './content/macro.js';
import { CALCULS } from './content/calcul.js';
import { PROBAS } from './content/probas.js';
import { unlocked } from './arcade/catalog.js';
import { alternate } from './mix.js';

export const LENGTHS = [5, 15, 30];
// fix : bug à repérer ou lignes à remettre en ordre ; bloc : un bloc Python, au palier atteint
export const PLAN = {
  5: { mcq: 2, num: 2, fix: 1, open: 1, multi: 0, bloc: 0, game: 0 },
  15: { mcq: 4, num: 3, multi: 1, open: 1, fix: 2, bloc: 1, game: 1 },
  30: { mcq: 7, num: 5, multi: 2, open: 3, fix: 3, bloc: 2, game: 1 },
};
const GAMES = ['structure', 'arbitrage', 'kelly', 'arret', 'paires'];
const isDeriv = it => !!it.u?.startsWith('d_');
const isEco = it => !!it.u?.startsWith('e_');
const isMacro = it => !!it.u?.startsWith('m_');

export function gameStep(rnd = Math.random) {
  const a = store.state().arcade, open = [];
  for (const game of GAMES) for (const level of [1, 2, 3])
    if (unlocked(a, game, level) && (a[`${game}:${level}`] || 0) < 3) { open.push({ game, level }); break; }
  const g = open.length ? open[Math.floor(rnd() * open.length)] : { game: GAMES[Math.floor(rnd() * GAMES.length)], level: 3 };
  return { type: 'game', dom: 'fin', d: 3, id: 'gen', ...g };
}

export function composeSession(minutes, goal = '') {
  const plan = PLAN[minutes] || PLAN[15], rating = store.state().rating;
  const due = store.shuffle(store.dueReviews()).slice(0, minutes === 5 ? 1 : minutes === 15 ? 3 : 5);
  const taken = new Set(due.map(i => i.id)), list = [...due];
  const near = it => it.d <= Math.round((rating[it.dom] - 700) / 150) + 1;
  const kind = it => it.type === 'bug' || it.type === 'order' ? 'fix' : it.type;
  const need = k => Math.max(0, plan[k] - list.filter(i => kind(i) === k).length);
  const take = (n, filter) => {
    for (const it of store.pickItems(i => !taken.has(i.id) && filter(i), n)) { taken.add(it.id); list.push(it); }
  };
  // QCM : la moitié sur les dérivés, le reste réparti
  const q = need('mcq'), qd = Math.ceil(q / 2);
  take(qd, i => i.type === 'mcq' && isDeriv(i));
  const autres = goal === 'quant' ? ['quant', 'py', 'quant', 'fin', 'logic'] : ['py', 'fin', 'quant', 'logic', 'py'];
  // en 15 et 30 minutes, une sortie de régression à lire prend la place d'un QCM
  const lire = minutes > 5 && q > qd ? 1 : 0;
  if (lire) { const gens = Object.values(ECONO_SORTIE); list.push(gens[Math.floor(Math.random() * gens.length)]()); }
  for (let k = 0; k < q - qd - lire; k++) take(1, i => i.type === 'mcq' && i.dom === autres[k % autres.length] && !isDeriv(i));
  // calculs à chiffres neufs
  const seen = new Set();
  for (let k = 0, n = need('num'); k < n; k++) {
    // les dérivés d'abord ; un calcul d'économétrie par tranche (le second en 5 minutes)
    const eco = minutes === 5 ? k === 1 : k % 3 === 2;
    // en 30 minutes, le dernier calcul porte sur la macro ou la micro
    const macro = minutes === 30 && k === 4;
    const g = (macro ? generate(i => isMacro(i) && near(i)) || generate(isMacro) : eco ? generate(i => isEco(i) && near(i) && !seen.has(i.k)) || generate(i => isEco(i) && !seen.has(i.k)) : generate(i => near(i) && isDeriv(i) && !seen.has(i.k || i.q))) || generate(near) || generate(() => true);
    seen.add(g.k || g.q); list.push(g);
  }
  const used = new Set();
  for (let k = 0, n = need('multi'); k < n; k++) { const m = multiItem(i => !used.has(i.k)); used.add(m.k); list.push(m); }
  const o = need('open');
  take(Math.ceil(o * 2 / 3), i => i.type === 'open' && isDeriv(i));
  take(o - Math.ceil(o * 2 / 3), i => i.type === 'open' && !isDeriv(i));
  take(need('fix'), i => i.type === 'bug' || i.type === 'order');
  // jamais d'écriture libre sur un bloc pas encore lu : on propose le palier atteint
  const blocs = store.nextBlocs(plan.bloc);
  // on commence doucement, les blocs au milieu, le jeu aux deux tiers
  const rest = store.shuffle(list);
  const first = rest.findIndex(i => i.type === 'mcq' || i.type === 'num');
  if (first > 0) rest.unshift(...rest.splice(first, 1));
  blocs.forEach((c, i) => rest.splice(Math.ceil(rest.length * (i + 1) / (blocs.length + 1)), 0, c));
  if (plan.game) rest.splice(Math.ceil(rest.length * 2 / 3), 0, gameStep());
  return alternate(rest, () => generate(near));
}

/* La séance du jour : une par jour, tous les thèmes et tous les formats, à chiffres neufs. */
export function composeDaily(rnd = Math.random) {
  const rating = store.state().rating, taken = new Set(), list = [];
  const near = it => it.d <= Math.round((rating[it.dom] - 700) / 150) + 1;
  const au = a => a[Math.floor(rnd() * a.length)];
  const take = (n, filter) => {
    const got = store.pickItems(i => !taken.has(i.id) && filter(i), n);
    got.forEach(i => taken.add(i.id)); list.push(...got);
  };
  const calc = (bank, label) => { const c = au(bank); list.push({ ...c.gen(rnd), type: 'num', dom: c.dom || 'quant', d: c.d || 2, id: 'gen', label }); };
  const gen = f => list.push(generate(i => f(i) && near(i)) || generate(f) || generate(() => true));
  // à revoir d'abord : les erreurs arrivées à échéance
  for (const it of store.shuffle(store.dueReviews()).slice(0, 2)) { taken.add(it.id); list.push(it); }
  calc(CALCULS, 'Calcul mental');
  take(1, i => i.type === 'mcq' && i.dom === 'fin' && !isDeriv(i) && !isMacro(i));
  take(1, i => i.type === 'mcq' && isDeriv(i));
  gen(isDeriv);
  take(2, i => i.dom === 'logic');
  gen(i => i.dom === 'logic');
  take(2, i => i.type === 'mcq' && i.dom === 'py');
  take(1, i => i.type === 'bug' || i.type === 'order');
  take(1, i => i.type === 'mcq' && i.dom === 'quant' && !isEco(i));
  calc(PROBAS, 'Probas');
  list.push(au(Object.values(rnd() < .5 ? ECONO_SORTIE : MACRO_SCEN))());
  take(1, i => i.type === 'mcq' && isEco(i));
  take(1, i => i.type === 'mcq' && isMacro(i));
  list.push(multiItem(() => true));
  take(1, i => i.type === 'open');
  const melange = store.shuffle(list);
  // on commence doucement ; le bloc Python au milieu, le mini-jeu aux deux tiers
  const first = melange.findIndex(i => i.label === 'Calcul mental');
  melange.unshift(...melange.splice(first, 1));
  const bloc = store.nextBlocs(1);
  melange.splice(Math.ceil(melange.length / 2), 0, ...bloc);
  melange.splice(Math.ceil(melange.length * 2 / 3), 0, gameStep(rnd));
  return alternate(melange, () => generate(near));
}
