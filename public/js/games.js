import * as store from './store.js';
import { STRATS, pnl, leg } from './options.js';
import { $, $$, esc, sound, confetti, overlay, toast } from './fx.js';
import { MENTAL } from './content/gen.js';
import { runSession, celebrate } from './session.js';

const fr = (x, n = 2) => Number(x).toLocaleString('fr-FR', { maximumFractionDigits: n, minimumFractionDigits: 0 });
const signed = (x, n = 2) => (x >= 0 ? '+' : '−') + fr(Math.abs(x), n);

export const GAMES = [
  { id: 'sprint', nom: 'Sprint de calcul', sub: '60 secondes de calcul mental de salle', rec: v => `${v} bonnes` },
  { id: 'mm', nom: 'Market maker', sub: 'Cote un prix, encaisse le spread, méfie-toi des initiés', rec: v => `${signed(v)} €` },
  { id: 'trade', nom: 'Salle des marchés', sub: '45 secondes, des news, long ou short', rec: v => `${signed(v)} %` },
  { id: 'payoff', nom: 'Payoff lab', sub: 'Reconnais les stratégies d’options et construis les tiennes', rec: v => `${v} / 8` },
  { id: 'rush', nom: 'Code rush', sub: '90 secondes pour lire du Python', rec: v => `${v} bonnes` },
];

function frame(title) {
  const el = overlay(`<header class="bar"><button class="x" aria-label="Quitter">✕</button><h2>${title}</h2><span class="combo"></span></header><main></main><footer></footer>`, 'game');
  el.timers = [];
  const close = el.close;
  el.close = () => { el.timers.forEach(clearInterval); close(); el.onclosed?.(); };
  $('.x', el).onclick = () => el.close();
  return el;
}
const every = (el, ms, fn) => { const t = setInterval(fn, ms); el.timers.push(t); return t; };
// played = false : le joueur n'a rien fait, la partie ne compte ni en XP, ni en quête, ni en record
function endScreen(el, { key, value, label, lines, xp, again, played = true }) {
  el.timers.forEach(clearInterval);
  const best = played && store.record(key, value);
  if (played) store.count('game');
  const got = played ? store.gameXp(key, xp) : 0;
  celebrate(store.gain(got));
  const rec = GAMES.find(g => g.id === key).rec, prev = store.state().records[key];
  const why = !played ? 'Aucune action : cette partie ne rapporte pas d’XP.'
    : got < xp ? `Ce jeu t’a déjà donné de l’XP ${store.GAME_CAP} fois aujourd’hui : reviens demain.` : '';
  if (best && value > 0) { confetti(); sound('win'); }
  else if (got > 0) sound('coins');
  $('main', el).innerHTML = `<div class="summary"><p class="muted">${label}</p><div class="bigxp"><b>${esc(String(rec(value)))}</b><span>${best ? 'Nouveau record' : prev === undefined ? '' : `Record : ${rec(prev)}`}</span></div>${lines}<p class="xpline">+${got} XP</p>${why ? `<p class="muted">${why}</p>` : ''}</div>`;
  $('footer', el).innerHTML = `<button class="btn big again">Rejouer</button><button class="link done">Terminer</button>`;
  $('.again', el).onclick = () => { el.close(); again(); };
  $('.done', el).onclick = () => el.close();
}
function intro(el, html, start) {
  $('main', el).innerHTML = `<div class="intro">${html}</div>`;
  $('footer', el).innerHTML = `<button class="btn big">Commencer</button>`;
  $('footer button', el).onclick = () => { $('footer', el).innerHTML = ''; start(); };
}

