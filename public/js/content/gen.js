// Questions générées à l'infini (réponses numériques calculées)
const ri = (a, b, step = 1) => a + step * Math.floor(Math.random() * (Math.floor((b - a) / step) + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
const f = (x, n = 2) => Number(x.toFixed(n)).toLocaleString('fr-FR', { maximumFractionDigits: n });
const num = (dom, u, d, q, a, tol, unit, e) => ({ type: 'num', dom, u, d, q, a, tol, unit, e, id: 'gen' });

export const GENERATORS = [
  () => { const c = ri(100, 5000, 100), r = ri(2, 10), n = ri(2, 5), a = c * (1 + r / 100) ** n;
    return num('fin', 'taux', 2, `Tu places **${f(c)} €** à **${r} %** pendant **${n} ans** (intérêts composés). Valeur finale ?`, a, a * 0.005, '€', `${f(c)} × ${f(1 + r / 100)}^${n} = ${f(a)} €`); },
  () => { const F = ri(500, 5000, 100), r = ri(2, 10), n = ri(2, 6), a = F / (1 + r / 100) ** n;
    return num('fin', 'taux', 3, `Valeur actuelle de **${f(F)} €** reçus dans **${n} ans**, au taux de **${r} %** ?`, a, a * 0.01, '€', `${f(F)} / ${f(1 + r / 100)}^${n} = ${f(a)} €`); },
  () => { const x = ri(5, 95, 5);
    return num('fin', 'taux', 1, `**${x} bps**, ça fait combien en % ?`, x / 100, 0.0001, '%', `100 bps = 1 %, donc ${x} bps = ${f(x / 100)} %`); },
  () => { const c = ri(2, 7), y = c + pick([-2, -1, 1, 2]), n = ri(2, 4); let p = 0; for (let t = 1; t <= n; t++) p += c / (1 + y / 100) ** t; p += 100 / (1 + y / 100) ** n;
    return num('fin', 'oblig', 4, `Obligation de nominal 100, coupon annuel **${c} %**, **${n} ans**, rendement **${y} %**. Prix ?`, p, 0.3, '', `Flux actualisés à ${y} % : ${f(p)}`); },
  () => { const D = ri(2, 9), dy = pick([-100, -50, -25, 25, 50, 100]), a = -D * dy / 100;
    return num('fin', 'oblig', 4, `Duration modifiée **${D}**. Les taux varient de **${dy > 0 ? '+' : ''}${dy} bps**. Variation de prix approximative, en % (avec le signe) ?`, a, 0.01, '%', `−${D} × ${f(dy / 100)} % = ${f(a)} %`); },
  () => { const S = ri(50, 200, 5), r = ri(2, 8), a = S * (1 + r / 100);
    return num('fin', 'forward', 3, `Action sans dividende à **${S} €**, taux **${r} %**. Prix forward à 1 an ?`, a, 0.05, '€', `${S} × ${f(1 + r / 100)} = ${f(a)} €`); },
  () => { const K = ri(80, 120, 5), S = ri(60, 140, 5), call = Math.random() < .5, a = Math.max(call ? S - K : K - S, 0);
    return num('fin', 'options', 2, `Payoff à l'échéance d'un **${call ? 'call' : 'put'}** de strike **${K}** si le sous-jacent vaut **${S}** ?`, a, 0.001, '€', `max(${call ? `${S} − ${K}` : `${K} − ${S}`}, 0) = ${a}`); },
  () => { const K = ri(80, 120, 5), pr = ri(2, 12), call = Math.random() < .5, a = call ? K + pr : K - pr;
    return num('fin', 'options', 3, `Tu achètes un **${call ? 'call' : 'put'}** strike **${K}** pour **${pr} €**. Point mort à l'échéance ?`, a, 0.001, '€', `${K} ${call ? '+' : '−'} ${pr} = ${a}`); },
  () => { const P = ri(3, 10), S = 100, K = 100, r = 5, a = P + S - K / (1 + r / 100);
    return num('fin', 'options', 5, `S = 100, K = 100, taux 5 % (actualisation annuelle), 1 an. Le put vaut **${P} €**. Prix du call (parité) ?`, a, 0.05, '€', `C = P + S − K/(1+r) = ${P} + 100 − 95,24 = ${f(a)}`); },
  () => { const d = ri(2, 8) / 10, n = ri(100, 1000, 100), a = Math.round(d * n);
    return num('fin', 'greeks', 4, `Tu es vendeur de **${n} calls** de delta **${f(d)}** (quotité 1). Combien d'actions acheter pour être delta-neutre ?`, a, 0.001, 'actions', `${n} × ${f(d)} = ${a}`); },
  () => { const rf = ri(1, 4), rm = ri(6, 11), b = ri(5, 18) / 10, a = rf + b * (rm - rf);
    return num('fin', 'ptf', 3, `rf = **${rf} %**, rendement de marché **${rm} %**, bêta **${f(b)}**. Rendement attendu (MEDAF), en % ?`, a, 0.01, '%', `${rf} + ${f(b)} × (${rm} − ${rf}) = ${f(a)} %`); },
  () => { const D = ri(2, 6), k = ri(7, 12), g = ri(1, 4), a = D / ((k - g) / 100);
    return num('fin', 'actions', 3, `Dividende attendu **${D} €**, coût des fonds propres **${k} %**, croissance **${g} %**. Prix (Gordon) ?`, a, a * 0.005, '€', `${D} / (${k} % − ${g} %) = ${f(a)} €`); },
  () => { const s = pick([0.5, 1, 1.5, 2, 3]), a = s * Math.sqrt(252);
    return num('fin', 'risque', 4, `Volatilité journalière **${f(s)} %**. Volatilité annualisée (252 j), en % ?`, a, 0.4, '%', `${f(s)} × √252 ≈ ${f(a, 1)} %`); },
  () => { const g = ri(5, 30), p = ri(2, 6) / 10, l = ri(2, 10), a = p * g - (1 - p) * l;
    return num('quant', 'proba', 2, `Tu gagnes **${g} €** avec proba **${f(p)}**, sinon tu perds **${l} €**. Espérance ?`, a, 0.01, '€', `${f(p)}×${g} − ${f(1 - p)}×${l} = ${f(a)} €`); },
  () => { const n = ri(2, 4), a = 100 * (1 - 0.5 ** n);
    return num('quant', 'proba', 3, `Probabilité (en %) d'obtenir **au moins un pile** en **${n}** lancers ?`, a, 0.1, '%', `1 − (1/2)^${n} = ${f(a, 2)} %`); },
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
  for (let i = 0; i < 60; i++) { const it = pick(GENERATORS)(); if (filterFn(it)) return it; }
  return null;
};
