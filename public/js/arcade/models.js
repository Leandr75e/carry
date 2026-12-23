// Logique pure des mini-jeux (sans DOM), testée dans tests/
import { N, leg, pnl } from '../options.js';

export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) >>> 0; let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const gauss = r => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r());
const pick = (r, a) => a[Math.floor(r() * a.length)];
const stars3 = (x, [one, two, three]) => x >= three ? 3 : x >= two ? 2 : x >= one ? 1 : 0;

/* ---------- Structureur : reproduire le profil demandé par un client ---------- */
const L = (t, q, K = 100) => ({ t, q, K });
export const CLIENTS = {
  1: [
    { who: 'Un assureur', brief: 'Je garde mes actions, mais je veux un plancher : sous 90, je ne veux plus rien perdre de plus.', sol: [L('stock', 1), L('put', 1, 90)], tip: 'Action + put : le « protective put ». Une assurance, payée par la prime.' },
    { who: 'Un family office', brief: 'J’ai les actions et je ne crois pas à une forte hausse. Je veux encaisser une prime en abandonnant ce qui dépasse 110.', sol: [L('stock', 1), L('call', -1, 110)], tip: 'Action − call : le « covered call ». On vend la hausse lointaine.' },
    { who: 'Un hedge fund', brief: 'Résultats demain. Ça va bouger fort, je ne sais pas dans quel sens.', sol: [L('call', 1), L('put', 1)], tip: 'Call + put au même strike : le straddle, un achat de volatilité.' },
  ],
  2: [
    { who: 'Un gérant', brief: 'Je vois une hausse modérée. Je veux gagner entre 100 et 115, payer moins cher qu’un call, et limiter ma perte.', sol: [L('call', 1, 100), L('call', -1, 115)], tip: 'Bull spread : vendre le call du haut finance une partie de celui du bas.' },
    { who: 'Un dirigeant actionnaire', brief: 'Mes titres : plancher à 90, et j’accepte un plafond à 110 pour réduire le coût.', sol: [L('stock', 1), L('put', 1, 90), L('call', -1, 110)], tip: 'Collar : la vente du call paie (presque) le put.' },
    { who: 'Le desk volatilité', brief: 'Il ne va rien se passer. On veut encaisser des primes tant que ça reste entre 85 et 115.', sol: [L('put', -1, 85), L('call', -1, 115)], tip: 'Vente de strangle : gain limité, perte illimitée. Surveille le gamma.' },
  ],
  3: [
    { who: 'Un client exigeant', brief: 'Gain maximal si l’action finit pile à 100, rien de grave si elle part loin. Butées à 90 et 110.', sol: [L('call', 1, 90), L('call', -2, 100), L('call', 1, 110)], tip: 'Butterfly : deux spreads opposés. Il coûte toujours quelque chose, sinon arbitrage.' },
    { who: 'Un assureur', brief: 'Je parie sur un couloir 90 à 110, avec des pertes plafonnées des deux côtés à partir de 80 et 120.', sol: [L('put', 1, 80), L('put', -1, 90), L('call', -1, 110), L('call', 1, 120)], tip: 'Iron condor : un strangle vendu, protégé par un strangle acheté.' },
    { who: 'Un fonds sans cash', brief: 'Je veux exactement le même P&L qu’en détenant l’action, mais je n’ai pas le droit de l’acheter.', sol: [L('call', 1), L('put', -1)], target: [L('stock', 1)], ban: ['stock'], tip: 'Call − put = action synthétique : c’est la parité call-put.' },
  ],
};
export const legsPnl = legs => pnl(legs.map(l => leg(l.t, l.q, l.K)));
export function sameProfile(a, b) {
  const f = legsPnl(a), g = legsPnl(b);
  for (let s = 40; s <= 160; s++) if (Math.abs(f(s) - g(s)) > 0.05) return false;
  return true;
}
// 9 essais au mieux pour 3 clients servis du premier coup = 3 ; les abandons coûtent des étoiles
export const structureStars = (solved, tests) => solved < 3 ? (solved === 2 ? 1 : 0) : tests <= 4 ? 3 : tests <= 6 ? 2 : 1;

