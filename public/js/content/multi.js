// Calculs à plusieurs étapes. k et p servent à la vérification indépendante en Python (tests/check.py).
import { Phi, marginPath, hedge } from './deriv.js';

const ri = (a, b, step = 1) => a + step * Math.floor(Math.random() * (Math.floor((b - a) / step) + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
const f = (x, n = 2) => Number(x.toFixed(n)).toLocaleString('fr-FR', { maximumFractionDigits: n });
const ex = Math.exp;
const step = (q, a, unit, tol, e) => ({ q, a, unit, tol, e });
const multi = (u, d, k, p, q, steps) => ({ type: 'multi', dom: 'fin', u, d, k, p, q, steps, id: 'gen' });

export const MULTI_GEN = [
  () => {
    let p, j;
    do {
      const Q = pick([100, 500, 1000]), IM = Q * pick([5, 6]), F0 = ri(60, 120, 5), closes = [];
      for (let i = 0, c = F0; i < 3; i++) closes.push(c = Math.round((c + ri(-12, 8) / 10) * 10) / 10);
      p = { s: pick([1, -1]), n: ri(2, 6), Q, F0, IM, MM: IM * .75, closes };
      j = marginPath(p);
    } while (j.filter(d => d.appel > 0).length !== 1);
    const call = j.find(d => d.appel > 0), k = j.indexOf(call);
    return multi('d_marge', 4, 'm_margin', p,
      `**${p.s > 0 ? 'Long' : 'Short'} ${p.n} contrats** de **${f(p.Q)} unités** à **${f(p.F0)} €**. Par contrat : marge initiale **${f(p.IM)} €**, maintenance **${f(p.MM)} €**. Clôtures : **${p.closes.map(c => f(c)).join(' €, ')} €**.`, [
      step('Solde du compte le premier soir ?', j[0].apres, '€', .5, `${f(p.n * p.IM)} ${j[0].gain >= 0 ? '+' : '−'} ${f(Math.abs(j[0].gain))}${j[0].appel ? ` puis appel de ${f(j[0].appel)}` : ''}`),
      step("Montant de l'unique appel de marge des trois soirs ?", call.appel, '€', .5, `Soir ${k + 1} : solde ${f(call.avant)} sous ${f(p.n * p.MM)}, on remonte à ${f(p.n * p.IM)}.`),
      step('Solde après le troisième soir ?', j[2].apres, '€', .5, `Gain ou perte cumulé, plus l'appel versé.`)]);
  },
  () => {
    const rho = pick([.7, .75, .8, .85, .9]), sF = ri(60, 95) / 100, sS = ri(40, 90) / 100, Qc = pick([1000, 5000, 42000]), Qa = ri(20, 60) * Qc + ri(1, 9) * Qc / 10, h = hedge(rho, sS, sF, Qa, Qc);
    return multi('d_couv', 4, 'm_hedge', { rho, sS, sF, Qa, Qc },
      `Tu couvres **${f(Qa)}** unités avec des futures de **${f(Qc)}**. σ_S = **${f(sS)}**, σ_F = **${f(sF)}**, ρ = **${f(rho)}**.`, [
      step('Ratio de couverture optimal h* (3 décimales) ?', h.h, '', .002, `${f(rho)} × ${f(sS)} / ${f(sF)} = ${f(h.h, 3)}`),
      step("Nombre de contrats (à l'entier) ?", h.n, 'contrats', .51, `${f(h.h, 3)} × ${f(Qa)} / ${f(Qc)} = ${f(h.n, 1)}`),
      step('Part de la variance éliminée, en % ?', h.variance * 100, '%', .6, `ρ² = ${f(h.variance * 100)} %`)]);
  },
  () => {
    const S = ri(60, 120, 10), u = pick([1.1, 1.15, 1.2]), d = pick([.8, .85, .9]), r = ri(2, 6), T = pick([.5, 1]), K = S;
    const pr = (ex(r / 100 * T) - d) / (u - d), cu = S * u - K, c = ex(-r / 100 * T) * pr * cu, delta = cu / (S * u - S * d);
    return multi('d_arbre', 4, 'm_tree', { S, u, d, r, T, K },
      `Arbre à un pas : S = **${S} €**, u = **${f(u)}**, d = **${f(d)}**, r = **${r} %** continu, échéance **${f(T)} an**. Call européen de strike **${K} €**.`, [
      step('Probabilité risque neutre de hausse (3 décimales) ?', pr, '', .003, `(e^(rT) − d)/(u − d) = ${f(pr, 3)}`),
      step('Prix du call, en € ?', c, '€', .05, `e^(−rT) × ${f(pr, 3)} × ${f(cu)} = ${f(c)}`),
      step('Delta du call (3 décimales) ?', delta, '', .003, `${f(cu)} / ${f(S * u - S * d)} = ${f(delta, 3)}`)]);
  },
  () => {
    const S = ri(60, 140, 5), D = ri(2, 5), r = ri(3, 6), I = D * ex(-r / 100 * .5), F = (S - I) * ex(r / 100), Fm = Math.round(F) + pick([-4, -3, 3, 4]);
    return multi('d_portage', 5, 'm_forward', { S, D, r, Fm },
      `Action à **${S} €** versant **${D} €** de dividende dans 6 mois. r = **${r} %** continu. Le forward 1 an cote **${Fm} €**.`, [
      step('Valeur actuelle du dividende, en € ?', I, '€', .02, `${D}·e^(−${f(r / 200, 3)}) = ${f(I, 3)}`),
      step('Prix forward théorique, en € ?', F, '€', .06, `(${S} − ${f(I, 3)})·e^(${f(r / 100)}) = ${f(F)}`),
      step("Profit d'arbitrage à l'échéance, par action, en € ?", Math.abs(Fm - F), '€', .08, `Le terme est trop ${Fm > F ? 'cher : achète comptant à crédit, vends à terme' : 'bas : vends l’action, place, achète à terme'}. |${Fm} − ${f(F)}| = ${f(Math.abs(Fm - F))}`)]);
  },
  () => {
    const S = ri(80, 120, 5), K = ri(80, 120, 5), r = ri(2, 6), s = pick([20, 25, 30]), T = pick([.25, .5, 1]);
    const d1 = (Math.log(S / K) + (r / 100 + (s / 100) ** 2 / 2) * T) / (s / 100 * Math.sqrt(T)), d2 = d1 - s / 100 * Math.sqrt(T);
    const N1 = Math.round(Phi(d1) * 1e4) / 1e4, N2 = Math.round(Phi(d2) * 1e4) / 1e4, c = S * N1 - K * ex(-r / 100 * T) * N2;
    return multi('d_bs', 5, 'm_bs', { S, K, r, s, T },
      `Call européen : S = **${S}**, K = **${K}**, r = **${r} %**, σ = **${s} %**, T = **${f(T)} an**, sans dividende.`, [
      step('d1 (3 décimales) ?', d1, '', .006, `[ln(S/K) + (r + σ²/2)T] / (σ√T) = ${f(d1, 3)}`),
      step('d2 (3 décimales) ?', d2, '', .006, `d1 − σ√T = ${f(d2, 3)}`),
      step(`On donne N(d1) = ${f(N1, 4)} et N(d2) = ${f(N2, 4)}. Prix du call, en € ?`, c, '€', .06, `S·N(d1) − K·e^(−rT)·N(d2) = ${f(c)}`)]);
  },
  () => {
    const c = ri(3, 7), y = ri(2, 8), dy = pick([-50, 50, 100]);
    const P = c / (1 + y / 100) + (100 + c) / (1 + y / 100) ** 2, D = (c / (1 + y / 100) + 2 * (100 + c) / (1 + y / 100) ** 2) / P, Dm = D / (1 + y / 100), var_ = -Dm * dy / 100;
    return multi('d_duration', 4, 'm_bond', { c, y, dy },
      `Obligation 2 ans, nominal 100, coupon annuel **${c} %**, rendement **${y} %**.`, [
      step('Prix ?', P, '', .03, `${c}/${f(1 + y / 100)} + ${100 + c}/${f(1 + y / 100)}² = ${f(P)}`),
      step('Duration de Macaulay, en années (3 décimales) ?', D, 'ans', .005, `(1 × VA₁ + 2 × VA₂) / P = ${f(D, 3)}`),
      step(`Variation approchée du prix, en %, si le taux bouge de ${dy > 0 ? '+' : ''}${dy} bps (avec le signe) ?`, var_, '%', .02, `−D/(1+y) × Δy = ${f(var_)} %`)]);
  },
  () => {
    const fa = ri(3, 5), dFix = ri(12, 20) / 10, dVar = ri(3, 8) / 10, fee = pick([.1, .2]), fb = Math.round((fa + dFix) * 10) / 10;
    const gain = dFix - dVar, each = (gain - fee) / 2, taux = fb - each;
    return multi('d_swap', 5, 'm_swap', { fa, fb, dVar, fee },
      `A emprunte à **${fa} %** fixe ou Euribor + 0 %. B à **${f(fb)} %** fixe ou Euribor + **${f(dVar)} %**. A veut du variable, B du fixe. La banque prend **${f(fee)} %**, le reste est partagé à parts égales.`, [
      step('Gain total du montage, en % ?', gain, '%', .006, `(${f(fb)} − ${fa}) − ${f(dVar)} = ${f(gain)} %`),
      step('Gain de chaque entreprise, en % ?', each, '%', .006, `(${f(gain)} − ${f(fee)}) / 2 = ${f(each)} %`),
      step('Taux fixe net payé par B, en % ?', taux, '%', .006, `${f(fb)} − ${f(each)} = ${f(taux)} %`)]);
  },
  () => {
    const K1 = ri(80, 100, 5), K2 = K1 + pick([10, 20]), c1 = ri(8, 12), c2 = c1 - ri(2, 7), net = c1 - c2;
    return multi('d_strat', 3, 'm_spread', { K1, K2, c1, c2 },
      `Bull spread : tu achètes le call **${K1}** à **${c1} €** et tu vends le call **${K2}** à **${c2} €**.`, [
      step('Coût net du montage, en € ?', net, '€', .01, `${c1} − ${c2} = ${net} €`),
      step("Gain maximal à l'échéance, en € ?", K2 - K1 - net, '€', .01, `(${K2} − ${K1}) − ${net} = ${K2 - K1 - net} €`),
      step('Point mort, en € ?', K1 + net, '€', .01, `${K1} + ${net} = ${K1 + net} €`)]);
  },
  () => {
    const n = ri(2, 20) * 100, d0 = ri(3, 6) / 10, d1 = Math.round((d0 + ri(1, 3) / 10) * 10) / 10;
    return multi('d_greeks', 3, 'm_hedgedelta', { n, d0, d1 },
      `Tu as vendu **${f(n)} calls** de delta **${f(d0)}** (quotité 1) et tu veux rester delta-neutre.`, [
      step("Combien d'actions acheter au départ ?", n * d0, 'actions', .5, `${f(n)} × ${f(d0)} = ${f(n * d0)}`),
      step(`Le cours monte, le delta passe à ${f(d1)}. Combien d'actions acheter en plus ?`, n * (d1 - d0), 'actions', .5, `${f(n)} × (${f(d1)} − ${f(d0)}) = ${f(n * (d1 - d0))}`),
      step('Avec ce delta, le cours monte encore de 1 €. Gain sur tes actions, en € ?', n * d1, '€', .5, `${f(n * d1)} actions × 1 € = ${f(n * d1)} €`)]);
  },
];

export const multiItem = (filter = () => true) => {
  const order = MULTI_GEN.map(g => [Math.random(), g]).sort((a, b) => a[0] - b[0]);
  for (const [, g] of order) { const it = g(); if (filter(it)) return it; }
  return null;
};
