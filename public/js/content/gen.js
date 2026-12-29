// Questions générées à l'infini (réponses numériques calculées)
import { DERIV_GEN } from './deriv.js';
import { ECONO_GEN } from './econo.js';
import { MACRO_GEN } from './macro.js';
import { PLUS_GEN } from './plus_gen.js';
const ri = (a, b, step = 1) => a + step * Math.floor(Math.random() * (Math.floor((b - a) / step) + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
const f = (x, n = 2) => Number(x.toFixed(n)).toLocaleString('fr-FR', { maximumFractionDigits: n });
const num = (dom, u, d, q, a, tol, unit, e) => ({ type: 'num', dom, u, d, q, a, tol, unit, e, id: 'gen' });
// tete : faisable de tête, ou calculatrice
const tete = (v, it) => ({ ...it, tete: v });

export const GENERATORS = [
  ...DERIV_GEN,
  ...ECONO_GEN,
  ...MACRO_GEN,
  ...PLUS_GEN,
  () => { const c = ri(100, 5000, 100), r = ri(2, 10), n = ri(2, 5), a = c * (1 + r / 100) ** n;
    return tete(false, num('fin', 'taux', 2, `Tu places **${f(c)} €** à **${r} %** pendant **${n} ans** (intérêts composés). Valeur finale ?`, a, a * 0.005, '€', `${f(c)} × ${f(1 + r / 100)}^${n} = ${f(a)} €`)); },
  () => { const F = ri(500, 5000, 100), r = ri(2, 10), n = ri(2, 6), a = F / (1 + r / 100) ** n;
    return tete(false, num('fin', 'taux', 3, `Valeur actuelle de **${f(F)} €** reçus dans **${n} ans**, au taux de **${r} %** ?`, a, a * 0.01, '€', `${f(F)} / ${f(1 + r / 100)}^${n} = ${f(a)} €`)); },
  () => { const x = ri(5, 95, 5);
    return tete(true, num('fin', 'taux', 1, `**${x} bps**, ça fait combien en % ?`, x / 100, 0.0001, '%', `100 bps = 1 %, donc ${x} bps = ${f(x / 100)} %`)); },
  () => { const c = ri(2, 7), y = c + pick([-2, -1, 1, 2]), n = ri(2, 4); let p = 0; for (let t = 1; t <= n; t++) p += c / (1 + y / 100) ** t; p += 100 / (1 + y / 100) ** n;
    return tete(false, num('fin', 'oblig', 4, `Obligation de nominal 100, coupon annuel **${c} %**, **${n} ans**, rendement **${y} %**. Prix ?`, p, 0.3, '', `Flux actualisés à ${y} % : ${f(p)}`)); },
  () => { const D = ri(2, 9), dy = pick([-100, -50, -25, 25, 50, 100]), a = -D * dy / 100;
    return tete(true, num('fin', 'oblig', 4, `Duration modifiée **${D}**. Les taux varient de **${dy > 0 ? '+' : ''}${dy} bps**. Variation de prix approximative, en % (avec le signe) ?`, a, 0.01, '%', `−${D} × ${f(dy / 100)} % = ${f(a)} %`)); },
  () => { const S = ri(50, 200, 5), r = ri(2, 8), a = S * (1 + r / 100);
    return tete(true, num('fin', 'forward', 3, `Action sans dividende à **${S} €**, taux **${r} %**. Prix forward à 1 an ?`, a, 0.05, '€', `${S} × ${f(1 + r / 100)} = ${f(a)} €`)); },
  () => { const K = ri(80, 120, 5), S = ri(60, 140, 5), call = Math.random() < .5, a = Math.max(call ? S - K : K - S, 0);
    return tete(true, num('fin', 'options', 2, `Payoff à l'échéance d'un **${call ? 'call' : 'put'}** de strike **${K}** si le sous-jacent vaut **${S}** ?`, a, 0.001, '€', `max(${call ? `${S} − ${K}` : `${K} − ${S}`}, 0) = ${a}`)); },
  () => { const K = ri(80, 120, 5), pr = ri(2, 12), call = Math.random() < .5, a = call ? K + pr : K - pr;
    return tete(true, num('fin', 'options', 3, `Tu achètes un **${call ? 'call' : 'put'}** strike **${K}** pour **${pr} €**. Point mort à l'échéance ?`, a, 0.001, '€', `${K} ${call ? '+' : '−'} ${pr} = ${a}`)); },
  () => { const P = ri(3, 10), S = 100, K = 100, r = 5, a = P + S - K / (1 + r / 100);
    return tete(false, num('fin', 'options', 5, `S = 100, K = 100, taux 5 % (actualisation annuelle), 1 an. Le put vaut **${P} €**. Prix du call (parité) ?`, a, 0.05, '€', `C = P + S − K/(1+r) = ${P} + 100 − 95,24 = ${f(a)}`)); },
  () => { const d = ri(2, 8) / 10, n = ri(100, 1000, 100), a = Math.round(d * n);
    return tete(true, num('fin', 'greeks', 4, `Tu es vendeur de **${n} calls** de delta **${f(d)}** (quotité 1). Combien d'actions acheter pour être delta-neutre ?`, a, 0.001, 'actions', `${n} × ${f(d)} = ${a}`)); },
  () => { const rf = ri(1, 4), rm = ri(6, 11), b = ri(5, 18) / 10, a = rf + b * (rm - rf);
    return tete(true, num('fin', 'ptf', 3, `rf = **${rf} %**, rendement de marché **${rm} %**, bêta **${f(b)}**. Rendement attendu (MEDAF), en % ?`, a, 0.01, '%', `${rf} + ${f(b)} × (${rm} − ${rf}) = ${f(a)} %`)); },
  () => { const D = ri(2, 6), k = ri(7, 12), g = ri(1, 4), a = D / ((k - g) / 100);
    return tete([4, 5, 8, 10].includes(k - g), num('fin', 'actions', 3, `Dividende attendu **${D} €**, coût des fonds propres **${k} %**, croissance **${g} %**. Prix (Gordon) ?`, a, a * 0.005, '€', `${D} / (${k} % − ${g} %) = ${f(a)} €`)); },
  () => { const s = pick([0.5, 1, 1.5, 2, 3]), a = s * Math.sqrt(252);
    return tete(true, num('fin', 'risque', 4, `Volatilité journalière **${f(s)} %**. Volatilité annualisée (252 j), en % ?`, a, 0.4, '%', `${f(s)} × √252 ≈ ${f(a, 1)} %`)); },
  () => { const g = ri(5, 30), p = ri(2, 6) / 10, l = ri(2, 10), a = p * g - (1 - p) * l;
    return tete(true, num('quant', 'proba', 2, `Tu gagnes **${g} €** avec proba **${f(p)}**, sinon tu perds **${l} €**. Espérance ?`, a, 0.01, '€', `${f(p)}×${g} − ${f(1 - p)}×${l} = ${f(a)} €`)); },
  () => { const n = ri(2, 4), a = 100 * (1 - 0.5 ** n);
    return tete(true, num('quant', 'proba', 3, `Probabilité (en %) d'obtenir **au moins un pile** en **${n}** lancers ?`, a, 0.1, '%', `1 − (1/2)^${n} = ${f(a, 2)} %`)); },
  () => { const C = ri(5, 40, 5) * 10, r = ri(2, 9), n = ri(3, 8), a = C * (1 - (1 + r / 100) ** -n) / (r / 100);
    return tete(false, num('fin', 'taux', 4, `Rente de **${f(C)} €** par an pendant **${n} ans**, taux **${r} %**. Valeur actuelle ?`, a, a * 0.005, '€', `${C} × (1 − ${f(1 + r / 100)}^−${n}) / ${f(r / 100)} = ${f(a)} €`)); },
  () => { const s1 = ri(1, 4), s2 = s1 + pick([0.5, 1, 1.5, -0.5]), a = ((1 + s2 / 100) ** 2 / (1 + s1 / 100) - 1) * 100;
    return tete(true, num('fin', 'courbe', 4, `Taux spot 1 an **${f(s1)} %**, 2 ans **${f(s2)} %**. Taux forward 1 an dans 1 an, en % ?`, a, 0.06, '%', `(1 + ${f(s2)} %)² / (1 + ${f(s1)} %) − 1 = ${f(a)} %`)); },
  () => { const R = ri(6, 18), rf = ri(1, 4), s = ri(8, 25), a = (R - rf) / s;
    return tete([10, 16, 20, 25].includes(s), num('fin', 'ptf', 2, `Rendement **${R} %**, taux sans risque **${rf} %**, volatilité **${s} %**. Ratio de Sharpe ?`, a, 0.01, '', `(${R} − ${rf}) / ${s} = ${f(a)}`)); },
  () => { const a1 = ri(10, 30, 2), a2 = ri(10, 30, 2), rho = pick([-0.5, 0, 0.5]), a = 0.5 * Math.sqrt(a1 * a1 + a2 * a2 + 2 * rho * a1 * a2);
    return tete(false, num('fin', 'ptf', 5, `Portefeuille 50/50 : volatilités **${a1} %** et **${a2} %**, corrélation **${f(rho)}**. Volatilité du portefeuille, en % ?`, a, 0.1, '%', `0,5 × √(${a1}² + ${a2}² + 2 × ${f(rho)} × ${a1} × ${a2}) = ${f(a)} %`)); },
  () => { const pd = ri(1, 6), lgd = ri(4, 8) * 10, ead = ri(1, 20), a = pd / 100 * lgd / 100 * ead * 1000;
    return tete(true, num('fin', 'credit', 3, `PD **${pd} %**, LGD **${lgd} %**, exposition **${ead} M€**. Perte attendue, en milliers d'euros ?`, a, 0.5, 'k€', `${pd} % × ${lgd} % × ${ead} M€ = ${f(a)} k€`)); },
  () => { const N = ri(5, 50, 5), fix = ri(20, 40) / 10, v = fix + pick([-1.2, -0.5, 0.4, 0.9, 1.5]), a = N * (v - fix) * 10;
    return tete(true, num('fin', 'credit', 4, `Swap de **${N} M€** : tu paies le fixe **${f(fix)} %**, tu reçois le variable **${f(v)} %**. Flux net annuel en k€ (négatif si tu paies) ?`, a, 0.5, 'k€', `${N} M€ × (${f(v)} − ${f(fix)}) % = ${f(a)} k€`)); },
  () => { const S = pick([1.05, 1.08, 1.1, 1.2]), rq = ri(2, 6), rb = ri(1, 5), a = S * (1 + rq / 100) / (1 + rb / 100);
    return tete(false, num('fin', 'change', 4, `EUR/USD au comptant **${f(S)}**, taux USD **${rq} %**, taux EUR **${rb} %**. Cours à terme 1 an (4 décimales) ?`, a, 0.0015, '', `${f(S)} × ${f(1 + rq / 100)} / ${f(1 + rb / 100)} = ${f(a, 4)}`)); },
  () => { const p0 = ri(20, 80, 5), bps = ri(4, 30), q = ri(5, 50, 5) * 1000, a = bps;
    return tete(true, num('fin', 'micro', 3, `Prix d'arrivée **${p0} €**, prix moyen obtenu **${f(p0 * (1 + bps / 1e4), 4)} €** pour **${f(q)}** titres achetés. Surcoût en bps ?`, a, 0.2, 'bps', `(prix obtenu / ${p0} − 1) × 10 000 = ${bps} bps`)); },
  () => { const q1 = ri(1, 5) * 100, q2 = ri(1, 5) * 100, p1 = ri(20, 60), p2 = p1 + ri(1, 5), a = (q1 * p1 + q2 * p2) / (q1 + q2);
    return tete([200, 400, 500, 800, 1000].includes(q1 + q2), num('fin', 'micro', 2, `Échanges : **${q1}** titres à **${p1} €** puis **${q2}** à **${p2} €**. VWAP ?`, a, 0.01, '€', `(${q1}×${p1} + ${q2}×${p2}) / ${q1 + q2} = ${f(a)} €`)); },
  () => { const V = ri(1, 20), s = pick([0.8, 1, 1.5, 2]), a = V * 1000 * s / 100 * 2.33;
    return tete(false, num('fin', 'risque', 4, `Portefeuille **${V} M€**, volatilité journalière **${f(s)} %**, loi normale. VaR 99 % à 1 jour, en k€ (quantile 2,33) ?`, a, a * 0.01, 'k€', `${V} M€ × ${f(s)} % × 2,33 = ${f(a, 0)} k€`)); },
  () => { const p = pick([55, 60, 65, 70, 75, 80]), b = pick([1, 2]), a = (p / 100 - (1 - p / 100) / b) * 100;
    return tete(true, num('quant', 'paris', 4, `Proba de gagner **${p} %**, gain de **${b} €** par euro misé. Fraction de Kelly, en % ?`, a, 0.6, '%', `${f(p / 100)} − ${f(1 - p / 100)} / ${b} = ${f(a)} %`)); },
  () => { const prev = pick([1, 2, 5]), se = pick([90, 95, 99]), fp = pick([2, 5, 10]), a = 100 * prev * se / (prev * se + (100 - prev) * fp);
    return tete(false, num('quant', 'proba', 5, `Fraude dans **${prev} %** des transactions. L'alarme détecte **${se} %** des fraudes et sonne à tort dans **${fp} %** des cas sains. Si elle sonne, proba de fraude, en % ?`, a, 0.6, '%', `${prev}×${se} / (${prev}×${se} + ${100 - prev}×${fp}) = ${f(a, 1)} %`)); },
];

export const MENTAL = level => {
  const k = Math.min(5, Math.max(1, level));
  const g = pick([
    () => { const p = pick(k < 3 ? [10, 25, 50] : [5, 15, 20, 35, 75]), b = ri(4, 40) * (k < 3 ? 20 : 40); return [`${p} % de ${b}`, b * p / 100]; },
    () => { const a = ri(6, 9 + k * 6), b = ri(3, 4 + k * 3); return [`${a} × ${b}`, a * b]; },
    () => { const p = ri(2, 20) * 10, x = pick([1, 2, 5, 10, -5, -10]); return [`${p} € ${x > 0 ? '+' : '−'} ${Math.abs(x)} %`, p * (1 + x / 100)]; },
    () => { const bp = ri(1, 40) * 5, n = pick([1, 10, 100]); return [`${bp} bps de ${n} M€ (en k€)`, bp * n / 10]; },
    () => { const a = ri(20, 90 + k * 60), b = ri(11, 40 + k * 40); return [`${a} + ${b} − ${Math.floor(b / 2)}`, a + b - Math.floor(b / 2)]; },
  ]);
  const [q, a] = g();
  return { q, a: Math.round(a * 100) / 100 };
};
export const generate = (filterFn) => {
  // on essaie chaque générateur dans un ordre aléatoire : une unité rare n'est jamais ratée
  const order = GENERATORS.map(g => [Math.random(), g]).sort((a, b) => a[0] - b[0]);
  for (const [, g] of order) { const it = g(); if (filterFn(it)) return it; }
  return null;
};