/* ---------- Couverture en delta d'un call vendu ---------- */
export const HEDGE = {
  1: { sig: .30, cost: 0, feedback: true },
  2: { sig: .55, cost: 0, feedback: true },
  3: { sig: .45, cost: .001, feedback: false },
};
export const STEPS = 10;
export function bsCall(S, K, sig, T) {
  if (T <= 1e-9) return { price: Math.max(S - K, 0), delta: S > K ? 1 : 0 };
  const sd = sig * Math.sqrt(T), d1 = (Math.log(S / K) + sd * sd / 2) / sd;
  return { price: S * N(d1) - K * N(d1 - sd), delta: N(d1) };
}
export function hedgePath(level, seed) {
  const { sig } = HEDGE[level], r = rng(seed), dt = 1 / 52, S = [100];
  for (let i = 0; i < STEPS; i++) S.push(S[i] * Math.exp(-sig * sig * dt / 2 + sig * Math.sqrt(dt) * gauss(r)));
  return S;
}
export const deltaAt = (price, i, level) => bsCall(price, 100, HEDGE[level].sig, (STEPS - i) / 52).delta;
// hedges[i] : actions détenues par option entre la semaine i et i+1 ; résultats pour 1000 calls vendus
export function hedgeResult(path, hedges, level) {
  const { cost, sig } = HEDGE[level], premium = bsCall(100, 100, sig, STEPS / 52).price;
  let gains = 0, fees = 0, prev = 0, gap = 0, size = 0;
  hedges.forEach((h, i) => {
    gains += h * (path[i + 1] - path[i]);
    fees += Math.abs(h - prev) * path[i] * cost; prev = h;
    const d = deltaAt(path[i], i, level);
    gap += Math.abs(h - d) / hedges.length; size += d / hedges.length;
  });
  fees += Math.abs(prev) * path[STEPS] * cost;
  const payoff = Math.max(path[STEPS] - 100, 0);
  return {
    premium: premium * 1000, payoff: payoff * 1000, gains: gains * 1000, fees: fees * 1000,
    pnl: (premium - payoff + gains - fees) * 1000, naked: (premium - payoff) * 1000,
    // ne rien faire ne doit rien rapporter, même quand le marché s'effondre et que le delta est minuscule
    gap, stars: gap > .6 * size ? 0 : gap <= .07 ? 3 : gap <= .13 ? 2 : gap <= .22 ? 1 : 0,
  };
}

/* ---------- Chasse à l'arbitrage ---------- */
const FX = { EUR: 1, USD: .92, GBP: 1.17, CHF: 1.06, CAD: .68, AUD: .61 };
const sig5 = x => Number(x.toPrecision(5));
export function fxRound(r, level) {
  const names = Object.keys(FX);
  const cur = [];
  while (cur.length < 3) { const c = pick(r, names); if (!cur.includes(c)) cur.push(c); }
  const half = level >= 3 ? .002 : 0;
  const has = r() < (level >= 3 ? .6 : .7);
  const bad = Math.floor(r() * 3), sign = r() < .5 ? -1 : 1;
  const bump = has ? (level >= 3 ? .012 : .01) + r() * .015 : level >= 3 ? .003 : 0;
  // la devise la plus forte sert de base, comme sur un écran
  const quotes = [[cur[0], cur[1]], [cur[1], cur[2]], [cur[2], cur[0]]].map(([x, y], i) => {
    const [base, quote] = FX[x] >= FX[y] ? [x, y] : [y, x];
    const mid = FX[base] / FX[quote] * (i === bad ? 1 + sign * bump : 1);
    return { base, quote, bid: sig5(mid * (1 - half)), ask: sig5(mid * (1 + half)) };
  });
  const rate = (from, to) => {
    const q = quotes.find(x => (x.base === from && x.quote === to) || (x.base === to && x.quote === from));
    return q.base === from ? q.bid : 1 / q.ask;
  };
  const [a, b, c] = cur;
  const cw = rate(a, b) * rate(b, c) * rate(c, a), ccw = rate(a, c) * rate(c, b) * rate(b, a);
  const best = cw > 1.001 ? 'cw' : ccw > 1.001 ? 'ccw' : null;
  return { kind: 'fx', cur, quotes, rate, best, spread: half > 0 };
}
const round2 = x => Math.round(x * 100) / 100;
export function parityRound(r, level) {
  const K = 80 + 5 * Math.floor(r() * 9), S = K + Math.floor(r() * 17) - 8, tv = 4 + Math.floor(r() * 6);
  const C = Math.max(S - K, 0) + tv, P = C - (S - K);
  const has = r() < (level >= 3 ? .6 : .72), sign = r() < .5 ? -1 : 1;
  const d = sign * (has ? 1.5 + Math.floor(r() * 4) * .5 : level >= 3 ? .4 : 0);
  const h = level >= 3 ? .25 : 0, hs = level >= 3 ? .05 : 0;
  const quote = (mid, x) => ({ bid: round2(mid - x), ask: round2(mid + x) });
  const call = quote(C + d, h), put = quote(P, h), stock = quote(S, hs);
  const conv = call.bid - put.ask - stock.ask + K, rev = put.bid - call.ask + stock.bid - K;
  const answer = conv > .2 ? { call: -1, put: 1, stock: 1 } : rev > .2 ? { call: 1, put: -1, stock: -1 } : null;
  return { kind: 'parity', K, call, put, stock, answer, gain: round2(Math.max(conv, rev, 0)), spread: h > 0 };
}
export function arbRounds(level, seed) {
  const r = rng(seed);
  return Array.from({ length: 6 }, (_, i) => (level === 1 ? fxRound : level === 2 ? parityRound : i % 2 ? parityRound : fxRound)(r, level));
}
export const arbStars = ok => stars3(ok, [4, 5, 6]);

