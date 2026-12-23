// Structureur, couverture en delta, chasse à l'arbitrage
import { shell, fr, signed, lines, $, $$ } from './shell.js';
import { md, sound, toast } from '../fx.js';
import { prem } from '../options.js';
import { rng, CLIENTS, legsPnl, sameProfile, structureStars, HEDGE, STEPS, hedgePath, hedgeResult, deltaAt, arbRounds, arbStars } from './models.js';

const NAME = { call: 'Call', put: 'Put', stock: 'Action' };
const legText = l => `${l.q > 0 ? '+' : '−'}${Math.abs(l.q)} ${NAME[l.t]}${l.t === 'stock' ? '' : ' ' + l.K}`;

function profile(target, mine) {
  const f = legsPnl(target), g = mine.length ? legsPnl(mine) : null;
  const xs = Array.from({ length: 121 }, (_, i) => 40 + i), ys = xs.map(f).concat(g ? xs.map(g) : [], 0);
  const lo = Math.max(-45, Math.min(...ys)) - 4, hi = Math.min(70, Math.max(...ys)) + 4;
  const X = s => 8 + (s - 40) / 120 * 324, Y = v => 172 - (v - lo) / (hi - lo) * 160;
  const path = fn => xs.map(s => `${X(s).toFixed(1)},${Y(fn(s)).toFixed(1)}`).join(' ');
  return `<svg viewBox="0 0 340 190" class="payoff target" role="img" aria-label="Profil de gain à l’échéance : la cible et le tien">
    <line class="axis" x1="8" x2="332" y1="${Y(0)}" y2="${Y(0)}"/>${[80, 90, 100, 110, 120].map(s => `<line class="grid" x1="${X(s)}" x2="${X(s)}" y1="8" y2="174"/><text x="${X(s) - 8}" y="186">${s}</text>`).join('')}
    <polyline class="goal" points="${path(f)}"/>${g ? `<polyline class="mine" points="${path(g)}"/>` : ''}</svg>`;
}

export function structure(level, ctx) {
  const el = shell('structure', level, ctx), list = CLIENTS[level];
  let i = 0, solved = 0, tests = 0, legs = [], K = 100;
  el.intro(['Un client décrit ce qu’il veut. Ajoute des options et des actions jusqu’à ce que **ta courbe** recouvre **la courbe demandée** (en pointillés), puis propose ton montage.',
    'Prix des options : Black-Scholes, volatilité 20 %, échéance 1 an, action à 100.'],
  ['Servir les trois clients', 'En six propositions au plus', 'En quatre propositions au plus'], () => client());

  function client() {
    legs = []; K = 100;
    const c = list[i];
    el.combo.textContent = `${i + 1}/3`;
    el.main.innerHTML = `<div class="q">
      <blockquote class="client"><b>${c.who}</b>${c.brief}</blockquote>
      <div class="draw"></div><p class="cost muted"></p>
      <div class="strikes" role="group" aria-label="Strike">${[80, 85, 90, 95, 100, 110, 115, 120].map(k => `<button data-k="${k}" class="${k === K ? 'on' : ''}">${k}</button>`).join('')}</div>
      <div class="trade">${['call', 'put', 'stock'].filter(t => !(c.ban || []).includes(t)).map(t => `<div><span>${NAME[t]}</span><button class="buy" data-t="${t}" data-q="1">Acheter</button><button class="sell" data-t="${t}" data-q="-1">Vendre</button></div>`).join('')}</div>
      <div class="ticket" aria-live="polite"></div></div>`;
    el.foot.innerHTML = '<button class="btn big send">Proposer au client</button><button class="link pass">Passer ce client</button>';
    $$('[data-k]', el.main).forEach(b => b.onclick = () => { K = +b.dataset.k; sound('tick'); $$('[data-k]', el.main).forEach(x => x.classList.toggle('on', x === b)); });
    $$('[data-t]', el.main).forEach(b => b.onclick = () => add(b.dataset.t, +b.dataset.q));
    $('.send', el).onclick = send;
    $('.pass', el).onclick = () => next(false);
    draw();
    const row = $('.strikes', el.main), on = $('.strikes .on', el.main); // le strike à la monnaie au centre de la rangée
    row.scrollLeft = on.offsetLeft - row.offsetLeft - (row.clientWidth - on.offsetWidth) / 2;
  }
  function add(t, q) {
    const k = t === 'stock' ? 100 : K, same = legs.find(l => l.t === t && l.K === k);
    if (same) { same.q += q; if (!same.q) legs.splice(legs.indexOf(same), 1); }
    else if (legs.length >= 4) return toast('Quatre jambes au maximum.');
    else legs.push({ t, q, K: k });
    sound('tick'); draw();
  }
  function draw() {
    const c = list[i], cost = legs.reduce((s, l) => s + (l.t === 'stock' ? 0 : l.q * prem(l.t, l.K)), 0);
    $('.draw', el.main).innerHTML = profile(c.target || c.sol, legs);
    $('.cost', el.main).textContent = legs.length ? `${cost >= 0 ? 'Prime payée' : 'Prime encaissée'} : ${fr(Math.abs(cost))} €` : 'Ton montage est vide.';
    $('.ticket', el.main).innerHTML = legs.map((l, n) => `<button data-n="${n}" aria-label="Retirer ${legText(l)}">${legText(l)} <i>✕</i></button>`).join('');
    $$('[data-n]', el.main).forEach(b => b.onclick = () => { legs.splice(+b.dataset.n, 1); sound('tick'); draw(); });
    $('.send', el).disabled = !legs.length;
  }
  function send() {
    tests++;
    const c = list[i], ok = sameProfile(legs, c.target || c.sol);
    if (!ok) { sound('bad'); toast('« Ce n’est pas ce que j’ai demandé. » Compare les deux courbes.'); const d = $('.draw', el.main); d.classList.remove('shake'); void d.offsetWidth; d.classList.add('shake'); return; }
    sound('ok'); next(true);
  }
  function next(ok) {
    const c = list[i];
    if (ok) solved++;
    el.main.innerHTML = `<div class="q"><h2>${ok ? 'Le client signe.' : 'Voici le montage attendu.'}</h2>${profile(c.target || c.sol, c.sol)}
      <p class="ticket done">${c.sol.map(l => `<span>${legText(l)}</span>`).join('')}</p><p class="tip">${md(c.tip)}</p></div>`;
    el.foot.innerHTML = `<button class="btn big">${i < 2 ? 'Client suivant' : 'Voir le résultat'}</button>`;
    $('button', el.foot).onclick = () => {
      if (++i < 3) return client();
      el.finish(structureStars(solved, tests), { lines: [`**${solved} client${solved > 1 ? 's' : ''} sur 3** servi${solved > 1 ? 's' : ''}, en ${tests} proposition${tests > 1 ? 's' : ''}.`] });
    };
  }
  return el;
}

