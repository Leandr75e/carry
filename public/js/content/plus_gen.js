// Familles de calculs et de brainteasers à chiffres tirés au hasard : chaque tirage est un exercice neuf.
// Chaque entrée porte ses paramètres p : tests/plus.test.mjs recalcule la réponse autrement.
const ri = (a, b, step = 1) => a + step * Math.floor(Math.random() * (Math.floor((b - a) / step) + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
const f = (x, n = 2) => Number(x.toFixed(n)).toLocaleString('fr-FR', { maximumFractionDigits: n });
const C = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return Math.round(r); };
const gen = (k, dom, u, d, make) => () => {
  const { p, q, a, tol = 0.01, unit = '', e } = make();
  return { type: 'num', id: 'gen', k, dom, u, d, p, q, a, tol, unit, e };
};

export const PLUS_GEN = [
  // ---------- logique ----------
  gen('poignees', 'logic', 'brain', 2, () => { const n = ri(5, 30), a = n * (n - 1) / 2;
    return { p: { n }, q: `${n} personnes se serrent toutes la main une fois. Combien de poignées de main ?`, a, e: `${n} × ${n - 1} / 2 = ${a}.` }; }),
  gen('diagonales', 'logic', 'brain', 2, () => { const n = ri(6, 20), a = n * (n - 3) / 2;
    return { p: { n }, q: `Combien de diagonales a un polygone à ${n} côtés ?`, a, e: `Chaque sommet en a ${n - 3}, et chacune est comptée deux fois : ${a}.` }; }),
  gen('somme', 'logic', 'brain', 2, () => { const n = ri(20, 200, 5), a = n * (n + 1) / 2;
    return { p: { n }, q: `Que vaut 1 + 2 + … + ${n} ?`, a, e: `${n} × ${n + 1} / 2 = ${a}.` }; }),
  gen('debits', 'logic', 'brain', 3, () => { const [x, y] = pick([[3, 6], [4, 12], [6, 12], [10, 15], [12, 24], [20, 30], [5, 20]]), a = x * y / (x + y);
    return { p: { x, y }, q: `Un robinet remplit une cuve en ${x} h, un autre en ${y} h. En combien d'heures les deux ensemble ?`, a, unit: 'h', e: `1/${x} + 1/${y} = 1/${f(a)}.` }; }),
  gen('vitesse', 'logic', 'brain', 3, () => { const [x, y] = pick([[30, 60], [40, 60], [60, 90], [20, 30], [80, 120], [45, 90]]), a = 2 * x * y / (x + y);
    return { p: { x, y }, q: `Aller à **${x} km/h**, retour sur la même distance à **${y} km/h**. Vitesse moyenne ?`, a, unit: 'km/h', e: `Moyenne harmonique : 2 × ${x} × ${y} / (${x} + ${y}) = ${f(a)}.` }; }),
  gen('rattrapage', 'logic', 'brain', 3, () => { const x = pick([10, 20, 25, 50, 60, 75, 80]), a = 100 * x / (100 - x);
    return { p: { x }, q: `Une action perd **${x} %**. De combien de % doit-elle remonter pour revenir au départ ?`, a, tol: 0.1, unit: '%', e: `${x} / (100 − ${x}) = ${f(a)} %.` }; }),
  gen('remises', 'logic', 'brain', 2, () => { const x = ri(10, 60, 5), y = ri(10, 60, 5), a = 100 * (1 - (1 - x / 100) * (1 - y / 100));
    return { p: { x, y }, q: `Deux baisses successives de **${x} %** puis **${y} %**. Baisse totale, en % ?`, a, tol: 0.1, unit: '%', e: `1 − ${f(1 - x / 100)} × ${f(1 - y / 100)} = ${f(a)} %.` }; }),
  gen('angle', 'logic', 'brain', 4, () => { const h = ri(1, 12), m = ri(0, 55, 5), d = Math.abs(30 * (h % 12) - 5.5 * m), a = Math.min(d, 360 - d);
    return { p: { h, m }, q: `Quel est le plus petit angle entre les aiguilles d'une horloge à **${h} h ${String(m).padStart(2, '0')}** (en degrés) ?`, a, tol: 0.1, unit: '°', e: `Heures : 30° × ${h % 12} + 0,5° × ${m}. Minutes : 6° × ${m}. Écart : ${f(a, 1)}°.` }; }),
  gen('matchs', 'logic', 'brain', 2, () => { const n = ri(17, 300), a = n - 1;
    return { p: { n }, q: `Tournoi à élimination directe avec **${n} joueurs**. Combien de matchs en tout ?`, a, e: `Chaque match élimine un joueur : ${n} − 1 = ${a}.` }; }),
  gen('chemins', 'logic', 'brain', 4, () => { const m = ri(2, 6), n = ri(2, 6), a = C(m + n, m);
    return { p: { m, n }, q: `Sur une grille, tu fais **${m} pas à droite** et **${n} pas en haut**, dans n'importe quel ordre. Combien de chemins ?`, a, e: `Choisir les places des pas à droite : C(${m + n}, ${m}) = ${a}.` }; }),
  gen('choix', 'logic', 'brain', 3, () => { const n = ri(5, 12), k = ri(2, 4), a = C(n, k);
    return { p: { n, k }, q: `Combien de façons de choisir **${k}** titres parmi **${n}** (l'ordre ne compte pas) ?`, a, e: `C(${n}, ${k}) = ${a}.` }; }),
  gen('zeros', 'logic', 'brain', 4, () => { const n = ri(20, 500, 5), a = Math.floor(n / 5) + Math.floor(n / 25) + Math.floor(n / 125);
    return { p: { n }, q: `Par combien de zéros se termine **${n}!** ?`, a, e: `On compte les facteurs 5 : ⌊${n}/5⌋ + ⌊${n}/25⌋ + ⌊${n}/125⌋ = ${a}.` }; }),
  gen('chiffre', 'logic', 'brain', 4, () => { const b = pick([2, 3, 7, 8]), n = ri(15, 200), a = [...Array(n)].reduce(x => x * b % 10, 1);
    return { p: { b, n }, q: `Quel est le dernier chiffre de **${b}^${n}** ?`, a, tol: 0.001, e: `Les derniers chiffres des puissances de ${b} reviennent tous les 4 rangs : ${a}.` }; }),
  gen('multiples', 'logic', 'brain', 4, () => { const [x, y] = pick([[3, 5], [4, 6], [2, 7], [5, 8], [6, 9]]), n = ri(100, 600, 50);
    const g = (i, j) => j ? g(j, i % j) : i, l = x * y / g(x, y), a = Math.floor(n / x) + Math.floor(n / y) - Math.floor(n / l);
    return { p: { x, y, n }, q: `Combien d'entiers de 1 à **${n}** sont divisibles par **${x}** ou par **${y}** ?`, a, e: `⌊${n}/${x}⌋ + ⌊${n}/${y}⌋ − ⌊${n}/${l}⌋ = ${a}.` }; }),
  gen('fibo', 'logic', 'brain', 5, () => { const n = ri(5, 11); let x = 1, y = 1; for (let i = 1; i < n; i++) [x, y] = [y, x + y];
    return { p: { n }, q: `Un escalier de **${n} marches**, que tu montes par 1 ou 2. Combien de façons différentes ?`, a: y, e: `Le dernier pas vaut 1 ou 2 : suite de Fibonacci, ${y}.` }; }),
  // ---------- probas ----------
  gen('sommedes', 'quant', 'proba', 3, () => { const s = ri(3, 11), a = 100 * (6 - Math.abs(s - 7)) / 36;
    return { p: { s }, q: `Deux dés. Probabilité, en %, d'obtenir une somme de **${s}** ?`, a, tol: 0.1, unit: '%', e: `${6 - Math.abs(s - 7)} cas sur 36 = ${f(a)} %.` }; }),
  gen('aumoins', 'quant', 'proba', 3, () => { const m = pick([4, 6, 8, 10, 12]), n = ri(2, 5), a = 100 * (1 - ((m - 1) / m) ** n);
    return { p: { m, n }, q: `Un dé à **${m} faces** lancé **${n} fois**. Probabilité, en %, de voir au moins une fois le ${m} ?`, a, tol: 0.2, unit: '%', e: `1 − (${m - 1}/${m})^${n} = ${f(a, 1)} %.` }; }),
  gen('urne', 'quant', 'proba', 4, () => { const r = ri(3, 9), b = ri(2, 8), a = 100 * r * (r - 1) / ((r + b) * (r + b - 1));
    return { p: { r, b }, q: `Urne : **${r} rouges**, **${b} noires**. Deux tirages sans remise. Probabilité, en %, de deux rouges ?`, a, tol: 0.2, unit: '%', e: `${r}/${r + b} × ${r - 1}/${r + b - 1} = ${f(a, 1)} %.` }; }),
  gen('binom', 'quant', 'proba', 4, () => { const n = ri(3, 8), k = ri(1, n - 1), a = 100 * C(n, k) / 2 ** n;
    return { p: { n, k }, q: `**${n}** lancers d'une pièce équilibrée. Probabilité, en %, d'exactement **${k}** piles ?`, a, tol: 0.2, unit: '%', e: `C(${n}, ${k}) / 2^${n} = ${C(n, k)}/${2 ** n}.` }; }),
  gen('esperance', 'quant', 'proba', 3, () => { const g = ri(10, 100, 5), l = ri(5, 60, 5), p = ri(2, 8) / 10, a = p * g - (1 - p) * l;
    return { p: { g, l, p }, q: `Tu gagnes **${g} €** avec probabilité **${f(p)}**, sinon tu perds **${l} €**. Espérance ?`, a, unit: '€', e: `${f(p)} × ${g} − ${f(1 - p)} × ${l} = ${f(a)} €.` }; }),
  gen('ecarttype', 'quant', 'proba', 4, () => { const g = ri(2, 20), p = pick([0.5, 0.2, 0.8, 0.1, 0.9]), a = g * Math.sqrt(p * (1 - p));
    return { p: { g, p }, q: `X vaut **${g}** avec probabilité **${f(p)}**, sinon 0. Écart-type de X ?`, a, unit: '', e: `${g} × √(${f(p)} × ${f(1 - p)}) = ${f(a)}.` }; }),
  gen('bayes', 'quant', 'proba', 5, () => { const prev = pick([1, 2, 4, 5, 10]), se = pick([80, 90, 95, 99]), fp = pick([1, 5, 10, 20]), a = 100 * prev * se / (prev * se + (100 - prev) * fp);
    return { p: { prev, se, fp }, q: `**${prev} %** des ordres sont frauduleux. Le filtre en détecte **${se} %** et alerte à tort sur **${fp} %** des ordres sains. Sur une alerte, probabilité de fraude, en % ?`, a, tol: 0.5, unit: '%', e: `${prev}×${se} / (${prev}×${se} + ${100 - prev}×${fp}) = ${f(a, 1)} %.` }; }),
  gen('maxdes', 'quant', 'proba', 5, () => { const n = pick([4, 6, 8]), k = ri(2, n - 1), a = 100 * (k / n) ** 3;
    return { p: { n, k }, q: `Trois dés à **${n} faces**. Probabilité, en %, que le plus grand soit au plus **${k}** ?`, a, tol: 0.2, unit: '%', e: `Chaque dé ≤ ${k} : (${k}/${n})³ = ${f(a, 1)} %.` }; }),
  // ---------- finance ----------
  gen('simple', 'fin', 'taux', 1, () => { const c = ri(1000, 20000, 500), r = ri(2, 8), n = ri(2, 6), a = c * (1 + r * n / 100);
    return { p: { c, r, n }, q: `**${f(c)} €** placés à **${r} %** en intérêts **simples** pendant **${n} ans**. Valeur finale ?`, a, tol: 0.5, unit: '€', e: `${f(c)} × (1 + ${n} × ${r} %) = ${f(a)} €.` }; }),
  gen('effectif', 'fin', 'taux', 4, () => { const r = ri(3, 18), m = pick([2, 4, 12]), a = 100 * ((1 + r / 100 / m) ** m - 1);
    return { p: { r, m }, q: `Taux nominal annuel **${r} %** composé **${m} fois par an**. Taux effectif annuel, en % ?`, a, tol: 0.03, unit: '%', e: `(1 + ${r} %/${m})^${m} − 1 = ${f(a)} %.` }; }),
  gen('zc', 'fin', 'oblig', 3, () => { const y = ri(2, 8), n = ri(2, 10), a = 100 / (1 + y / 100) ** n;
    return { p: { y, n }, q: `Prix d'un zéro-coupon de nominal 100, échéance **${n} ans**, rendement **${y} %** ?`, a, tol: 0.2, unit: '', e: `100 / ${f(1 + y / 100)}^${n} = ${f(a)}.` }; }),
  gen('perp', 'fin', 'taux', 2, () => { const c = ri(2, 20), r = pick([2, 4, 5, 8, 10]), a = c / r * 100;
    return { p: { c, r }, q: `Rente perpétuelle de **${c} €** par an, taux **${r} %**. Valeur ?`, a, tol: 0.5, unit: '€', e: `${c} / ${r} % = ${f(a)} €.` }; }),
  gen('dv01', 'fin', 'oblig', 5, () => { const N = ri(5, 100, 5), D = ri(2, 12), a = N * D * 100;
    return { p: { N, D }, q: `Position de **${N} M€** (au pair), sensibilité **${D}**. DV01, en euros ?`, a, tol: 1, unit: '€', e: `${N} M€ × ${D} × 0,0001 = ${f(a)} €.` }; }),
  gen('convex', 'fin', 'oblig', 6, () => { const D = ri(3, 10), Cx = ri(20, 120, 10), dy = pick([-200, -100, 100, 200]), a = -D * dy / 100 + 0.5 * Cx * (dy / 1e4) ** 2 * 100;
    return { p: { D, Cx, dy }, q: `Sensibilité **${D}**, convexité **${Cx}**, choc de **${dy > 0 ? '+' : ''}${dy} bps**. Variation de prix en % (avec le signe) ?`, a, tol: 0.05, unit: '%', e: `−${D} × Δy + ½ × ${Cx} × Δy² = ${f(a)} %.` }; }),
  gen('per', 'fin', 'actions', 2, () => { const bpa = ri(2, 12), per = ri(8, 25), a = bpa * per;
    return { p: { bpa, per }, q: `Bénéfice par action **${bpa} €**, PER du secteur **${per}**. Cours implicite ?`, a, unit: '€', e: `${bpa} × ${per} = ${a} €.` }; }),
  gen('ve', 'fin', 'actions', 3, () => { const m = ri(6, 12), eb = ri(50, 400, 10), dette = ri(100, 900, 50), a = m * eb - dette;
    return { p: { m, eb, dette }, q: `EBITDA **${eb} M€**, multiple VE/EBITDA **${m}**, dette nette **${dette} M€**. Valeur des fonds propres, en M€ ?`, a, unit: 'M€', e: `${m} × ${eb} − ${dette} = ${a} M€.` }; }),
  gen('wacc', 'fin', 'actions', 4, () => { const E = ri(40, 80, 10), ke = ri(8, 14), kd = ri(3, 7), t = 25, a = E / 100 * ke + (100 - E) / 100 * kd * (1 - t / 100);
    return { p: { E, ke, kd, t }, q: `Fonds propres **${E} %** à **${ke} %**, dette **${100 - E} %** à **${kd} %** avant impôt, impôt **${t} %**. WACC, en % ?`, a, tol: 0.03, unit: '%', e: `${E} % × ${ke} + ${100 - E} % × ${kd} × 0,75 = ${f(a)} %.` }; }),
  gen('mid', 'fin', 'marches', 2, () => { const mid = ri(20, 200, 5), s = ri(1, 9) / 10, bid = mid - s / 2, ask = mid + s / 2, a = s / mid * 1e4;
    return { p: { bid, ask }, q: `Cotation **${f(bid)} / ${f(ask)}**. Spread en bps du mid ?`, a, tol: 0.5, unit: 'bps', e: `${f(s)} / ${mid} × 10 000 = ${f(a, 1)} bps.` }; }),
  gen('levier', 'fin', 'risque', 3, () => { const L = ri(2, 10), x = pick([-8, -5, -3, -2, 2, 3, 5]), a = L * x;
    return { p: { L, x }, q: `Levier **${L}** sur un actif qui fait **${x > 0 ? '+' : ''}${x} %**. Performance de tes fonds propres, en % (avec le signe) ?`, a, unit: '%', e: `${L} × ${x} % = ${a} % (hors financement).` }; }),
  gen('var10', 'fin', 'risque', 4, () => { const v = ri(1, 9) / 2, n = pick([4, 9, 10, 25, 100]), a = v * Math.sqrt(n);
    return { p: { v, n }, q: `VaR à 1 jour de **${f(v)} M€** (rendements indépendants). VaR à **${n} jours**, en M€ ?`, a, tol: 0.05, unit: 'M€', e: `${f(v)} × √${n} = ${f(a)} M€.` }; }),
  gen('sharpe', 'fin', 'ptf', 3, () => { const rm = ri(1, 3) / 10, s = ri(6, 20) / 10, a = (rm * 252) / (s * Math.sqrt(252));
    return { p: { rm, s }, q: `Rendement moyen **${f(rm)} %** par jour, volatilité **${f(s)} %** par jour, taux nul. Sharpe annualisé (252 j) ?`, a, tol: 0.05, unit: '', e: `${f(rm)} / ${f(s)} × √252 = ${f(a)}.` }; }),
  gen('beta', 'fin', 'ptf', 4, () => { const rho = ri(3, 9) / 10, sa = ri(15, 45, 5), sm = pick([10, 15, 20]), a = rho * sa / sm;
    return { p: { rho, sa, sm }, q: `Corrélation au marché **${f(rho)}**, volatilité du titre **${sa} %**, du marché **${sm} %**. Bêta ?`, a, unit: '', e: `${f(rho)} × ${sa} / ${sm} = ${f(a)}.` }; }),
  gen('spreadcds', 'fin', 'credit', 4, () => { const pd = ri(1, 8) / 2, R = pick([20, 40, 60]), a = pd * (100 - R);
    return { p: { pd, R }, q: `Probabilité de défaut annuelle **${f(pd)} %**, recouvrement **${R} %**. Spread approximatif, en bps ?`, a, tol: 1, unit: 'bps', e: `${f(pd)} % × (1 − ${R} %) = ${f(a)} bps.` }; }),
  gen('tranche', 'fin', 'credit', 5, () => { const att = pick([3, 5, 7]), det = att + pick([5, 7, 10]), perte = ri(1, det + 3), a = 100 * Math.min(Math.max(perte - att, 0), det - att) / (det - att);
    return { p: { att, det, perte }, q: `Tranche **${att} % – ${det} %** d'un portefeuille titrisé. Le portefeuille perd **${perte} %**. Quelle part de la tranche est perdue, en % ?`, a, tol: 0.5, unit: '%', e: `min(max(${perte} − ${att}, 0), ${det - att}) / ${det - att} = ${f(a, 1)} %.` }; }),
  gen('fx', 'fin', 'change', 3, () => { const s = pick([1.05, 1.08, 1.1, 1.15, 1.2]), n = ri(1, 20), a = n * 1e6 / s / 1000;
    return { p: { s, n }, q: `EUR/USD = **${f(s)}**. Tu reçois **${n} M$**. Combien en milliers d'euros ?`, a, tol: 1, unit: 'k€', e: `${n} 000 000 / ${f(s)} = ${f(a, 0)} k€.` }; }),
  gen('straddle', 'fin', 'strategies', 4, () => { const K = ri(80, 120, 5), c = ri(3, 9), p = ri(2, 8), S = K + pick([-25, -15, -5, 0, 5, 15, 25]), a = Math.abs(S - K) - c - p;
    return { p: { K, c, pp: p, S }, q: `Achat d'un straddle : strike **${K}**, call **${c} €**, put **${p} €**. P&L à l'échéance si le cours vaut **${S}** ?`, a, unit: '€', e: `|${S} − ${K}| − ${c} − ${p} = ${a} €.` }; }),
  gen('bull', 'fin', 'strategies', 4, () => { const K1 = ri(80, 100, 5), w = pick([5, 10, 20]), cout = ri(1, w - 2), S = K1 + ri(-10, w + 10), a = Math.min(Math.max(S - K1, 0), w) - cout;
    return { p: { K1, w, cout, S }, q: `Bull spread **${K1} / ${K1 + w}** payé **${cout} €**. P&L à l'échéance si le cours vaut **${S}** ?`, a, unit: '€', e: `min(max(${S} − ${K1}, 0), ${w}) − ${cout} = ${a} €.` }; }),
  gen('parite', 'fin', 'options', 5, () => { const S = ri(80, 120), K = ri(80, 120, 5), r = ri(1, 6), c = ri(8, 25) + Math.max(S - K, 0), a = c - S + K / (1 + r / 100);
    return { p: { S, K, r, c }, q: `Call à **${c} €**, sous-jacent **${S}**, strike **${K}**, taux **${r} %** (actualisation annuelle), 1 an. Prix du put ?`, a, tol: 0.05, unit: '€', e: `P = C − S + K/(1+r) = ${f(a)} €.` }; }),
  gen('delta', 'fin', 'greeks', 3, () => { const d = ri(2, 8) / 10, dS = pick([-3, -2, -1, 1, 2, 3]), n = ri(1, 20) * 100, a = d * dS * n;
    return { p: { d, dS, n }, q: `Tu détiens **${n} calls** de delta **${f(d)}**. Le sous-jacent bouge de **${dS > 0 ? '+' : ''}${dS} €**. P&L au premier ordre ?`, a, tol: 0.5, unit: '€', e: `${n} × ${f(d)} × ${dS} = ${f(a)} €.` }; }),
  gen('gamma', 'fin', 'greeks', 5, () => { const G = ri(2, 8) / 100, dS = pick([2, 3, 4, 5]), n = ri(1, 10) * 1000, a = 0.5 * G * dS * dS * n;
    return { p: { G, dS, n }, q: `Position delta couverte, **long ${f(n)} options** de gamma **${f(G)}**. Le sous-jacent bouge de **${dS} €**. Gain de convexité ?`, a, tol: 1, unit: '€', e: `½ × ${f(G)} × ${dS}² × ${f(n)} = ${f(a)} €.` }; }),
  gen('volj', 'fin', 'risque', 3, () => { const s = pick([16, 20, 24, 32, 40, 48]), a = s / Math.sqrt(252);
    return { p: { s }, q: `Volatilité annuelle **${s} %**. Mouvement quotidien typique, en % ?`, a, tol: 0.1, unit: '%', e: `${s} / √252 ≈ ${s} / 16 = ${f(a)} %.` }; }),
];
