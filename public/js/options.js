// Primes du Payoff lab : Black-Scholes, taux nul, S = 100, volatilité 20 %, 1 an
const S0 = 100, VOL = 0.2, T = 1;
export const N = x => { // loi normale centrée réduite (Abramowitz et Stegun 7.1.26)
  const z = Math.abs(x) / Math.SQRT2, t = 1 / (1 + 0.3275911 * z);
  const erf = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-z * z);
  return x >= 0 ? (1 + erf) / 2 : (1 - erf) / 2;
};
const round2 = x => Math.round(x * 100) / 100;

export function prem(type, K) {
  const sd = VOL * Math.sqrt(T), d1 = (Math.log(S0 / K) + sd * sd / 2) / sd;
  const c = round2(S0 * N(d1) - K * N(d1 - sd));
  return type === 'call' ? c : round2(c - S0 + K); // put par parité call-put
}

// P&L à l'échéance : jambes { t: 'call' | 'put' | 'stock', q, K, p }
export const pnl = legs => s => legs.reduce((a, l) =>
  a + l.q * ((l.t === 'call' ? Math.max(s - l.K, 0) : l.t === 'put' ? Math.max(l.K - s, 0) : s) - l.p), 0);
export const leg = (t, q, K) => ({ t, q, K, p: t === 'stock' ? S0 : prem(t, K) });

const C = (q, K) => leg('call', q, K), P = (q, K) => leg('put', q, K);
export const STRATS = Object.fromEntries(Object.entries({
  'Achat de call': [C(1, 100)], 'Vente de call': [C(-1, 100)],
  'Achat de put': [P(1, 100)], 'Vente de put': [P(-1, 100)],
  'Achat de straddle': [C(1, 100), P(1, 100)], 'Vente de straddle': [C(-1, 100), P(-1, 100)],
  'Achat de strangle': [P(1, 85), C(1, 115)], 'Bull spread': [C(1, 90), C(-1, 110)],
  'Bear spread': [P(1, 110), P(-1, 90)], 'Butterfly acheté': [C(1, 80), C(-2, 100), C(1, 120)],
}).map(([nom, legs]) => [nom, pnl(legs)]));
