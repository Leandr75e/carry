// La carrière : une tour à gravir, des missions à chaque étage et un boss au sommet ; plus le défi du jour
import * as store from '../store.js';
import { mixer } from '../mix.js';
import { ITEMS } from '../pool.js';
import { generate } from '../content/gen.js';
import { runSession, celebrate } from '../session.js';
import { $, $$, esc, md, sound, confetti, overlay, toast } from '../fx.js';
import { CAT, byGame, FLOORS, DAILY_GAMES, unlocked, floorDone, floorOpen, currentFloor } from './catalog.js';
import { shell, starsHTML, newSeed } from './shell.js';
import { structure, hedge, arbitrage } from './options-games.js';
import { exec, ptf, kelly, arret, paires } from './desk-games.js';
import { algo } from './algo-game.js';

const RUN = { structure, hedge, arbitrage, exec, ptf, kelly, arret, paires, algo };

export const ICONS = {
  paires: '<rect x="3" y="5" width="8" height="12" rx="2"/><rect x="13" y="7" width="8" height="12" rx="2"/>',
  arret: '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M9 9h.01M15 15h.01M12 12h.01" stroke-width="3"/>',
  arbitrage: '<path d="M12 4 20 18H4Z"/><path d="M9.5 12.5 12 10l2.5 2.5"/>',
  structure: '<path d="M3 17h7l5-10h6"/><path d="M3 12h18" stroke-dasharray="2 3"/>',
  hedge: '<path d="M12 3 20 6v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6Z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
  kelly: '<circle cx="12" cy="12" r="8.5"/><path d="M9.5 9.5h5M9 12h5m1.5-3.5a5 5 0 1 0 0 7"/>',
  exec: '<path d="M4 6h16M4 10h11M4 14h14M4 18h7"/>',
  ptf: '<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5V12l6 6"/>',
  algo: '<rect x="5" y="8" width="14" height="11" rx="3"/><path d="M12 8V4M9 13h.01M15 13h.01M9 16h6"/>',
};
export const icon = id => `<svg viewBox="0 0 24 24" class="gicon">${ICONS[id]}</svg>`;
const key = (m) => `${m.game}:${m.level}`;

export function launch(game, level, ctx = {}) {
  let el;
  const base = { ...ctx, seed: ctx.seed ?? newSeed() };
  base.relaunch = lv => { const done = ctx.onClose; base.onClose = null; el.close(); launch(game, lv, { ...ctx, seed: undefined, onClose: done }); };
  el = RUN[game](level, base);
  return el;
}

/* ---------- Défi du jour ---------- */
export function dailyChallenge(day = store.dkey()) {
  const n = Math.round(Date.parse(day + 'T12:00Z') / 864e5);
  const game = DAILY_GAMES[n % DAILY_GAMES.length], a = store.state().arcade;
  const level = a[`${game}:2`] ? 3 : a[`${game}:1`] ? 2 : 1;
  return { game, level, seed: store.hash('defi' + day) % 2147483647, done: store.state().challenge[day] || 0, nom: byGame[game].nom };
}
export function playChallenge(onClose) {
  const c = dailyChallenge();
  // déjà réussi : on peut rejouer, sur le même tirage, sans bonus
  return launch(c.game, c.level, { seed: c.seed, daily: true, onClose });
}

/* ---------- La tour ---------- */
export const towerStats = () => {
  const s = store.state(), f = currentFloor(s.boss);
  const stars = Object.values(s.arcade).reduce((a, b) => a + b, 0);
  const left = FLOORS[f].missions.filter(m => !s.arcade[key(m)]).length;
  return { f, floor: FLOORS[f], stars, max: CAT.length * 9, left, top: !!s.boss[FLOORS.length - 1] };
};