/* ---------- Exécution d'un gros ordre ---------- */
export const EXEC = {
  1: { qty: 20000, ticks: 12, fill: .65, depth: 2500, impact: .002, drift: .001, goal: [10, 7, 4] },
  2: { qty: 24000, ticks: 12, fill: .55, depth: 2200, impact: .0025, drift: .003, goal: [15, 11, 8] },
  3: { qty: 24000, ticks: 10, fill: .5, depth: 1800, impact: .003, drift: .005, goal: [20, 15.5, 12] },
};
export const CLIPS = [1000, 2500, 5000], PASSIVE_MAX = 2500;
export const ARRIVAL = 50, TICK = .02;
export function execMarket(level, seed) {
  const cfg = EXEC[level], r = rng(seed);
  const full = [1, 1.1, 1.2, 1.35, 1.5].map(k => Math.round(cfg.depth * k / 100) * 100);
  const m = { cfg, left: cfg.qty, tick: 0, impact: 0, noise: 0, cost: 0, liq: [...full], fills: [] };
  const take = q => { // consomme le carnet, renvoie le surcoût total en euros
    let rest = q, cost = 0;
    for (let i = 0; i < 5 && rest > 0; i++) { const x = Math.min(rest, m.liq[i]); m.liq[i] -= x; rest -= x; cost += x * (TICK * (i + 1) + m.impact); }
    for (let k = 0; rest > 0; k++) { const x = Math.min(rest, 1000); rest -= x; cost += x * (TICK * 6 + .03 * k + m.impact); }
    return cost;
  };
  const apply = (q, cost, kind) => { if (!q) return; m.left -= q; m.cost += cost; m.impact += cfg.impact * q / 1000; m.fills.push({ tick: m.tick, q, kind, px: ARRIVAL + m.noise + cost / q }); };
  m.mid = () => ARRIVAL + m.impact + m.noise;
  // action : { mkt: quantité } | { limit: quantité } | {}
  m.step = action => {
    if (m.left <= 0 || m.tick >= cfg.ticks) return { filled: 0 };
    let filled = 0;
    if (action.mkt) { filled = Math.min(m.left, action.mkt); apply(filled, take(filled), 'mkt'); }
    else if (action.limit && r() < cfg.fill) { // servi en partie : on ne choisit pas la contrepartie
      filled = Math.min(m.left, Math.round(Math.min(action.limit, PASSIVE_MAX) * (.5 + r() / 2) / 100) * 100);
      apply(filled, filled * (m.impact - TICK), 'limit');
    }
    m.liq = m.liq.map((x, i) => Math.round(x + (full[i] - x) * .6));
    m.noise += cfg.drift + gauss(r) * .012; m.tick++; // le marché monte : attendre coûte
    let forced = 0;
    if (m.tick >= cfg.ticks && m.left > 0) { forced = m.left; apply(forced, take(forced), 'forced'); }
    return { filled, forced };
  };
  m.done = () => m.left <= 0 || m.tick >= cfg.ticks;
  m.bps = () => m.cost / (cfg.qty * ARRIVAL) * 1e4;
  return m;
}
export function execBenchmarks(level, seed) {
  const twap = execMarket(level, seed), all = execMarket(level, seed), slice = Math.ceil(EXEC[level].qty / EXEC[level].ticks);
  while (!twap.done()) twap.step({ mkt: slice });
  all.step({ mkt: EXEC[level].qty });
  return { twap: twap.bps(), block: all.bps() };
}
// objectifs fixes en points de base, affichés au joueur avant de commencer
export const execStars = (bps, level) => { const [a, b, c] = EXEC[level].goal; return bps <= c ? 3 : bps <= b ? 2 : bps <= a ? 1 : 0; };

