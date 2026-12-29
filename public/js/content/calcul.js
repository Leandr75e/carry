// E1 : calcul mental de salle. Chiffres tirés à neuf, tolérance annoncée ; vérifiés par tests/calcul.test.mjs.
export const fr = (x, d = 2) => Number(x).toLocaleString('fr-FR', { maximumFractionDigits: d });
export const tirer = (rng, a, b, pas = 1) => Math.round((a + Math.floor(rng() * (Math.floor((b - a) / pas + 1e-9) + 1)) * pas) * 1e6) / 1e6;
export const parmi = (rng, l) => l[Math.floor(rng() * l.length)];
const rel = (a, r) => ({ tete: true, a, tol: Math.abs(a) * r, marge: `à ${fr(r * 100, 1)} % près` });
const abs = (a, tol) => ({ tete: true, a, tol, marge: tol ? `à ${fr(tol)} près` : 'réponse exacte' });

export const CALCULS = [
  { id: 'pct', nom: 'Pourcentages', sec: 20, gen(rng) {
    const x = parmi(rng, [5, 12, 15, 17.5, 22, 35, 45, 65]), n = tirer(rng, 80, 960, 40);
    return { p: { x, n }, q: `Combien font ${fr(x)} % de ${n} ?`, ...abs(x * n / 100, 0.01), e: `10 % de ${n} = ${fr(n / 10)}, puis proportionnellement : ${fr(x * n / 100)}.` };
  } },
  { id: 'var', nom: 'Variations', sec: 30, gen(rng) {
    const a = parmi(rng, [40, 50, 80, 120, 160, 200, 250]), v = parmi(rng, [-15, -12.5, -7.5, -4, 2.5, 6, 12.5, 18]), b = Math.round(a * (100 + v)) / 100;
    return { p: { a, b }, q: `Un titre passe de ${fr(a)} à ${fr(b)}. Sa variation en % ?`, ...abs(v, 0.1), unit: '%', e: `(${fr(b)} − ${fr(a)}) / ${fr(a)} = ${fr(v)} %.` };
  } },
  { id: 'compose', nom: 'Rendements composés', sec: 30, gen(rng) {
    const x = tirer(rng, 5, 30, 5), y = tirer(rng, 5, 30, 5), a = ((1 + x / 100) * (1 - y / 100) - 1) * 100;
    return { p: { x, y }, q: `+${x} % puis −${y} % : quel rendement total en % ?`, ...abs(a, 0.1), unit: '%', e: `(1 + ${fr(x / 100)}) × (1 − ${fr(y / 100)}) − 1 = ${fr(a)} %. Les rendements se multiplient, ils ne s'additionnent pas.` };
  } },
  { id: 'mult', nom: 'Multiplications', sec: 20, gen(rng) {
    const x = tirer(rng, 13, 49), y = tirer(rng, 11, 29);
    return { p: { x, y }, q: `${x} × ${y} = ?`, ...abs(x * y, 0), e: `${x} × ${y - y % 10} + ${x} × ${y % 10} = ${x * (y - y % 10)} + ${x * (y % 10)} = ${x * y}.` };
  } },
  { id: 'atm', nom: 'Call à la monnaie', sec: 40, gen(rng) {
    const S = parmi(rng, [40, 50, 80, 100, 150, 200]), s = parmi(rng, [15, 20, 25, 30, 40]), T = parmi(rng, [0.25, 1]), a = 0.4 * S * s / 100 * Math.sqrt(T);
    return { p: { S, s, T }, q: `Ordre de grandeur d'un call à la monnaie : S = ${S}, σ = ${s} %, T = ${fr(T)} an, taux nul.`, ...rel(a, 0.05), e: `0,4 × S × σ × √T = 0,4 × ${S} × ${fr(s / 100)} × ${fr(Math.sqrt(T))} = ${fr(a)}.` };
  } },
  { id: 'vol', nom: 'Volatilité annualisée', sec: 30, gen(rng) {
    const d = tirer(rng, 0.5, 2.5, 0.25), a = d * Math.sqrt(252);
    return { p: { d }, q: `Volatilité quotidienne de ${fr(d)} %. En annualisé, en % ?`, ...rel(a, 0.02), unit: '%', e: `× √252 ≈ 15,9 (retiens « × 16 ») : ${fr(a, 1)} %.` };
  } },
  { id: 'double', nom: 'Règle de 72', sec: 30, gen(rng) {
    const r = parmi(rng, [3, 4, 6, 8, 9, 12]), a = Math.log(2) / Math.log(1 + r / 100);
    return { p: { r }, q: `À ${r} % par an composé, en combien d'années un capital double-t-il ?`, ...rel(a, 0.05), unit: 'ans', e: `Règle de 72 : 72 / ${r} = ${fr(72 / r, 1)} ans (exact : ${fr(a, 1)}).` };
  } },
  { id: 'duration', nom: 'Sensibilité obligataire', sec: 30, gen(rng) {
    const D = tirer(rng, 3, 9), pb = parmi(rng, [-50, -25, -20, -10, 10, 20, 25, 50]), a = -D * pb / 100;
    return { p: { D, pb }, q: `Duration modifiée ${D}, les taux bougent de ${pb > 0 ? '+' : '−'}${Math.abs(pb)} pb. Variation du prix en % ?`, ...abs(a, 0.02), unit: '%', e: `−D × Δy = −${D} × ${fr(pb / 100)} % = ${fr(a)} %.` };
  } },
  { id: 'retour', nom: 'Remonter après une perte', sec: 30, gen(rng) {
    const x = parmi(rng, [10, 15, 20, 25, 30, 40, 50, 60]), a = x / (100 - x) * 100;
    return { p: { x }, q: `Après une baisse de ${x} %, quelle hausse en % faut-il pour revenir au point de départ ?`, ...abs(a, 0.5), unit: '%', e: `${x} / (100 − ${x}) = ${fr(a, 1)} %.` };
  } },
];

// n exercices de familles différentes
export function tirerCalculs(n, rng = Math.random) {
  const l = [...CALCULS].sort(() => rng() - 0.5).slice(0, n);
  return l.map(c => ({ ...c.gen(rng), id: c.id, nom: c.nom, sec: c.sec }));
}
