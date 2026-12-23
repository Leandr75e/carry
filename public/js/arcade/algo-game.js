// Arène des algos : écrire un robot, le tester, puis l'envoyer en production
import { shell, fr, signed, lines, $ } from './shell.js';
import { md, sound, toast, esc } from '../fx.js';
import { editorHTML, bindEditor, runPython } from '../editor.js';
import * as store from '../store.js';
import { ALGO, trainSet, liveSet, script, readResult, algoStars } from './algo.js';

export function algo(level, ctx) {
  const el = shell('algo', level, ctx), cfg = ALGO[level];
  const [a, b, c] = cfg.goal.map(x => fr(x));
  el.intro([cfg.mission, 'Écris `signal(prix)`. Chaque jour, ton robot ne voit que le **passé** et choisit sa position.',
    '**Tester** utilise 3 marchés d’entraînement. **Mettre en production** lance le robot sur 8 marchés qu’il n’a jamais vus : seules ces performances donnent des étoiles.'],
  [`Sharpe en production d’au moins ${a}`, `Au moins ${b}`, `Au moins ${c}`], build);

  function build() {
    const code = store.state().algo[level] || cfg.starter;
    el.main.innerHTML = `<div class="q algo">
      <p>${md(cfg.mission)}</p>
      ${lines([{ v: trainSet(level)[0], cls: 'spot' }], { h: 90 })}
      ${editorHTML(code)}
      <div class="row"><button class="btn run">Tester</button><button class="link hint">Indice</button></div>
      <div class="output" aria-live="polite"></div></div>`;
    el.foot.innerHTML = '<button class="btn big live">Mettre en production</button>';
    const ta = bindEditor(el.main), out = $('.output', el.main), run = $('.run', el.main), live = $('.live', el.foot);
    ta.addEventListener('input', () => { store.state().algo[level] = ta.value; store.save(); });
    $('.hint', el.main).onclick = () => toast(md(cfg.tip));
    const go = async (data) => {
      run.disabled = live.disabled = true; ta.blur();
      out.innerHTML = '<p class="muted loading">Backtest en cours…</p>';
      out.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      const r = await runPython(script(ta.value, data, cfg.cost), [], t => out.innerHTML = `<p class="muted loading">${t}</p>`);
      if (!out.isConnected) return null;
      run.disabled = live.disabled = false;
      const res = !r.error && readResult(r.stdout || '');
      if (!res) { out.innerHTML = `<p class="err">${esc(r.error || 'Pas de résultat : vérifie que ta fonction signal existe.')}</p>`; sound('bad'); return null; }
      return res;
    };
    const card = (res, data, title) => {
      const hold = data[0].filter((_, i) => i % 5 === 0).map((_, i) => data.reduce((s, p) => s + p[i * 5] / p[0], 0) / data.length);
      return `<h3>${title}</h3>${lines([{ v: res.curve, cls: res.perf >= 0 ? 'gain' : 'loss' }, { v: hold, cls: 'ref' }], { h: 100 })}
        <p class="stats"><span>Sharpe<b>${fr(res.sharpe)}</b></span><span>Performance<b class="${res.perf >= 0 ? 'up' : 'down'}">${signed(res.perf, 1)} %</b></span><span>Rotation<b>${fr(res.trades, 0)}</b></span></p>
        <p class="muted">En pointillés : acheter le premier jour et ne rien faire.</p>`;
    };
    let lastTrain = null;
    run.onclick = async () => {
      const data = trainSet(level), res = await go(data); if (!res) return;
      lastTrain = res.sharpe; sound('tick');
      out.innerHTML = card(res, data, 'Entraînement');
      out.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    };
    live.onclick = async () => {
      const data = liveSet(level), res = await go(data); if (!res) return;
      const stars = algoStars(level, res.sharpe);
      el.finish(stars, {
        lines: [`Sharpe en production : **${fr(res.sharpe)}** (${signed(res.perf, 1)} % en moyenne sur 8 marchés).`,
          lastTrain === null ? 'Tu as mis en production sans tester : audacieux.' : `À l’entraînement, ton dernier test donnait ${fr(lastTrain)}.`],
        tip: stars === 3 ? 'Robot validé hors échantillon : c’est la seule preuve qui compte.' : `${cfg.tip} Un robot parfait à l’entraînement et décevant en production est **surappris**.`,
      });
    };
  }
  return el;
}