/* ---------- Gérant : construire un portefeuille ---------- */
const ASSETS = [
  { nom: 'Actions Europe', court: 'Europe', mu: .08, sig: .18 }, { nom: 'Obligations d’État', court: 'Oblig.', mu: .035, sig: .06 },
  { nom: 'Or', court: 'Or', mu: .055, sig: .15 }, { nom: 'Actions émergentes', court: 'Émergents', mu: .11, sig: .25 },
];
const CORR = [[1, -.15, .05, .75], [-.15, 1, .2, -.05], [.05, .2, 1, .2], [.75, -.05, .2, 1]];
export const RF = .02;
export const PORTFOLIO = {
  1: { n: 3, goal: 'sharpe', tries: 8 },
  2: { n: 4, goal: 'sharpe', tries: 8 },
  3: { n: 4, goal: 'return', maxVol: .08, tries: 8 },
};
export const assets = level => ASSETS.slice(0, PORTFOLIO[level].n);
export function portfolio(w) {
  let ret = 0, v = 0;
  w.forEach((wi, i) => { ret += wi * ASSETS[i].mu; w.forEach((wj, j) => v += wi * wj * ASSETS[i].sig * ASSETS[j].sig * CORR[i][j]); });
  const vol = Math.sqrt(v);
  return { ret, vol, sharpe: vol ? (ret - RF) / vol : 0 };
}
const value = (level, s) => PORTFOLIO[level].goal === 'sharpe' ? s.sharpe : s.vol <= PORTFOLIO[level].maxVol + 1e-9 ? s.ret - RF : 0;
export function allWeights(n, step = 20) { // toutes les allocations par pas de 5 %
  if (n === 1) return [[step]];
  return Array.from({ length: step + 1 }, (_, k) => allWeights(n - 1, step - k).map(rest => [k, ...rest])).flat();
}
export function bestPortfolio(level) {
  let best = null;
  for (const w of allWeights(PORTFOLIO[level].n)) { const x = w.map(k => k / 20), s = portfolio(x), v = value(level, s); if (!best || v > best.v) best = { w: x, s, v }; }
  return best;
}
export const portfolioScore = (level, w, best = bestPortfolio(level)) => Math.min(1, value(level, portfolio(w)) / best.v);
export const portfolioStars = score => stars3(score, [.85, .95, .99]);

/* ---------- Mise de Kelly ---------- */
// p : proba de gagner ; b : gain pour 1 € misé (on perd la mise sinon)
export const KELLY = {
  1: [{ p: .6, b: 1 }, { p: .5, b: 2 }, { p: .7, b: 1 }, { p: .45, b: 1 }],
  2: [{ p: .55, b: 1 }, { p: .4, b: 2 }, { p: .25, b: 4 }, { p: .9, b: .2 }, { p: .3, b: 2 }],
  3: [{ p: .8, b: .5 }, { p: .2, b: 6 }, { p: .52, b: 1 }, { p: .95, b: .1 }, { p: .35, b: 3 }, { p: .5, b: 1 }],
};
export const kellyF = (p, b) => Math.max(0, p - (1 - p) / b);
export const growth = (p, b, f) => f >= 1 ? -Infinity : p * Math.log(1 + b * f) + (1 - p) * Math.log(1 - f);
export function kellyScore(p, b, f) {
  const best = kellyF(p, b);
  if (best < 1e-9) return f === 0 ? 1 : f <= .05 ? .5 : 0;
  return Math.max(0, Math.min(1, growth(p, b, f) / growth(p, b, best)));
}
export const kellyStars = mean => stars3(mean, [.5, .75, .92]);

/* ---------- Stop ou encore ---------- */
export const STOP = { 1: { sides: 6, rolls: 2 }, 2: { sides: 6, rolls: 3 }, 3: { sides: 20, rolls: 4 } };
// V[k] : espérance quand il reste k lancers, en jouant au mieux
export function stopValues(sides, rolls) {
  const V = [0];
  for (let k = 1; k <= rolls; k++) { let s = 0; for (let x = 1; x <= sides; x++) s += Math.max(x, V[k - 1]); V[k] = s / sides; }
  return V;
}
export const goodStop = (x, remaining, keep, V) => keep ? x >= V[remaining] - 1e-9 : x <= V[remaining] + 1e-9;
export const stopStars = share => stars3(share, [.7, .85, .999]);

/* ---------- Paires ---------- */
export const pairStars = (moves, pairs) => moves <= pairs * 1.6 ? 3 : moves <= pairs * 2.2 ? 2 : moves <= pairs * 3.2 ? 1 : 0;
