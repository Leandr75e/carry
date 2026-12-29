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
import { sansCalculette } from './effort.js';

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

export function gameStep(rnd = Math.random, garder = () => true) {
  const a = store.state().arcade, open = [];
  for (const game of GAMES) for (const level of [1, 2, 3])
    if (unlocked(a, game, level) && (a[`${game}:${level}`] || 0) < 3) { open.push({ game, level }); break; }
  const ok = open.filter(o => garder(o.game)), jeux = GAMES.filter(garder);
  const g = ok.length ? ok[Math.floor(rnd() * ok.length)] : { game: jeux[Math.floor(rnd() * jeux.length)], level: 3 };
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

/* La séance du jour : 6 exercices, 4 à 5 minutes, relançable. Un seul exercice long,
   qui change à chaque séance, comme la place finance / éco / probas.
   Tout se fait sans calculatrice : elle sert dans les transports. */
export const TAILLE = 6;
const GROS = ['game', 'bloc', 'multi', 'open'];
const RAPIDE = ['mcq', 'num', 'bug', 'order'];
export function composeDaily(rnd = Math.random, tour = 0) {
  const rating = store.state().rating, taken = new Set();
  const near = it => it.d <= Math.round((rating[it.dom] - 700) / 150) + 1;
  const au = a => a[Math.floor(rnd() * a.length)];
  const prendre = filter => {
    const [it] = store.pickItems(i => !taken.has(i.id) && RAPIDE.includes(i.type) && sansCalculette(i) && filter(i), 1);
    if (it) taken.add(it.id);
    return it || generate(i => sansCalculette(i) && near(i));
  };
  // on tire dans la banque jusqu'à tomber sur des chiffres faisables de tête
  const calc = (bank, label) => {
    for (;;) {
      const c = au(bank), it = { ...c.gen(rnd), type: 'num', dom: c.dom || 'quant', d: c.d || 2, id: 'gen', label };
      if (sansCalculette(it)) return it;
    }
  };
  const gen = f => { const g = i => f(i) && sansCalculette(i); return generate(i => g(i) && near(i)) || generate(g); };

  // les dérivés à chaque séance : en question une fois sur deux, en calcul l'autre
  const deriv = tour % 2 ? gen(isDeriv) : prendre(i => i.type === 'mcq' && isDeriv(i));
  const logique = prendre(i => i.dom === 'logic');
  const python = tour % 2 ? prendre(i => i.type === 'mcq' && i.dom === 'py') : prendre(i => i.type === 'bug' || i.type === 'order');
  const tournant = [
    () => calc(PROBAS, 'Probas'),
    () => au(Object.values(ECONO_SORTIE))(),
    () => prendre(i => i.type === 'mcq' && isMacro(i)),
    () => prendre(i => i.type === 'mcq' && i.dom === 'fin' && !isDeriv(i) && !isMacro(i) && !isEco(i)),
    () => prendre(i => i.type === 'mcq' && i.dom === 'quant' && !isEco(i)),
    () => au(Object.values(MACRO_SCEN))(),
    () => prendre(i => i.type === 'mcq' && isEco(i)),
  ][tour % 7]();
  const legers = [deriv, logique, python, tournant];
  // une erreur arrivée à échéance prend la place d'un exercice du même domaine
  const du = store.shuffle(store.dueReviews().filter(i => RAPIDE.includes(i.type) && sansCalculette(i) && !taken.has(i.id)))[0];
  // sans jamais sortir les dérivés pour une erreur d'un autre sujet : à défaut, elle prend la place tournante
  if (du) legers[[3, 2, 1].find(i => legers[i].dom === du.dom) ?? (isDeriv(du) ? 0 : 3)] = du;

  let gros = null;
  const type = GROS[tour % GROS.length];
  // écrire un bloc entier au téléphone prend trop de temps pour cette séance : il reste dans l'onglet Python
  if (type === 'bloc') gros = store.nextBlocs(8).find(b => b.step < 3);
  if (type === 'multi') gros = multiItem(sansCalculette);
  if (type === 'open') gros = store.pickItems(i => i.type === 'open', 1)[0];
  // la chasse à l'arbitrage demande de multiplier des cours de change : pas ici
  gros ||= gameStep(rnd, g => g !== 'arbitrage');
  // on commence par le calcul mental, le gros exercice arrive au milieu
  const melange = store.shuffle(legers);
  melange.splice(2, 0, gros);
  return alternate([calc(CALCULS, 'Calcul mental'), ...melange]);
}