/* 1. Sprint de calcul */
function sprint() {
  const el = frame('Sprint de calcul');
  intro(el, `<h3>Calcule, tape, c’est validé tout seul.</h3><p>Pourcentages, bps, multiplications. La difficulté monte avec ton score.</p>`, () => {
    let t = 60, score = 0, cur, typed = '';
    $('main', el).innerHTML = `<div class="sprint"><div class="timebar"><i></i></div><p class="score">0</p><p class="ask"></p><p class="typed" aria-live="polite">&nbsp;</p></div>`;
    $('footer', el).innerHTML = `<div class="pad">${['1','2','3','4','5','6','7','8','9','±','0',',','⌫','Passer'].map(k => `<button data-k="${k}" class="${k === 'Passer' ? 'wide' : ''}">${k}</button>`).join('')}</div>`;
    const next = () => { cur = MENTAL(1 + Math.floor(score / 5)); typed = ''; $('.ask', el).textContent = cur.q; $('.typed', el).innerHTML = '&nbsp;'; };
    $$('.pad button', el).forEach(b => b.addEventListener('pointerdown', e => {
      e.preventDefault(); const k = b.dataset.k;
      if (k === 'Passer') { sound('bad'); return next(); }
      if (k === '⌫') typed = typed.slice(0, -1);
      else if (k === '±') typed = typed.startsWith('−') ? typed.slice(1) : '−' + typed;
      else typed += k;
      $('.typed', el).textContent = typed || '\u00a0';
      const v = Number(typed.replace(',', '.').replace('−', '-'));
      if (typed && !/[,−]$/.test(typed) && Math.abs(v - cur.a) < 1e-9) { score++; sound('ok', score % 9); $('.score', el).textContent = score; next(); }
      else sound('tick');
    }));
    next();
    every(el, 1000, () => {
      t--; $('.combo', el).textContent = t + ' s'; $('.timebar i', el).style.width = (t / 60 * 100) + '%'; if (t > 0 && t <= 5) sound('alert');
      if (t <= 0) endScreen(el, { key: 'sprint', value: score, label: 'Calculs réussis en 60 secondes', lines: '', xp: score * 3, again: sprint });
    });
  });
}

/* 2. Market maker sur la somme de 5 dés */
function marketMaker() {
  const el = frame('Market maker');
  intro(el, `<h3>Le sous-jacent : la somme de 5 dés.</h3><p>Tu cotes un <b>mid</b> et un <b>spread</b>. Des clients achètent à ton ask ou vendent à ton bid. Certains <b>connaissent déjà le résultat</b>.</p><p>Un dé est révélé à chaque tour. À la fin, ta position est réglée à la vraie somme.</p>`, () => {
    const dice = Array.from({ length: 5 }, () => 1 + Math.floor(Math.random() * 6));
    const total = dice.reduce((a, b) => a + b);
    let round = 0, pos = 0, cash = 0, mid = 15, spread = 2, quoted = false; const hist = [];
    const pnl = px => cash + pos * px;
    const draw = (log = '') => {
      $('.combo', el).textContent = `Tour ${round + 1}/5`;
      $('main', el).innerHTML = `<div class="mm">
        <div class="dice">${dice.map((d, i) => `<span class="die ${i < round ? 'shown' : ''}">${i < round ? d : '?'}</span>`).join('')}</div>
        <div class="quote"><div><small>bid</small><b class="down">${fr(mid - spread / 2)}</b></div><div><small>ask</small><b class="up">${fr(mid + spread / 2)}</b></div></div>
        <div class="stepper"><label>Mid</label><button data-s="mid,-.5" aria-label="Baisser le mid">−</button><output>${fr(mid)}</output><button data-s="mid,.5" aria-label="Monter le mid">+</button></div>
        <div class="stepper"><label>Spread</label><button data-s="spread,-.5" aria-label="Resserrer">−</button><output>${fr(spread)}</output><button data-s="spread,.5" aria-label="Élargir">+</button></div>
        <p class="position">Position <b>${pos > 0 ? '+' : ''}${pos}</b> · Cash <b>${signed(cash)} €</b></p>
        <div class="log">${log}</div></div>`;
      $('footer', el).innerHTML = `<button class="btn big">Afficher mon prix</button>`;
      $$('.stepper button', el).forEach(b => b.onclick = () => {
        const [k, d] = b.dataset.s.split(',');
        quoted = true;
        if (k === 'mid') mid = Math.min(30, Math.max(5, mid + +d)); else spread = Math.min(6, Math.max(1, spread + +d));
        sound('tick'); draw(log);
      });
      $('footer button', el).onclick = trade;
    };
    const trade = () => {
      const bid = mid - spread / 2, ask = mid + spread / 2;
      const fair = dice.slice(0, round).reduce((a, b) => a + b, 0) + 3.5 * (5 - round);
      const lines = [];
      for (let c = 0; c < 3; c++) {
        const informed = Math.random() < .25;
        // un client bruité a sa propre idée du prix, autour de la juste valeur
        const view = informed ? total : fair + (Math.random() - .5) * 8;
        if (view > ask) { pos--; cash += ask; lines.push(`Un client t’achète à ${fr(ask)}`); }
        else if (view < bid) { pos++; cash -= bid; lines.push(`Un client te vend à ${fr(bid)}`); }
        else lines.push('Un client passe son tour');
      }
      sound('ok'); hist.push({ round, fair, mid, spread });
      round++;
      if (round < 5) return draw(lines.map(l => `<p>${l}</p>`).join(''));
      const res = pnl(total);
      endScreen(el, {
        key: 'mm', value: Math.round(res * 100) / 100, label: `La somme était ${total} (${dice.join(' + ')}). Ton P&L :`,
        lines: `<table><tr><th>Tour</th><th>Juste valeur</th><th>Ton mid</th><th>Spread</th></tr>${hist.map(h => `<tr><td>${h.round + 1}</td><td>${fr(h.fair)}</td><td class="${Math.abs(h.mid - h.fair) <= .5 ? 'up' : 'down'}">${fr(h.mid)}</td><td>${fr(h.spread)}</td></tr>`).join('')}</table><p class="tip">La juste valeur = dés visibles + 3,5 par dé caché. Centre ton prix dessus, élargis quand tu as peur des initiés, décale-le pour te débarrasser d’une position.</p>`,
        xp: 20 + (res > 0 ? 20 : 0), again: marketMaker, played: quoted,
      });
    };
    draw();
  });
}

