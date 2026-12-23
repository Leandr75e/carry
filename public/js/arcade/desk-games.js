// Exécution, gérant, Kelly, stop ou encore, paires
import { shell, fr, signed, lines, $, $$ } from './shell.js';
import { md, sound, toast, countUp } from '../fx.js';
import { rng, execMarket, execBenchmarks, execStars, EXEC, ARRIVAL, TICK, PORTFOLIO, assets, portfolio, bestPortfolio, portfolioScore, portfolioStars, RF,
  KELLY, kellyF, kellyScore, kellyStars, STOP, stopValues, goodStop, stopStars, pairStars } from './models.js';
import { PAIRS } from './catalog.js';

export function exec(level, ctx) {
  const el = shell('exec', level, ctx), cfg = EXEC[level], m = execMarket(level, ctx.seed), mids = [ARRIVAL];
  const [a, b, c] = cfg.goal;
  el.intro([`Un client veut **${fr(cfg.qty)} actions**. Tu as ${cfg.ticks} tours pour les acheter. Cours à l’arrivée de l’ordre : ${fr(ARRIVAL)} €.`,
    '**Au marché** : servi tout de suite, mais tu manges le carnet et fais monter le prix. **Limite** : tu attends au bid, moins cher, sans garantie d’être servi.',
    'Le marché a tendance à monter, et ce qui reste à la fin est acheté d’un coup. Ton score : le surcoût moyen, en points de base.'],
  [`Surcoût sous ${a} bps`, `Sous ${b} bps`, `Sous ${c} bps`], turn);

  function turn(note = '') {
    const mid = m.mid(), max = Math.max(...m.liq);
    el.combo.textContent = `${cfg.ticks - m.tick} tour${cfg.ticks - m.tick > 1 ? 's' : ''}`;
    el.main.innerHTML = `<div class="q exec">
      <div class="px"><b>${fr(mid)}</b><em class="${m.bps() <= b ? 'up' : 'down'}">${m.fills.length ? `${fr(m.bps(), 1)} bps` : ''}</em></div>
      ${lines([{ v: mids, cls: 'spot' }, { v: Array(cfg.ticks + 1).fill(ARRIVAL), cls: 'ref' }], { n: cfg.ticks + 1, h: 80, min: Math.min(49.92, ...mids), max: Math.max(50.12, ...mids) })}
      <div class="book" aria-label="Carnet côté vendeur">${m.liq.map((q, i) => `<div style="--w:${q / max}"><span>${fr(mid + TICK * (i + 1))}</span><i></i><b>${fr(q)}</b></div>`).reverse().join('')}<div class="bid"><span>${fr(mid - TICK)}</span><i></i><b>bid</b></div></div>
      <div class="remain"><span>Reste à acheter<small>${fr(Math.ceil(m.left / (cfg.ticks - m.tick) / 100) * 100, 0)} par tour pour finir à temps</small></span><b>${fr(m.left)}</b><div><i style="width:${m.left / cfg.qty * 100}%"></i></div></div>
      <p class="muted" aria-live="polite">${note || 'Choisis ton ordre pour ce tour.'}</p></div>`;
    el.foot.innerHTML = `<div class="orders">${[1000, 2500, 5000].map(q => `<button data-mkt="${q}">Marché<b>${fr(q)}</b></button>`).join('')}<button data-limit="2500" class="lim">Limite au bid<b>2 500</b></button><button data-wait class="lim">Attendre<b>0</b></button></div>`;
    $$('.orders button', el).forEach(btn => btn.onclick = () => {
      const act = btn.dataset.mkt ? { mkt: +btn.dataset.mkt } : btn.dataset.limit ? { limit: +btn.dataset.limit } : {};
      const r = m.step(act); mids.push(m.mid());
      sound(r.filled ? 'ok' : 'tick');
      if (m.done()) return end(r.forced);
      turn(act.limit ? (r.filled ? `Ta limite est servie : ${fr(r.filled)} titres.` : 'Personne n’est venu toucher ta limite.') : act.mkt ? `${fr(r.filled)} titres achetés au marché.` : 'Tu laisses le carnet se reconstituer.');
    });
  }
  function end(forced) {
    const bm = execBenchmarks(level, ctx.seed), mine = m.bps();
    el.finish(execStars(mine, level), {
      lines: [`Ton surcoût : **${fr(mine, 1)} bps**, soit ${fr(m.cost, 0)} €.`,
        `Tranches égales au marché : ${fr(bm.twap, 1)} bps. Tout d’un coup : ${fr(bm.block, 1)} bps.`,
        forced ? `${fr(forced)} titres restaient au dernier tour : achetés au forceps.` : ''].filter(Boolean),
      tip: 'C’est l’arbitrage de tout trader d’exécution : aller vite coûte en impact, attendre coûte en risque de marché. Les algos TWAP et VWAP découpent l’ordre pour cela.',
    });
  }
  return el;
}

