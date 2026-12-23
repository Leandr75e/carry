// Arène des algos : séries simulées et script Python de backtest (sans DOM)
import { rng } from './models.js';
const gauss = r => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r());

export const ALGO = {
  1: { cost: .0005, goal: [1.5, 2.2, 2.8],
    mission: 'Ce marché fait des **tendances** : il monte ou il baisse pendant des semaines, puis change. Suis le mouvement.',
    starter: `def signal(prix):
    # prix : les cours connus
    # prix[-1] : le plus récent
    # 1 achète, 0 rien, -1 vend
    return 1
`,
    tip: 'Compare le dernier cours à sa moyenne récente : `sum(prix[-20:]) / len(prix[-20:])`.' },
  2: { cost: .0005, goal: [1, 2, 2.7],
    mission: 'Ce titre **revient toujours vers 100**. Quand il s’en écarte, parie sur le retour.',
    starter: `def signal(prix):
    # un nombre entre -1 et 1
    # (-1 vendeur, 1 acheteur)
    return 0
`,
    tip: 'La position peut être proportionnelle à l’écart : `(100 - prix[-1]) / 3`.' },
  3: { cost: .002, goal: [.5, 1, 1.3],
    mission: 'Des tendances noyées dans le **bruit**, et chaque changement de position coûte **20 bps**. Trader moins, c’est gagner plus.',
    starter: `def signal(prix):
    # attention aux frais :
    # évite de changer chaque jour
    if len(prix) < 2:
        return 0
    return 1 if prix[-1] > prix[-2] else -1
`,
    tip: 'Une moyenne longue change moins souvent d’avis : essaie 40 jours, et reste à 0 quand le signal est faible.' },
};
export const DAYS = 250;
export function series(level, seed) {
  const r = rng(seed), out = [100];
  let drift = r() < .5 ? -1 : 1, x = 0;
  for (let t = 1; t < DAYS; t++) {
    let p;
    if (level === 2) { x += -.08 * x + .013 * gauss(r); p = 100 * Math.exp(x); }
    else {
      if (r() < (level === 1 ? .025 : .018)) drift = -drift;
      p = out[t - 1] * (1 + drift * (level === 1 ? .0028 : .0024) + (level === 1 ? .009 : .012) * gauss(r));
    }
    out.push(Math.round(p * 100) / 100);
  }
  return out;
}
// entraînement : visible et rejouable ; production : jamais montrée avant, pour démasquer le surapprentissage
export const trainSet = level => [1, 2, 3].map(i => series(level, level * 1000 + i));
export const liveSet = level => [1, 2, 3, 4, 5, 6, 7, 8].map(i => series(level, level * 7919 + i * 31));

export function script(code, data, cost) {
  return `${code}

def __backtest(series, cost):
    import io, json, math, contextlib
    out, curves = [], []
    for prix in series:
        pos, eq, rets, curve, trades = 0.0, 1.0, [], [1.0], 0.0
        for t in range(len(prix) - 1):
            with contextlib.redirect_stdout(io.StringIO()):
                s = signal(prix[:t + 1])
            if s is None:
                raise ValueError("signal() n'a rien renvoyé (il manque un return)")
            s = max(-1.0, min(1.0, float(s)))
            if s != s:
                s = 0.0
            r = s * (prix[t + 1] / prix[t] - 1) - cost * abs(s - pos)
            trades += abs(s - pos)
            pos = s
            eq *= 1 + r
            rets.append(r)
            curve.append(eq)
        m = sum(rets) / len(rets)
        sd = math.sqrt(sum((x - m) ** 2 for x in rets) / len(rets))
        out.append([round(m / sd * math.sqrt(252), 3) if sd > 1e-12 else 0.0, round((eq - 1) * 100, 2), round(trades, 1)])
        curves.append(curve)
    moy = [round(sum(c[i] for c in curves) / len(curves), 4) for i in range(0, len(curves[0]), 5)]
    return json.dumps({"runs": out, "curve": moy})

import sys as __sys
__res = __backtest(${JSON.stringify(data)}, ${cost})
__sys.stdout.seek(0)
__sys.stdout.truncate()
print("@@" + __res)
`;
}
export function readResult(stdout) {
  const i = stdout.indexOf('@@'); if (i < 0) return null;
  const r = JSON.parse(stdout.slice(i + 2)), n = r.runs.length;
  const avg = k => r.runs.reduce((s, x) => s + x[k], 0) / n;
  return { sharpe: avg(0), perf: avg(1), trades: avg(2), curve: r.curve, runs: r.runs };
}
export const algoStars = (level, sharpe) => ALGO[level].goal.filter(g => sharpe >= g).length;
