// E3 : market making face à un intervieweur qui connaît la vraie valeur.
import { fr, tirer, parmi } from './calcul.js';

export const TOURS = 4;
const somme = n => Array.from({ length: n }, (_, i) => i + 1);
const premiers = N => somme(N - 1).filter(k => k > 1 && somme(Math.floor(Math.sqrt(k))).every(d => d === 1 || k % d)).length;
const arrondi = x => Math.round(x * 100) / 100;
// loi exacte de la somme de n dés à 6 faces, puis plus petite valeur atteinte avec la probabilité q
function quantileDes(n, q) {
  let loi = [1];
  for (let k = 0; k < n; k++) { const s = Array(loi.length + 6).fill(0); loi.forEach((p, i) => { for (let f = 1; f <= 6; f++) s[i + f] += p / 6; }); loi = s; }
  let cumul = 0; return loi.findIndex(p => (cumul += p) >= q);
}

export const MARCHES = [
  { id: 'centile', gen(rng) { const n = tirer(rng, 10, 40); return { p: { n }, q: `Le 90e centile de la somme de ${n} dés à 6 faces`, val: quantileDes(n, .9), largeur: 6, e: `Moyenne ${fr(3.5 * n)}, écart type √(${n} × 35/12) ≈ ${fr(Math.sqrt(n * 35 / 12), 1)} : le 90e centile est vers moyenne + 1,28 écart type.` }; } },
  { id: 'maxi', gen(rng) { const k = tirer(rng, 3, 12); return { p: { k }, q: `L'espérance du plus grand de ${k} dés à 100 faces`, val: arrondi(somme(100).reduce((s, v) => s + v * ((v / 100) ** k - ((v - 1) / 100) ** k), 0)), largeur: 8, e: `Pour des tirages uniformes, l'espérance du maximum est proche de 100 × k/(k+1), ici ${fr(100 * k / (k + 1), 1)}, à quoi s'ajoute environ 0,5.` }; } },
  { id: 'racine', gen(rng) { const N = tirer(rng, 2000, 90000, 100); return { p: { N }, q: `La racine carrée de ${fr(N)}`, val: arrondi(Math.sqrt(N)), largeur: 6, e: `Encadre par deux carrés connus, puis corrige : √(a² + r) ≈ a + r / 2a.` }; } },
  { id: 'obligation', gen(rng) { const n = parmi(rng, [20, 25, 30]), c = parmi(rng, [2, 3, 4, 5]), y = c + parmi(rng, [-1.5, -1, 1, 2]); return { p: { n, c, y }, q: `Le prix d'une obligation à ${n} ans, coupon annuel ${c} %, nominal 100, au taux de ${fr(y)} %`, val: arrondi(c * (1 - (1 + y / 100) ** -n) / (y / 100) + 100 * (1 + y / 100) ** -n), largeur: 8, e: `Le taux ${y > c ? 'dépasse' : 'est sous'} le coupon : le prix est ${y > c ? 'sous' : 'au-dessus du'} pair, et l'écart est grand parce que la duration est longue.` }; } },
  { id: 'compose', gen(rng) { const r = parmi(rng, [5, 6, 7, 8]), n = tirer(rng, 10, 30, 2); return { p: { r, n }, q: `La valeur finale de 100 € placés ${n} ans à ${r} % composé`, val: arrondi(100 * (1 + r / 100) ** n), largeur: 40, e: `Avec la règle de 72, le capital double tous les ${fr(72 / r, 1)} ans environ.` }; } },
  { id: 'rente', gen(rng) { const r = parmi(rng, [3, 4, 5, 6]), n = tirer(rng, 10, 40, 5); return { p: { r, n }, q: `La valeur aujourd'hui de 100 € par an pendant ${n} ans, au taux de ${r} %`, val: arrondi(100 * (1 - (1 + r / 100) ** -n) / (r / 100)), largeur: 150, e: `100 × (1 − 1,0${r}^−${n}) / 0,0${r}. Borne haute : la rente perpétuelle, ${fr(10000 / r, 0)} €.` }; } },
  { id: 'primes', gen(rng) { const N = parmi(rng, [200, 300, 400, 500, 1000]); return { p: { N }, q: `Le nombre de nombres premiers inférieurs à ${N}`, val: premiers(N), largeur: 15, e: `La densité des premiers près de N est d'environ 1 / ln N.` }; } },
];
export function tirerMarche(rng = Math.random) { const m = parmi(rng, MARCHES); return { ...m.gen(rng), id: m.id }; }

export const nouvelleCotation = () => ({ inv: 0, cash: 0, tours: [] });
export function cotationValide(m, bid, ask) {
  if (!Number.isFinite(bid) || !Number.isFinite(ask)) return 'Entre deux nombres.';
  if (ask <= bid) return 'Ton ask doit être au-dessus de ton bid.';
  if (ask - bid > m.largeur + 1e-9) return `Fourchette trop large : ${fr(m.largeur)} au maximum.`;
  return '';
}
// Il connaît la valeur : au-dessus de ton milieu il t'achète à l'ask, en dessous il te vend au bid.
export function coter(etat, m, bid, ask) {
  const achete = m.val >= (bid + ask) / 2;
  const t = { bid, ask, achete, prix: achete ? ask : bid };
  return { inv: etat.inv + (achete ? -1 : 1), cash: etat.cash + (achete ? ask : -bid), tours: [...etat.tours, t] };
}
export const pnl = (etat, prix) => etat.cash + etat.inv * prix;
// 1 : dernier milieu à moins d'une demi-largeur de la vérité ; 0,5 : à moins d'une largeur et demie
export function noteMarche(etat, m) {
  const t = etat.tours.at(-1); if (!t) return 0;
  const ecart = Math.abs((t.bid + t.ask) / 2 - m.val);
  return ecart <= m.largeur / 2 + 1e-9 ? 1 : ecart <= m.largeur * 1.5 ? .5 : 0;
}