export function hedge(level, ctx) {
  const el = shell('hedge', level, ctx), cfg = HEDGE[level], seed = ctx.seed, path = hedgePath(level, seed), hedges = [];
  let t = 0, shares = 0;
  el.intro([`Tu as **vendu 1 000 calls** de strike 100, échéance dans ${STEPS} semaines. Si l’action monte, tu paies.`,
    `Chaque semaine, choisis combien d’**actions détenir** pour compenser : c’est ton delta. Volatilité ${Math.round(cfg.sig * 100)} %${cfg.cost ? `, frais de ${fr(cfg.cost * 1e4)} bps à chaque achat ou vente` : ''}.`,
    level === 1 ? 'À ce niveau, le delta théorique est affiché : observe comment il bouge avec le cours.' : level === 2 ? 'Estime le delta : environ 0,5 à la monnaie, vers 1 loin au-dessus du strike, vers 0 loin en dessous. La correction tombe après chaque semaine.' : 'Aucune aide : à toi de sentir le gamma près de l’échéance.'],
  ['Écart moyen au delta sous 0,22', 'Sous 0,13', 'Sous 0,07'], week);

  function week(feedback = '') {
    const S = path[t], d = deltaAt(S, t, level);
    el.combo.textContent = `S${t + 1}/${STEPS}`;
    el.main.innerHTML = `<div class="q hedge">
      <div class="px"><b>${fr(S)}</b><em class="${S >= 100 ? 'up' : 'down'}">${signed(S - 100)} vs strike</em></div>
      ${lines([{ v: path.slice(0, t + 1), cls: 'spot' }, { v: Array(STEPS + 1).fill(100), cls: 'ref' }], { n: STEPS + 1, min: Math.min(75, ...path.slice(0, t + 1)), max: Math.max(125, ...path.slice(0, t + 1)) })}
      <p class="muted">${level === 1 ? `Delta théorique : <b>${fr(d)}</b>. ` : ''}${feedback}</p>
      <label class="slide"><span>Actions détenues</span><output>${shares}</output><input type="range" min="0" max="1000" step="10" value="${shares}" aria-label="Actions détenues"></label>
      <div class="nudge">${[-100, -10, 10, 100].map(x => `<button data-x="${x}">${signed(x, 0)}</button>`).join('')}</div></div>`;
    el.foot.innerHTML = `<button class="btn big">${t < STEPS - 1 ? 'Passer à la semaine suivante' : 'Aller à l’échéance'}</button>`;
    const range = $('input', el.main), out = $('output', el.main);
    const set = v => { shares = Math.max(0, Math.min(1000, v)); range.value = shares; out.textContent = shares; };
    range.oninput = () => set(+range.value);
    $$('[data-x]', el.main).forEach(b => b.onclick = () => { set(shares + +b.dataset.x); sound('tick'); });
    $('button', el.foot).onclick = () => {
      hedges.push(shares / 1000); sound('tick');
      const note = cfg.feedback && level > 1 ? `Semaine passée : delta théorique <b>${fr(d)}</b>, tu avais <b>${fr(shares / 1000)}</b>.` : '';
      if (++t < STEPS) week(note); else expiry();
    };
  }
  function expiry() {
    const r = hedgeResult(path, hedges, level), k = x => `${signed(x, 0)} €`;
    el.finish(r.stars, {
      lines: [`L’action finit à **${fr(path[STEPS])}**. Écart moyen au delta théorique : **${fr(r.gap)}**.`,
        `Avec ta couverture : **${k(r.pnl)}**. Sans rien faire : **${k(r.naked)}**.`,
        `Prime ${k(r.premium)}, call payé ${k(-r.payoff)}, actions ${k(r.gains)}${r.fees ? `, frais ${k(-r.fees)}` : ''}.`],
      tip: 'Couvrir, ce n’est pas gagner plus : c’est rendre le résultat prévisible. La banque vit de la marge facturée au client, pas du pari.',
    });
  }
  return el;
}