// Avatar géométrique : une silhouette différente par boss
const avatar = i => {
  const col = ['#2DF5B0', '#E9C46A', '#B794FF', '#FF4D8D'][i % 4];
  const hair = ['M18 30c0-22 44-22 44 0v10l-8-16H26l-8 16Z', 'M20 28c2-18 38-20 40 0l-10-6-22 2Z', 'M16 52V30c0-26 48-26 48 0v22l-8-4V30H24v18Z', 'M22 24h36l-2-10H24Z'][i % 4];
  return `<svg viewBox="0 0 80 80" class="avatar" aria-hidden="true"><circle cx="40" cy="40" r="39" fill="${col}"/><path d="M12 76c3-18 17-22 28-22s25 4 28 22" fill="#07060B"/><circle cx="40" cy="36" r="17" fill="#F7F2E6"/><path d="${hair}" fill="#07060B"/>
    <path d="${i % 2 ? 'M32 35h6M42 35h6' : 'M34 35h.1M46 35h.1'}" stroke="#07060B" stroke-width="3.5" stroke-linecap="round"/>${i % 3 === 2 ? '<g fill="none" stroke="#07060B" stroke-width="1.8"><circle cx="34" cy="35" r="5"/><circle cx="46" cy="35" r="5"/><path d="M39 35h2"/></g>' : ''}
    <path d="${i > 5 ? 'M35 45h10' : 'M35 44c3 3 7 3 10 0'}" stroke="#07060B" stroke-width="2" fill="none" stroke-linecap="round"/><path d="m40 56-4 6 4 12 4-12Z" fill="${col}"/></svg>`;
};

export function tower(onClose) {
  const el = overlay(`<header class="bar"><button class="x" aria-label="Quitter">✕</button><h2>La tour</h2><span class="combo"></span></header><main></main>`, 'game towerview');
  $('.x', el).onclick = () => { el.close(); onClose?.(); };
  const main = $('main', el);

  function draw(scroll) {
    const s = store.state(), t = towerStats();
    $('.combo', el).textContent = `${t.stars} ★`;
    main.innerHTML = `<div class="tower">
      <svg viewBox="0 0 340 74" class="roof" aria-hidden="true"><path d="M170 4v22M162 26h16M120 74V44h24V30h52v14h24v30"/><circle cx="170" cy="5" r="3"/></svg>
      ${FLOORS.map((fl, i) => i).reverse().map(i => {
        const fl = FLOORS[i], open = floorOpen(s.boss, i), ready = open && floorDone(s.arcade, i), beaten = !!s.boss[i];
        return `<section class="floor-row ${open ? '' : 'closed'} ${i === t.f && !t.top ? 'here' : ''} ${beaten ? 'beaten' : ''}" data-floor="${i}">
          <h3><span>${i + 1}</span>${fl.nom}</h3>
          <div class="windows" style="--n:${fl.missions.length}">${fl.missions.map(m => `<button class="win ${s.arcade[key(m)] ? 'lit' : ''}" data-m="${key(m)}" ${open ? '' : 'disabled'} aria-label="${byGame[m.game].nom}, niveau ${m.level}, ${s.arcade[key(m)] || 0} étoiles">
            ${icon(m.game)}<span>${byGame[m.game].nom}</span>${starsHTML(s.arcade[key(m)] || 0, 'mini')}</button>`).join('')}</div>
          <button class="boss ${ready ? (beaten ? 'done' : 'ready') : ''}" data-boss="${i}" ${ready ? '' : 'disabled'}>${avatar(i)}<span><b>${fl.boss}</b><small>${beaten ? 'Battu. Revanche possible' : ready ? 'T’attend. À toi de jouer' : open ? 'Boss : termine d’abord les missions' : 'Étage fermé'}</small></span></button>
        </section>`;
      }).join('')}
      <p class="muted street">Une étoile par mission ouvre la porte du boss. Le battre ouvre l’étage du dessus.</p></div>`;
    $$('[data-m]', main).forEach(b => b.onclick = () => {
      const [g, lv] = b.dataset.m.split(':'); sound('tick');
      launch(g, +lv, { career: true, onClose: () => draw(false) });
    });
    $$('[data-boss]', main).forEach(b => b.onclick = () => bossIntro(+b.dataset.boss, () => draw(true)));
    if (scroll) $(`[data-floor="${t.f}"]`, main)?.scrollIntoView({ block: 'center' });
  }
  draw(true);
  return el;
}