export function ptf(level, ctx) {
  const el = shell('ptf', level, ctx), cfg = PORTFOLIO[level], list = assets(level);
  const w = list.map((_, i) => i === 0 ? 100 : 0), tried = [];
  const goal = cfg.goal === 'sharpe' ? 'le meilleur **Sharpe**' : `le meilleur **rendement** avec une volatilité d’au plus ${cfg.maxVol * 100} %`;
  el.intro([`Répartis l’argent entre ${list.length} actifs pour obtenir ${goal}. Tu as ${cfg.tries} essais : chaque essai place un point sur ton graphique risque / rendement.`,
    'Les actifs ne bougent pas tous ensemble : mélanger peut réduire le risque sans sacrifier le rendement.'],
  ['85 % du meilleur score possible', '95 %', '99 %'], build);

  const share = () => { const s = w.reduce((a, b) => a + b, 0); return w.map(x => s ? x / s : 0); };
  const score = x => cfg.goal === 'sharpe' ? fr(x.sharpe, 3) : x.vol <= cfg.maxVol + 1e-9 ? `${fr(x.ret * 100)} %` : 'hors limite';
  const best = () => tried.reduce((a, t) => !a || t.score > a.score ? t : a, null);
  function scatter() {
    const X = v => 30 + v / .26 * 300, Y = r => 120 - (r - .02) / .1 * 110, top = best();
    return `<svg viewBox="0 0 340 140" class="scatter" role="img" aria-label="Tes essais, risque en abscisse et rendement en ordonnée">
      <line x1="30" y1="120" x2="332" y2="120"/><line x1="30" y1="8" x2="30" y2="120"/>${cfg.maxVol ? `<line class="cap" x1="${X(cfg.maxVol)}" x2="${X(cfg.maxVol)}" y1="8" y2="120"/>` : ''}
      <text x="270" y="136">volatilité</text><text x="2" y="12">rdt</text>
      ${list.map(a => `<rect x="${X(a.sig) - 3}" y="${Y(a.mu) - 3}" width="6" height="6"/>`).join('')}
      ${tried.map((t, i) => `<circle cx="${X(t.s.vol)}" cy="${Y(t.s.ret)}" r="${t === top ? 6 : 4}" class="${t === top ? 'best' : ''}"><title>Essai ${i + 1}</title></circle>`).join('')}</svg>`;
  }
  function build() {
    el.combo.textContent = `${tried.length}/${cfg.tries}`;
    const top = best();
    el.main.innerHTML = `<div class="q ptf">${scatter()}
      <p class="muted">${tried.length ? `Dernier essai : ${score(tried.at(-1).s)}. Meilleur : <b>${score(top.s)}</b> (${top.w.map((x, i) => `${Math.round(x * 100)} % ${list[i].court}`).filter(t => !t.startsWith('0 %')).join(', ')}).` : `Les carrés sont les actifs seuls. Taux sans risque : ${RF * 100} %.`}</p>
      ${list.map((a, i) => `<label class="slide"><span>${a.nom}<small>rdt ${fr(a.mu * 100)} %, vol ${fr(a.sig * 100)} %</small></span><output></output><input type="range" min="0" max="100" step="5" value="${w[i]}" data-i="${i}" aria-label="${a.nom}"></label>`).join('')}</div>`;
    const show = () => share().forEach((x, i) => $$('output', el.main)[i].textContent = Math.round(x * 100) + ' %');
    $$('input', el.main).forEach(r => r.oninput = () => { w[+r.dataset.i] = +r.value; show(); });
    show();
    el.foot.innerHTML = `<button class="btn big test">Tester ce mélange</button>${tried.length ? '<button class="link stop">Valider mon meilleur</button>' : ''}`;
    $('.test', el).onclick = () => {
      const x = share(); if (!x.some(Boolean)) return toast('Alloue au moins un actif.');
      const s = portfolio(x);
      tried.push({ w: x, s, score: portfolioScore(level, x, opt) }); sound('tick');
      if (tried.length >= cfg.tries) return end();
      build();
    };
    $('.stop', el)?.addEventListener('click', end);
  }
  const opt = bestPortfolio(level);
  function end() {
    const top = best();
    el.finish(portfolioStars(top.score), {
      lines: [`Ton meilleur mélange atteint **${fr(top.score * 100, 0)} %** de l’optimum (${score(top.s)} contre ${score(opt.s)}).`,
        `L’optimum : ${opt.w.map((x, i) => x ? `${Math.round(x * 100)} % ${list[i].nom}` : '').filter(Boolean).join(', ')}.`],
      tip: 'Markowitz en une image : les meilleurs mélanges dessinent la frontière efficiente, en haut à gauche de tes points.',
    });
  }
  return el;
}

