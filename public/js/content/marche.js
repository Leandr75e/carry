// E3 : market making face à un intervieweur qui connaît la vraie valeur.
import { fr, tirer, parmi } from './calcul.js';

export const TOURS = 4;
const somme = n => Array.from({ length: n }, (_, i) => i + 1);
const premiers = N => somme(N - 1).filter(k => k > 1 && somme(Math.floor(Math.sqrt(k))).every(d => d === 1 || k % d)).length;
const parmiK = (n, k) => somme(k).reduce((c, i) => c * (n - k + i) / i, 1);

export const MARCHES = [
  { id: 'entiers', gen(rng) { const n = tirer(rng, 40, 90); return { p: { n }, q: `La somme des entiers de 1 à ${n}`, val: n * (n + 1) / 2, largeur: 200, e: `n(n+1)/2 = ${n} × ${n + 1} / 2.` }; } },
  { id: 'carres', gen(rng) { const n = tirer(rng, 15, 30); return { p: { n }, q: `La somme des carrés de 1 à ${n}`, val: n * (n + 1) * (2 * n + 1) / 6, largeur: 500, e: `n(n+1)(2n+1)/6, proche de n³/3.` }; } },
  { id: 'compose', gen(rng) { const r = parmi(rng, [5, 6, 7, 8]), n = tirer(rng, 10, 30, 2); return { p: { r, n }, q: `La valeur finale de 100 € placés ${n} ans à ${r} % composé`, val: Math.round(100 * (1 + r / 100) ** n * 100) / 100, largeur: 40, e: `Avec la règle de 72, le capital double tous les ${fr(72 / r, 1)} ans environ.` }; } },
  { id: 'rente', gen(rng) { const r = parmi(rng, [3, 4, 5, 6]), n = tirer(rng, 10, 40, 5); return { p: { r, n }, q: `La valeur aujourd'hui de 100 € par an pendant ${n} ans, au taux de ${r} %`, val: Math.round(100 * (1 - (1 + r / 100) ** -n) / (r / 100) * 100) / 100, largeur: 150, e: `100 × (1 − 1,0${r}^−${n}) / 0,0${r}. Borne haute : la rente perpétuelle, ${fr(10000 / r, 0)} €.` }; } },
  { id: 'comb', gen(rng) { const n = tirer(rng, 18, 24); return { p: { n }, q: `Le nombre de façons de choisir 4 titres parmi ${n}`, val: parmiK(n, 4), largeur: 800, e: `${n} × ${n - 1} × ${n - 2} × ${n - 3} / 24.` }; } },
  { id: 'primes', gen(rng) { const N = parmi(rng, [200, 300, 400, 500, 1000]); return { p: { N }, q: `Le nombre de nombres premiers inférieurs à ${N}`, val: premiers(N), largeur: 15, e: `La densité des premiers près de N est d'environ 1 / ln N.` }; } },
  { id: 'secondes', gen(rng) { const d = tirer(rng, 3, 30); return { p: { d }, q: `Le nombre de milliers de secondes dans ${d} jours`, val: d * 86.4, largeur: 60, e: `Un jour = 86 400 s, soit 86,4 milliers.` }; } },
  { id: 'produit', gen(rng) { const a = tirer(rng, 12, 39), b = tirer(rng, 12, 39), c = tirer(rng, 3, 9); return { p: { a, b, c }, q: `Le produit ${a} × ${b} × ${c}`, val: a * b * c, largeur: 300, e: `Arrondis d'abord un facteur, puis corrige.` }; } },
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