/* ---------- Combat de boss ---------- */
function bossIntro(i, after) {
  const fl = FLOORS[i];
  const o = overlay(`<div class="sheet duel">${avatar(i)}<h2>${fl.boss}</h2><p class="muted">${fl.role}</p><blockquote>${fl.intro}</blockquote>
    <p>Chaque bonne réponse entame sa jauge, et les réponses enchaînées frappent plus fort. Trois erreurs et c’est fini.</p>
    <button class="btn big go">Affronter</button><button class="link no">Pas maintenant</button></div>`, 'dim');
  $('.no', o).onclick = () => o.close();
  $('.go', o).onclick = () => { o.close(); fight(i, after); };
}
export const damage = streak => 20 + 5 * Math.min(3, Math.max(0, streak - 1));

function fight(i, after) {
  const fl = FLOORS[i];
  let hp = fl.hp, lives = 3, streak = 0;
  const proche = it => it.type !== 'code' && it.type !== 'open' && Math.abs(it.d - fl.d) <= 1; // pas d'auto-évaluation face à un boss
  const nextItem = mixer(
    store.shuffle(store.pickItems(it => proche(it) && it.type === 'mcq', 30)),
    store.shuffle(store.pickItems(it => proche(it) && it.type !== 'mcq', 16)),
    () => generate(it => Math.abs(it.d - fl.d) <= 1) || generate(() => true));
  const el = runSession([nextItem()], {
    title: fl.boss, total: 99, silent: true,
    next: () => hp > 0 && lives > 0 ? nextItem() : null,
    onAnswer: (_, good) => {
      if (good) { streak++; const d = damage(streak); hp = Math.max(0, hp - d); hud(`−${d}`); }
      else { streak = 0; lives--; hud(''); }
    },
    onEnd: () => end(hp <= 0),
    onClose: after,
  });
  el.classList.add('fight');
  const bar = document.createElement('div');
  bar.className = 'bosshud';
  $('header', el).after(bar);
  function hud(hit) {
    bar.innerHTML = `${avatar(i)}<div class="hp" role="img" aria-label="Jauge du boss : ${hp} sur ${fl.hp}"><i style="width:${hp / fl.hp * 100}%"></i></div>
      <span class="lives" aria-label="${lives} vies">${[0, 1, 2].map(k => `<b class="${k < lives ? 'on' : ''}">♥</b>`).join('')}</span>${hit ? `<em>${hit}</em>` : ''}`;
    bar.classList.toggle('hit', !!hit);
  }
  hud('');
  function end(won) {
    let prize = { xp: 0, bps: 0 };
    if (won) { prize = store.bossWin(i); if (prize.xp) celebrate(store.gain(prize.xp)); confetti(); sound('win'); } else sound('bad');
    const o = overlay(`<div class="sheet duel">${avatar(i)}<h2>${won ? (i === FLOORS.length - 1 ? 'Tu es au sommet.' : 'Étage validé.') : 'Pas cette fois.'}</h2><blockquote>${won ? fl.win : fl.lose}</blockquote>
      ${prize.xp ? `<p class="xpline">+${prize.xp} XP et ${prize.bps} bps</p>` : ''}
      ${won && prize.xp && i < FLOORS.length - 1 ? `<p>L’étage « ${FLOORS[i + 1].nom} » est ouvert.</p>` : ''}
      <button class="btn big">Retour à la tour</button></div>`, 'dim');
    $('button', o).onclick = () => { o.close(); after(); };
  }
}
export { unlocked, md, esc, toast };