export function kelly(level, ctx) {
  const el = shell('kelly', level, ctx), bets = KELLY[level], r = rng(ctx.seed), wealth = [100], scores = [];
  let i = 0, f = 0;
  el.intro(['Tu as 100 € et une série de paris. Pour chacun, choisis **quelle part de ton capital** miser.',
    'Miser trop peu gaspille l’avantage, miser trop ruine même avec de bonnes cotes. Tu es noté sur **la décision**, pas sur la chance du tirage.'],
  ['Décisions à 50 % de l’idéal', 'À 75 %', 'À 92 %'], offer);

  function offer() {
    const { p, b } = bets[i];
    f = 0;
    el.combo.textContent = `${i + 1}/${bets.length}`;
    el.main.innerHTML = `<div class="q kelly">
      <div class="bet"><div><b>${fr(p * 100)} %</b><small>de gagner</small></div><div><b>+${fr(b)} €</b><small>par euro misé</small></div><div><b>−1 €</b><small>si tu perds</small></div></div>
      <div class="coin" aria-hidden="true">€</div>
      <p class="purse">Capital : <b>${fr(wealth.at(-1))} €</b></p>
      ${lines([{ v: wealth, cls: 'spot' }, { v: Array(bets.length + 1).fill(100), cls: 'ref' }], { n: bets.length + 1, h: 70 })}
      <label class="slide"><span>Ta mise</span><output>0 %</output><input type="range" min="0" max="100" step="1" value="0" aria-label="Part du capital misée, en pourcentage"></label></div>`;
    el.foot.innerHTML = '<button class="btn big">Lancer</button>';
    const range = $('input', el.main);
    range.oninput = () => { f = range.value / 100; $('output', el.main).textContent = `${range.value} %  (${fr(wealth.at(-1) * f)} €)`; };
    $('button', el.foot).onclick = flip;
  }
  function flip() {
    const { p, b } = bets[i], win = r() < p, before = wealth.at(-1), best = kellyF(p, b);
    wealth.push(Math.round(before * (1 + (win ? b * f : -f)) * 100) / 100);
    const s = kellyScore(p, b, f); scores.push(s);
    $$('input, button', el.main).forEach(x => x.disabled = true);
    el.foot.innerHTML = '';
    const coin = $('.coin', el.main);
    coin.classList.add('spin'); sound('tick');
    setTimeout(() => {
      if (!el.isConnected) return;
      coin.classList.remove('spin'); coin.classList.add(win ? 'win' : 'lose'); coin.textContent = win ? '✓' : '✕';
      sound(s >= .75 ? 'ok' : 'bad');
      el.foot.className = 'feedback ' + (s >= .75 ? 'ok' : 'ko');
      el.foot.innerHTML = `<div class="fb"><h3>${s >= .75 ? 'Bonne mise' : 'Mise à revoir'}</h3><p>${win ? 'Le tirage est gagnant' : 'Le tirage est perdant'} : **${signed(wealth.at(-1) - before)} €**. ${best === 0 ? 'Aucun avantage ici : la bonne mise était **0 %**.' : `Mise de Kelly : **${fr(best * 100, 1)} %**. Toi : ${fr(f * 100, 0)} %.`} Décision notée ${fr(s * 100, 0)} %.</p></div><button class="btn big next">Continuer</button>`.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
      $('.next', el).onclick = () => { el.foot.className = ''; if (++i < bets.length) offer(); else end(); };
    }, 800);
  }
  function end() {
    const mean = scores.reduce((a, b) => a + b, 0) / scores.length;
    el.finish(kellyStars(mean), {
      lines: [`Qualité moyenne de tes mises : **${fr(mean * 100, 0)} %**. Capital final : ${fr(wealth.at(-1))} €.`],
      tip: 'Kelly : `f* = p − (1 − p) / b`. En pratique, beaucoup de gérants misent la moitié de Kelly, car p est toujours mal estimé.',
    });
  }
  return el;
}