/* 3. Salle des marchés */
const NEWS = [
  ['La BCE surprend avec une baisse de taux', 1], ['Résultats trimestriels très au-dessus du consensus', 1], ['Annonce d’un programme de rachat d’actions', 1], ['Inflation en net repli', 1],
  ['Profit warning du leader du secteur', -1], ['Inflation bien plus forte que prévu', -1], ['Une agence abaisse la note souveraine', -1], ['Enquête du régulateur sur la société', -1],
];
const tradeTip = (trades, res, bh) =>
  !trades ? 'Tu n’as jamais pris position : rien gagné, rien perdu. Tente long ou short à la prochaine news.'
  : trades > 10 ? 'Tu as beaucoup tourné : les frais grignotent la performance.'
  : res > bh ? 'Tu as fait mieux qu’« acheter et garder » : tu as bien choisi tes moments.'
  : 'Tu as fait moins bien qu’« acheter et garder » : une news déjà dans les prix ou mal lue, d’où l’intérêt de couper vite.';
function trading() {
  const el = frame('Salle des marchés');
  intro(el, `<h3>Actif fictif, news fictives.</h3><p>Choisis <b>long</b>, <b>flat</b> ou <b>short</b>. Chaque changement de position coûte 0,05 % par unité échangée.</p><p>Le marché réagit souvent aux news… pas toujours.</p>`, () => {
    let prices = [100], pos = 0, equity = 1, drift = 0, ticks = 0, trades = 0, costs = 0, driftLeft = 0;
    $('main', el).innerHTML = `<div class="floor"><p class="news" aria-live="assertive">Ouverture du marché</p><div class="px"><b>100,00</b><span>P&amp;L <em>0 %</em></span></div><canvas></canvas></div>`;
    $('footer', el).innerHTML = `<div class="lfs"><button data-p="-1" class="short">Short</button><button data-p="0" class="flat on">Flat</button><button data-p="1" class="long">Long</button></div>`;
    const cv = $('canvas', el), W = cv.width = cv.clientWidth * 2, H = cv.height = cv.clientHeight * 2, x = cv.getContext('2d');
    const marks = [];
    $$('.lfs button', el).forEach(b => b.onclick = () => {
      const np = +b.dataset.p; if (np === pos) return;
      const c = Math.abs(np - pos) * .0005; equity *= 1 - c; costs += c; pos = np; trades++; marks.push([prices.length - 1, np]);
      $$('.lfs button', el).forEach(o => o.classList.toggle('on', o === b)); sound('tick');
    });
    const gauss = () => Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(6.283 * Math.random());
    every(el, 250, () => {
      ticks++;
      if (ticks % 36 === 8) {
        const [txt, dir] = NEWS[Math.floor(Math.random() * NEWS.length)];
        const real = Math.random() < .72 ? dir : -dir * .5;
        $('.news', el).textContent = txt; $('.news', el).className = 'news flash'; setTimeout(() => $('.news', el)?.classList.remove('flash'), 900);
        drift = real * .0035; driftLeft = 16; sound('win');
      }
      if (driftLeft-- <= 0) drift = 0;
      const ret = drift + .0045 * gauss();
      prices.push(prices.at(-1) * (1 + ret)); equity *= 1 + pos * ret;
      const p = prices.at(-1), perf = (equity - 1) * 100;
      $('.px b', el).textContent = p.toFixed(2).replace('.', ',');
      const em = $('.px em', el); em.textContent = signed(perf) + ' %'; em.className = perf >= 0 ? 'up' : 'down';
      $('.combo', el).textContent = Math.ceil((180 - ticks) / 4) + ' s';
      const lo = Math.min(...prices) * .995, hi = Math.max(...prices) * 1.005;
      const X = i => i / 180 * (W - 30), Y = v => H - (v - lo) / (hi - lo) * H;
      x.clearRect(0, 0, W, H);
      const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgba(233,196,106,.45)'); g.addColorStop(1, 'rgba(233,196,106,0)');
      x.beginPath(); prices.forEach((v, i) => x[i ? 'lineTo' : 'moveTo'](X(i), Y(v)));
      x.strokeStyle = '#F7F2E6'; x.lineWidth = 4; x.lineJoin = 'round'; x.stroke();
      x.lineTo(X(prices.length - 1), H); x.lineTo(0, H); x.fillStyle = g; x.fill();
      x.beginPath(); x.arc(X(prices.length - 1), Y(p), 10, 0, 7); x.fillStyle = '#E9C46A'; x.fill();
      for (const [i, q] of marks) { x.beginPath(); x.arc(X(i), Y(prices[i]), 9, 0, 7); x.fillStyle = q > 0 ? '#2DF5B0' : q < 0 ? '#FF4D8D' : '#ABA498'; x.fill(); }
      if (ticks >= 180) {
        const res = Math.round((equity - 1) * 10000) / 100, bh = (p / 100 - 1) * 100;
        endScreen(el, {
          key: 'trade', value: res, label: 'Ta performance sur la séance',
          lines: `<table><tr><td>Acheter et garder</td><td class="${bh >= 0 ? 'up' : 'down'}">${signed(bh)} %</td></tr><tr><td>Changements de position</td><td>${trades}</td></tr><tr><td>Coûts de transaction</td><td class="down">−${fr(costs * 100)} %</td></tr></table><p class="tip">${tradeTip(trades, res, bh)}</p>`,
          xp: 20 + (res > bh ? 20 : 0), again: trading, played: trades > 0,
        });
      }
    });
  });
}

