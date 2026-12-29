// E2 : probabilités et brainteasers d'entretien, réponse numérique et raisonnement. Vérifiés par tests/probas.test.mjs.
import { fr, tirer, parmi } from './calcul.js';

const somme = n => Array.from({ length: n }, (_, i) => i + 1);
export const PROBAS = [
  { id: 'maxdes', t: 'Le plus grand des deux', dom: 'quant', gen(rng) {
    const n = parmi(rng, [4, 6, 8, 10, 12]), a = somme(n).reduce((s, k) => s + k * (2 * k - 1), 0) / n ** 2;
    return { tete: n === 4, p: { n }, q: `On lance deux dés équilibrés à ${n} faces. Quelle est l'espérance du plus grand des deux ?`, a, tol: 0.05,
      e: `P(max = k) = (2k − 1)/${n * n} : il y a k² couples dont les deux valeurs sont ≤ k, moins (k−1)². La somme de k × (2k − 1)/${n * n} pour k de 1 à ${n} donne ${fr(a)}.` };
  } },
  { id: 'piles', t: 'Piles d’affilée', dom: 'quant', gen(rng) {
    const k = parmi(rng, [2, 3, 4]), a = 2 ** (k + 1) - 2;
    return { tete: true, p: { k }, q: `En moyenne, combien de lancers d'une pièce faut-il pour obtenir ${k} piles d'affilée ?`, a, tol: 0,
      e: `Note E(j) l'attente restante après j piles d'affilée : E(j) = 1 + E(j+1)/2 + E(0)/2, avec E(${k}) = 0. En remontant depuis la fin, E(0) = 2^${k + 1} − 2 = ${a}.` };
  } },
  { id: 'bayes', t: 'Talent ou chance', dom: 'quant', gen(rng) {
    const p = parmi(rng, [10, 20]), g = parmi(rng, [70, 80]), n = parmi(rng, [2, 3]);
    const bon = p / 100 * (g / 100) ** n, autre = (1 - p / 100) * 0.5 ** n, a = bon / (bon + autre) * 100;
    return { tete: false, p: { p, g, n }, q: `${p} % des gérants sont doués : chaque année, ils battent l'indice avec ${g} % de chances, les autres avec 50 %. Un gérant l'a battu ${n} années de suite. Probabilité, en %, qu'il soit doué ?`, a, tol: 0.5, unit: '%',
      e: `Bayes : ${fr(p / 100)} × ${fr(g / 100)}^${n} = ${fr(bon, 4)} contre ${fr(1 - p / 100)} × 0,5^${n} = ${fr(autre, 4)}. Donc ${fr(bon, 4)} / ${fr(bon + autre, 4)} = ${fr(a, 1)} %.` };
  } },
  { id: 'relance', t: 'Une seconde chance', dom: 'quant', gen(rng) {
    const n = parmi(rng, [6, 8, 10, 12]), m = (n + 1) / 2;
    const a = somme(n).reduce((s, k) => s + Math.max(k, m), 0) / n;
    return { tete: true, p: { n }, q: `Tu lances un dé à ${n} faces et gagnes la valeur en euros. Tu peux le relancer une fois, mais tu gardes alors le second résultat. Quelle est la valeur du jeu si tu joues au mieux ?`, a, tol: 0.05, unit: '€',
      e: `Un nouveau lancer vaut ${fr(m)}. Tu relances si ton premier résultat est inférieur à ${fr(m)}, sinon tu gardes : la moyenne de max(résultat, ${fr(m)}) vaut ${fr(a)}. C'est le principe d'une option.` };
  } },
  { id: 'urne', t: 'Deux de la même couleur', dom: 'quant', gen(rng) {
    const r = tirer(rng, 3, 7), b = tirer(rng, 3, 7), t = r + b, a = (r * (r - 1) + b * (b - 1)) / (t * (t - 1)) * 100;
    return { tete: false, p: { r, b }, q: `Une urne contient ${r} boules rouges et ${b} noires. Tu en tires deux sans remise. Probabilité, en %, qu'elles soient de la même couleur ?`, a, tol: 0.5, unit: '%',
      e: `Deux rouges : ${r}/${t} × ${r - 1}/${t - 1}. Deux noires : ${b}/${t} × ${b - 1}/${t - 1}. Total : ${fr(a, 1)} %.` };
  } },
  { id: 'six', t: 'Au moins un six', dom: 'quant', gen(rng) {
    const k = parmi(rng, [2, 3, 4, 5]), a = (1 - (5 / 6) ** k) * 100;
    return { tete: k === 2, p: { k }, q: `Probabilité, en %, d'obtenir au moins un 6 en ${k} lancers d'un dé ?`, a, tol: 0.5, unit: '%',
      e: `Passe par le contraire : aucun 6 a la probabilité (5/6)^${k}. 1 − (5/6)^${k} = ${fr(a, 1)} %. Ce n'est pas ${k}/6.` };
  } },
  { id: 'fourmis', t: 'Les fourmis', dom: 'logic', gen(rng) {
    const n = parmi(rng, [3, 4, 5, 6]), a = 2 / 2 ** n * 100;
    return { tete: true, p: { n }, q: `${n} fourmis occupent les ${n} sommets d'un polygone. Chacune part au hasard vers l'un de ses deux voisins, à la même vitesse. Probabilité, en %, qu'aucune n'en croise une autre ?`, a, tol: 0.1, unit: '%',
      e: `Il faut qu'elles tournent toutes dans le même sens : 2 cas favorables sur 2^${n} = ${2 ** n}, soit ${fr(a)} %.` };
  } },
  { id: 'ruine', t: 'La ruine du joueur', dom: 'quant', gen(rng) {
    const N = parmi(rng, [10, 20, 50]), c = tirer(rng, 2, 8) * N / 10, a = c / N * 100;
    return { tete: true, p: { N, c }, q: `Tu as ${c} € et mises 1 € à pile ou face équitable jusqu'à atteindre ${N} € ou zéro. Probabilité, en %, d'atteindre ${N} € ?`, a, tol: 0.5, unit: '%',
      e: `Le jeu est équitable : ta fortune espérée reste ${c} €. Donc P × ${N} = ${c}, soit ${fr(a)} %.` };
  } },
  { id: 'collec', t: 'Toutes les faces', dom: 'quant', gen(rng) {
    const n = parmi(rng, [4, 6, 8]), a = somme(n).reduce((s, k) => s + n / k, 0);
    return { tete: n === 4, p: { n }, q: `Combien de lancers d'un dé à ${n} faces faut-il en moyenne pour avoir vu toutes les faces ?`, a, tol: 0.1,
      e: `Quand il manque k faces, il faut ${n}/k lancers en moyenne pour en voir une nouvelle. ${n} × (1 + 1/2 + … + 1/${n}) = ${fr(a)}.` };
  } },
  { id: 'horloge', t: 'Les aiguilles', dom: 'logic', gen(rng) {
    const h = tirer(rng, 1, 11), m = parmi(rng, [10, 15, 20, 30, 40, 45]), d = Math.abs(30 * h - 5.5 * m), a = Math.min(d, 360 - d);
    return { tete: true, p: { h, m }, q: `Quel est le plus petit angle entre les aiguilles à ${h} h ${m} ?`, a, tol: 0.1, unit: '°',
      e: `L'aiguille des heures est à 30 × ${h} + 0,5 × ${m} degrés, celle des minutes à 6 × ${m}. L'écart, ramené sous 180°, vaut ${fr(a, 1)}°.` };
  } },
  { id: 'portes', t: 'Les portes', dom: 'logic', gen(rng) {
    const n = parmi(rng, [3, 4, 5, 10]), a = (n - 1) / n * 100;
    return { tete: true, p: { n }, q: `${n} portes, un seul prix. Tu en choisis une ; le présentateur, qui sait où est le prix, ouvre ${n - 2} autres portes vides. Tu changes pour la dernière. Probabilité de gagner, en % ?`, a, tol: 0.5, unit: '%',
      e: `Ton premier choix est bon 1 fois sur ${n}. Dans les autres cas, la porte restante cache le prix : ${n - 1}/${n} = ${fr(a, 1)} %.` };
  } },
  { id: 'peters', t: 'Saint-Pétersbourg plafonné', dom: 'quant', gen(rng) {
    const k = parmi(rng, [8, 10, 16, 20]);
    return { tete: true, p: { k }, q: `Une pièce est lancée au plus ${k} fois. Si le premier pile arrive au lancer n, tu reçois 2ⁿ € ; sans pile, rien. Quel est le prix équitable du jeu ?`, a: k, tol: 0, unit: '€',
      e: `Chaque rang n apporte (1/2)ⁿ × 2ⁿ = 1 €. Avec ${k} rangs : ${k} €. Sans plafond, l'espérance serait infinie, et pourtant personne ne paierait cher.` };
  } },
];

export function tirerProbas(n, rng = Math.random) {
  return [...PROBAS].sort(() => rng() - 0.5).slice(0, n).map(c => ({ ...c.gen(rng), id: c.id, t: c.t, dom: c.dom }));
}