export function arret(level, ctx) {
  const el = shell('arret', level, ctx), { sides, rolls } = STOP[level], V = stopValues(sides, rolls), r = rng(ctx.seed), GAMES = 8;
  let g = 0, n = 0, x = 0, good = 0, total = 0, seen = 0;
  const roll = () => 1 + Math.floor(r() * sides);
  el.intro([`Lance un dé à **${sides} faces** : sa valeur est ton gain. Tu peux le **garder** ou le **relancer**, jusqu’à ${rolls} lancers en tout. La dernière valeur est imposée.`,
    `${GAMES} manches. Tu es noté sur tes **décisions** : relancer quand l’espérance de la suite dépasse ce que tu tiens.`],
  ['70 % de bonnes décisions', '85 %', 'Toutes justes'], start);

  function start() { n = 1; x = roll(); show(); }
  function show(note = '') {
    el.combo.textContent = `${g + 1}/${GAMES}`;
    el.main.innerHTML = `<div class="q stopgame"><p class="muted">Lancer ${n} sur ${rolls}</p>
      <div class="bigdie">${x}</div>
      <p class="purse">Gains : <b>${total}</b></p><p class="muted" aria-live="polite">${note}</p></div>`;
    const last = n === rolls;
    el.foot.className = '';
    el.foot.innerHTML = last ? '<button class="btn big keep">Encaisser</button>' : '<button class="btn big keep">Garder</button><button class="btn ghost again">Relancer</button>';
    $('.keep', el).onclick = () => { if (!last) judge(true); total += x; sound('ok'); if (++g < GAMES) start(); else end(); };
    $('.again', el)?.addEventListener('click', () => {
      const ok = judge(false), left = rolls - n;
      const why = ok ? 'Bonne relance.' : `Discutable : la suite vaut ${fr(V[left])} en moyenne, tu tenais ${x}.`;
      n++; x = roll(); sound('tick'); show(why);
    });
  }
  function judge(keep) {
    const ok = goodStop(x, rolls - n, keep, V); seen++; if (ok) good++;
    else if (keep) toast(`La suite valait ${fr(V[rolls - n])} en moyenne : relancer était mieux.`);
    return ok;
  }
  function end() {
    const share = seen ? good / seen : 1;
    el.finish(stopStars(share), {
      lines: [`**${good} bonne${good > 1 ? 's' : ''} décision${good > 1 ? 's' : ''} sur ${seen}**. Gains : ${total} (le jeu optimal rapporte ${fr(V[rolls] * GAMES, 1)} en moyenne).`,
        `La règle : ${V.slice(1, rolls).map((v, k) => `s’il reste ${k + 1} lancer${k ? 's' : ''}, garde à partir de **${Math.ceil(v)}**`).join(' ; ')}.`],
      tip: 'Même raisonnement à rebours que pour exercer une option américaine : on compare la valeur immédiate à la valeur de continuation.',
    });
  }
  return el;
}

export function paires(level, ctx) {
  const el = shell('paires', level, ctx), n = [6, 8, 10][level - 1], r = rng(ctx.seed);
  const mix = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const chosen = mix([...PAIRS[level - 1]]).slice(0, n);
  const cards = mix(chosen.flatMap(([a, b], k) => [{ k, t: a, f: false }, { k, t: b, f: true }]));
  let moves = 0, found = 0, open = [], lock = false;
  el.intro([`${n} paires cachées : un **nom** et sa **formule**. Retourne deux cartes ; si elles vont ensemble, elles restent visibles.`, 'Moins tu fais d’essais, plus tu gagnes d’étoiles.'],
    [`En ${Math.floor(n * 3.2)} essais`, `En ${Math.floor(n * 2.2)} essais`, `En ${Math.floor(n * 1.6)} essais`], board);

  function board() {
    el.combo.textContent = '0 essai';
    el.main.innerHTML = `<div class="q"><div class="memory n${n}">${cards.map((c, i) => `<button data-i="${i}" aria-label="Carte ${i + 1}"><span class="back"></span><span class="face ${c.f ? 'formula' : ''}">${c.t}</span></button>`).join('')}</div></div>`;
    $$('[data-i]', el.main).forEach(b => b.onclick = () => turn(b));
  }
  function turn(b) {
    if (lock || b.classList.contains('open')) return;
    b.classList.add('open'); b.setAttribute('aria-label', cards[b.dataset.i].t); sound('tick'); open.push(b);
    if (open.length < 2) return;
    moves++; el.combo.textContent = `${moves} essai${moves > 1 ? 's' : ''}`;
    const [x, y] = open, a = cards[x.dataset.i], c = cards[y.dataset.i];
    if (a.k === c.k && a.f !== c.f) {
      x.classList.add('ok'); y.classList.add('ok'); open = []; sound('ok', ++found);
      if (found === n) setTimeout(() => el.isConnected && el.finish(pairStars(moves, n), { lines: [`Les ${n} paires en **${moves} essais**.`, ...chosen.slice(0, 3).map(([a, b]) => `${a} : \`${b}\``)] }), 700);
      return;
    }
    lock = true;
    setTimeout(() => { for (const z of open) { z.classList.remove('open'); z.setAttribute('aria-label', `Carte ${+z.dataset.i + 1}`); } open = []; lock = false; }, 900);
  }
  return el;
}
export { countUp };
