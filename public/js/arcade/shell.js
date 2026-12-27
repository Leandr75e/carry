// Cadre commun des jeux à niveaux : écran de départ, chrono, étoiles de fin
import * as store from '../store.js';
import { $, $$, md, sound, confetti, overlay, countUp } from '../fx.js';
import { celebrate } from '../session.js';
import { byGame } from './catalog.js';

export const fr = (x, n = 2) => Number(x).toLocaleString('fr-FR', { maximumFractionDigits: n });
export const signed = (x, n = 2) => (x >= 0 ? '+' : '−') + fr(Math.abs(x), n);
const STAR = 'M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5-5.9-3.2-5.9 3.2 1.2-6.5L2.5 9.4l6.6-.9z';
export const starsHTML = (n, cls = '') => `<span class="stars ${cls}" role="img" aria-label="${n} étoile${n > 1 ? 's' : ''} sur 3">${[1, 2, 3].map(i => `<svg viewBox="0 0 24 24" class="${i <= n ? 'on' : ''}" style="--i:${i}"><path d="${STAR}"/></svg>`).join('')}</span>`;

export function shell(game, level, ctx) {
  const g = byGame[game];
  const el = overlay(`<header class="bar"><button class="x" aria-label="Quitter">✕</button><h2>${g.nom}</h2><span class="combo" aria-live="polite"></span></header><main></main><footer></footer>`, 'game arcade g-' + game);
  el.timers = [];
  const close = el.close;
  el.close = () => { el.timers.forEach(clearInterval); el.timers = []; close(); ctx.onClose?.(); };
  $('.x', el).onclick = el.close;
  el.main = $('main', el); el.foot = $('footer', el); el.combo = $('.combo', el);
  el.every = (ms, fn) => { const t = setInterval(fn, ms); el.timers.push(t); return t; };
  el.stop = () => { el.timers.forEach(clearInterval); el.timers = []; };
  // écran de départ : la règle, puis les objectifs
  el.intro = (html, goals, start) => {
    el.main.innerHTML = `<div class="q intro"><h3>${ctx.daily ? 'Défi du jour' : `Niveau ${level} : ${g.levels[level - 1]}`}</h3>${md2(html)}
      <ul class="goals">${goals.map((t, i) => `<li>${starsHTML(i + 1, 'mini')}<span>${md(t)}</span></li>`).join('')}</ul></div>`;
    el.foot.innerHTML = '<button class="btn big">Commencer</button>';
    $('button', el.foot).onclick = () => { sound('tick'); el.foot.innerHTML = ''; start(); };
  };
  el.finish = (stars, { title, lines = [], tip = '' }) => {
    el.stop(); el.combo.textContent = '';
    ctx.onStars?.(stars);
    const r = store.arcadeResult(`${game}:${level}`, stars, ctx.daily);
    celebrate(store.gain(r.xp));
    if (stars === 3) confetti(); sound(stars ? 'stars' : 'bad', stars);
    el.main.innerHTML = `<div class="q summary">${starsHTML(stars, 'pop')}
      <h1>${title || ['Pas encore', 'C’est un début', 'Belle exécution', 'Sans faute'][stars]}</h1>
      ${lines.map(l => `<p>${md(l)}</p>`).join('')}
      <p class="xpline">${r.xp ? `+<b>0</b> XP${r.bonus ? ' (défi du jour compris)' : ''}` : stars ? 'Plus d’XP sur ce niveau aujourd’hui' : 'Une étoile pour gagner de l’XP'}</p>
      ${tip ? `<p class="tip">${md(tip)}</p>` : ''}</div>`;
    if (r.xp) countUp($('.xpline b', el), r.xp);
    el.main.scrollTop = 0;
    const next = !ctx.daily && !ctx.career && stars && level < 3;
    el.foot.className = '';
    el.foot.innerHTML = `${next ? '<button class="btn big nx">Niveau suivant</button>' : ''}<button class="btn ${next ? 'ghost' : 'big'} done">${ctx.career ? 'Retour à la tour' : 'Terminer'}</button>${ctx.daily ? '' : '<button class="link again">Rejouer</button>'}`;
    $('.done', el).onclick = el.close;
    $('.again', el)?.addEventListener('click', () => ctx.relaunch(level));
    $('.nx', el)?.addEventListener('click', () => ctx.relaunch(level + 1));
  };
  return el;
}
const md2 = s => [].concat(s).map(p => `<p>${md(p)}</p>`).join('');

export const newSeed = () => (Math.random() * 2 ** 31) | 0;

// petite courbe : séries [{v:[...], cls}] sur une même échelle
export function lines(seriesList, { w = 340, h = 130, pad = 8, min, max, n } = {}) {
  const all = seriesList.flatMap(s => s.v);
  const lo = min ?? Math.min(...all), hi = max ?? Math.max(...all), span = hi - lo || 1;
  const len = n || Math.max(...seriesList.map(s => s.v.length));
  const pt = (v, i) => `${(pad + i * (w - 2 * pad) / Math.max(1, len - 1)).toFixed(1)},${(h - pad - (v - lo) / span * (h - 2 * pad)).toFixed(1)}`;
  return `<svg viewBox="0 0 ${w} ${h}" class="plot" role="img">${seriesList.map(s => `<polyline class="${s.cls || ''}" points="${s.v.map(pt).join(' ')}"/>`).join('')}</svg>`;
}
export { $, $$ };