export function arbitrage(level, ctx) {
  const el = shell('arbitrage', level, ctx), rounds = arbRounds(level, ctx.seed), SECONDS = [50, 55, 60][level - 1];
  let i = 0, ok = 0, left = 0;
  el.intro([level === 1 ? 'Trois taux de change. S’ils ne sont pas cohérents, **tourner en rond rapporte**. Convertis de devise en devise jusqu’à revenir au départ.'
    : level === 2 ? 'Call, put et action doivent respecter `C − P = S − K` (taux nul). Sinon, **achète ce qui est trop bas, vends ce qui est trop cher**.'
      : 'Devises et options, avec des fourchettes : tu achètes à l’**ask**, tu vends au **bid**. Certains écarts ne couvrent pas la fourchette.',
  `6 tableaux, ${SECONDS} secondes chacun. Parfois, il n’y a rien à faire.`],
  ['4 tableaux justes', '5 tableaux justes', '6 sur 6'], round);

  function round() {
    const r = rounds[i];
    el.stop(); left = SECONDS;
    el.combo.textContent = `${left} s`;
    el.every(1000, () => { el.combo.textContent = `${--left} s`; if (left <= 0) verdict(false, 'Trop lent : le marché s’est réajusté.'); });
    el.foot.className = '';
    (r.kind === 'fx' ? fx : parity)(r);
  }
  const header = () => `<div class="meta"><span class="muted">Tableau ${i + 1} sur 6</span><span class="muted">${ok} juste${ok > 1 ? 's' : ''}</span></div>`;

  function fx(r) {
    const start = r.cur[0];
    let trail = [start];
    const q = x => r.spread ? `<b>${fr(x.bid, 4)}</b><b>${fr(x.ask, 4)}</b>` : `<b>${fr(x.bid, 4)}</b>`;
    const draw = () => {
      const at = trail.at(-1), closed = trail.length > 1 && at === start;
      el.main.innerHTML = `<div class="q">${header()}
        <table class="quotes"><tr><th>Paire</th>${r.spread ? '<th>Bid</th><th>Ask</th>' : '<th>Cours</th>'}</tr>${r.quotes.map(x => `<tr><td>${x.base}/${x.quote}</td><td>${q(x).replace('</b><b>', '</b></td><td><b>')}</td></tr>`).join('')}</table>
        <p class="muted">1 EUR/USD = 1,09 veut dire : 1 EUR vaut 1,09 USD. Tu pars avec 1 000 000 ${start}.</p>
        <p class="trail">${trail.map(c => `<span>${c}</span>`).join('<i></i>')}</p>
        <div class="hops">${closed ? '' : r.cur.filter(c => c !== at).map(c => `<button data-c="${c}">Convertir en ${c}</button>`).join('')}</div>
        ${trail.length > 1 ? '<button class="link undo">Recommencer le trajet</button>' : ''}</div>`;
      el.foot.innerHTML = closed ? '<button class="btn big go">Exécuter la boucle</button>' : '<button class="btn ghost none">Pas d’arbitrage</button>';
      $$('[data-c]', el.main).forEach(b => b.onclick = () => { trail.push(b.dataset.c); sound('tick'); draw(); });
      $('.undo', el.main)?.addEventListener('click', () => { trail = [start]; draw(); });
      $('.go', el)?.addEventListener('click', () => {
        const end = trail.slice(1).reduce((x, c, k) => x * r.rate(trail[k], c), 1e6), gain = end - 1e6, win = gain > 1000;
        verdict(win, `Tu finis avec **${fr(end, 0)} ${start}**, soit ${signed(gain, 0)}.${win ? '' : r.best ? ' La boucle dans l’autre sens gagnait.' : ' Ce tableau était cohérent.'}`);
      });
      $('.none', el)?.addEventListener('click', () => verdict(!r.best, r.best ? 'Il y avait une boucle gagnante.' : (r.spread ? 'Juste : aucun sens ne couvre la fourchette.' : 'Juste : les trois cours étaient cohérents.')));
    };
    draw();
  }

  function parity(r) {
    const pos = { call: 0, put: 0, stock: 0 };
    const rows = [['call', 'Call'], ['put', 'Put'], ['stock', 'Action']];
    const price = x => r.spread ? `<td>${fr(x.bid)}</td><td>${fr(x.ask)}</td>` : `<td>${fr(x.bid)}</td>`;
    el.main.innerHTML = `<div class="q">${header()}
      <table class="quotes"><tr><th>Strike ${r.K}</th>${r.spread ? '<th>Bid</th><th>Ask</th>' : '<th>Prix</th>'}</tr>${rows.map(([k, n]) => `<tr><td>${n}</td>${price(r[k])}</tr>`).join('')}</table>
      <p class="muted">Échéance 1 an, taux nul. Compose ta position.</p>
      <div class="legsel">${rows.map(([k, n]) => `<div><span>${n}</span>${[[-1, 'Vendre'], [0, 'Rien'], [1, 'Acheter']].map(([v, t]) => `<button data-l="${k}" data-v="${v}" class="${v === 0 ? 'on' : ''}">${t}</button>`).join('')}</div>`).join('')}</div></div>`;
    el.foot.innerHTML = '<button class="btn big go" disabled>Exécuter</button><button class="btn ghost none">Pas d’arbitrage</button>';
    $$('[data-l]', el.main).forEach(b => b.onclick = () => {
      pos[b.dataset.l] = +b.dataset.v; sound('tick');
      $$(`[data-l="${b.dataset.l}"]`, el.main).forEach(x => x.classList.toggle('on', x === b));
      $('.go', el).disabled = !Object.values(pos).some(Boolean);
    });
    $('.go', el).onclick = () => {
      const a = r.answer, win = !!a && ['call', 'put', 'stock'].every(k => pos[k] === a[k]);
      const why = !a ? 'Aucune combinaison ne couvrait les coûts ici.' : win ? `Profit sûr de **${fr(r.gain)} €** par action, quel que soit le cours final.`
        : `Il fallait ${a.call > 0 ? 'acheter' : 'vendre'} le call, ${a.put > 0 ? 'acheter' : 'vendre'} le put et ${a.stock > 0 ? 'acheter' : 'vendre'} l’action : +${fr(r.gain)} € sans risque.`;
      verdict(win, why);
    };
    $('.none', el).onclick = () => verdict(!r.answer, r.answer ? `Il y avait ${fr(r.gain)} € à prendre.` : 'Juste : la parité tient, aux coûts près.');
  }

  function verdict(win, text) {
    el.stop(); if (win) ok++;
    sound(win ? 'ok' : 'bad', ok);
    $$('main button', el).forEach(b => b.disabled = true);
    el.foot.className = 'feedback ' + (win ? 'ok' : 'ko');
    el.foot.innerHTML = `<div class="fb"><h3>${win ? 'Encaissé.' : 'Raté.'}</h3><p>${md(text)}</p></div><button class="btn big next">Continuer</button>`;
    $('.next', el).onclick = () => {
      el.foot.className = '';
      if (++i < rounds.length) return round();
      el.finish(arbStars(ok), { lines: [`**${ok} tableau${ok > 1 ? 'x' : ''} juste${ok > 1 ? 's' : ''}** sur 6.`], tip: 'En vrai, ces écarts durent quelques millisecondes : ce sont des machines qui les ferment, et c’est ce qui fait tenir les relations de parité.' });
    };
  }
  return el;
}
export { rng };