/* 4. Payoff lab */
function payoffSVG(fn) {
  const xs = Array.from({ length: 121 }, (_, i) => 40 + i), ys = xs.map(fn);
  const m = Math.max(25, ...ys.map(Math.abs)) * 1.1;
  const X = s => (s - 40) / 120 * 320 + 10, Y = v => 90 - v / m * 80;
  const path = xs.map((s, i) => `${i ? 'L' : 'M'}${X(s).toFixed(1)},${Y(ys[i]).toFixed(1)}`).join('');
  return `<svg viewBox="0 0 340 180" class="payoff" role="img" aria-label="Graphique de P&L à l'échéance">
    <line x1="10" x2="330" y1="90" y2="90" class="axis"/><line x1="${X(100)}" x2="${X(100)}" y1="8" y2="172" class="grid"/>
    <clipPath id="above"><rect x="0" y="0" width="340" height="90"/></clipPath><clipPath id="below"><rect x="0" y="90" width="340" height="90"/></clipPath>
    <path d="${path}" class="line up" clip-path="url(#above)" pathLength="1"/><path d="${path}" class="line down" clip-path="url(#below)" pathLength="1"/>
    <text x="${X(100)}" y="178">100</text><text x="14" y="104">S à l’échéance</text><text x="14" y="16">P&amp;L</text></svg>`;
}
function payoff() {
  const el = frame('Payoff lab');
  intro(el, `<h3>Deux modes.</h3><p><b>Quiz</b> : 8 graphiques à reconnaître. <b>Labo</b> : empile des options et regarde le P&amp;L se dessiner.</p>`, quiz);
  const labBtn = () => { $('footer', el).insertAdjacentHTML('beforeend', '<button class="link lab">Ouvrir le labo libre</button>'); $('.lab', el).onclick = lab; };
  labBtn();
  function quiz() {
    let n = 0, ok = 0; const names = store.shuffle(Object.keys(STRATS)).slice(0, 8);
    const ask = () => {
      const good = names[n];
      const opts = store.shuffle([good, ...store.shuffle(Object.keys(STRATS).filter(k => k !== good)).slice(0, 3)]);
      $('.combo', el).textContent = `${n + 1}/8`;
      $('main', el).innerHTML = `<div class="pf">${payoffSVG(STRATS[good])}<div class="opts">${opts.map(o => `<button class="opt">${o}</button>`).join('')}</div></div>`;
      $('footer', el).innerHTML = '';
      $$('.opt', el).forEach(b => b.onclick = () => {
        const right = b.textContent === good; b.classList.add(right ? 'ok' : 'ko');
        $$('.opt', el).forEach(o => { o.disabled = true; if (o.textContent === good) o.classList.add('ok'); });
        if (right) ok++; sound(right ? 'ok' : 'bad', ok);
        setTimeout(() => { if (!el.isConnected) return; n++; n < 8 ? ask() : endScreen(el, { key: 'payoff', value: ok, label: 'Stratégies reconnues', lines: '', xp: ok * 4, again: payoff }); }, right ? 650 : 1600);
      });
    };
    ask();
  }
  function lab() {
    let legs = [leg('call', 1, 100)];
    const draw = () => {
      const fn = pnl(legs);
      $('main', el).innerHTML = `<div class="pf">${payoffSVG(fn)}<ul class="legs">${legs.map((l, i) => `<li>
        <button data-a="side" data-i="${i}" class="${l.q > 0 ? 'up' : 'down'}">${l.q > 0 ? 'Achat' : 'Vente'}</button><b>${l.t === 'stock' ? 'action' : l.t}</b>
        ${l.t === 'stock' ? `<span>à ${l.p}</span>` : `<span><button data-a="K-" data-i="${i}" aria-label="Baisser le strike">−</button>K ${l.K}<button data-a="K+" data-i="${i}" aria-label="Monter le strike">+</button><small> prime ${l.p.toLocaleString('fr-FR')}</small></span>`}
        <button data-a="del" data-i="${i}" aria-label="Retirer">✕</button></li>`).join('')}</ul>
        <div class="row"><button class="chip" data-add="call">+ Call</button><button class="chip" data-add="put">+ Put</button><button class="chip" data-add="stock">+ Action</button></div>
        <p class="muted">Primes Black-Scholes : taux nul, volatilité 20 %, 1 an.</p></div>`;
      $('footer', el).innerHTML = '';
      $$('[data-add]', el).forEach(b => b.onclick = () => { if (legs.length >= 4) return toast('4 jambes maximum.'); const t = b.dataset.add; legs.push(leg(t, 1, 100)); draw(); });
      $$('[data-a]', el).forEach(b => b.onclick = () => {
        const l = legs[b.dataset.i], a = b.dataset.a;
        if (a === 'del') legs.splice(+b.dataset.i, 1);
        else if (a === 'side') l.q *= -1;
        else { l.K = Math.min(140, Math.max(60, l.K + (a === 'K+' ? 5 : -5))); l.p = leg(l.t, l.q, l.K).p; }
        sound('tick'); draw();
      });
    };
    draw();
  }
}

/* 5. Code rush */
function rush() {
  const pool = store.pickItems(it => it.kind === 'out' && !['numpy', 'pandas'].includes(it.u) || it.type === 'bug', 20, 0);
  let n = 0, paid = false;
  runSession(pool, {
    title: 'Code rush', timer: 90, noXp: store.playsLeft('rush') <= 0,
    onAnswer: (_, ok, gained) => {
      if (ok) n++;
      if (gained && !paid) { paid = true; store.gameXp('rush', gained); } // la partie est comptée dès le premier XP
    },
    onEnd: ({ done }) => { if (done) { store.record('rush', n); store.count('game'); } },
  });
}

export function startGame(id) { ({ sprint, mm: marketMaker, trade: trading, payoff, rush })[id](); }
