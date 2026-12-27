import { state } from './store.js';
export const $ = (s, el = document) => el.querySelector(s);
export const $$ = (s, el = document) => [...el.querySelectorAll(s)];
export const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// Code en lecture : chaque ligne revient à la ligne en gardant son indentation, rien ne sort de l'écran
export const codeHTML = (code, cls = '', part = esc) => `<pre class="code ${cls}">${code.replace(/\n+$/, '').split('\n').map(l => {
  const t = l.trimStart();
  return `<span class="cl" style="--i:${l.length - t.length}">${t ? part(t) : ' '}</span>`;
}).join('')}</pre>`;
// Mini-markdown : ``` blocs, `code`, **gras**
export function md(s) {
  return String(s).split('```').map((part, i) => i % 2
    ? codeHTML(part.replace(/^\n|\n$/g, ''))
    : esc(part).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br>')).join('');
}
export const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// Tous les sons sont synthétisés : rien à télécharger, ils marchent hors ligne.
let ac, dernier = 0;
const FORT = 1.7; // volume général
function audio() {
  ac ||= new (window.AudioContext || window.webkitAudioContext)();
  if (ac.state !== 'running') ac.resume()?.catch?.(() => {});
}
function tone(freq, t, dur, type = 'sine', vol = .09, to = 0) {
  const o = ac.createOscillator(), g = ac.createGain(), at = ac.currentTime + t;
  o.type = type; o.frequency.setValueAtTime(freq, at);
  if (to) o.frequency.exponentialRampToValueAtTime(to, at + dur);
  g.gain.setValueAtTime(.0001, at);
  g.gain.exponentialRampToValueAtTime(vol * FORT, at + .006);
  g.gain.exponentialRampToValueAtTime(.0001, at + dur);
  o.connect(g).connect(ac.destination); o.start(at); o.stop(at + dur + .02);
}
// souffle filtré qui glisse : les balayages et les chocs
function noise(t, dur, vol, from, to) {
  const at = ac.currentTime + t, n = Math.ceil(ac.sampleRate * dur), buf = ac.createBuffer(1, n, ac.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
  const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
  s.buffer = buf; f.type = 'bandpass'; f.Q.value = 1.1;
  f.frequency.setValueAtTime(from, at); f.frequency.exponentialRampToValueAtTime(to, at + dur);
  g.gain.setValueAtTime(.0001, at); g.gain.exponentialRampToValueAtTime(vol * FORT, at + dur * .4); g.gain.exponentialRampToValueAtTime(.0001, at + dur);
  s.connect(f).connect(g).connect(ac.destination); s.start(at);
}
const notes = (liste, pas, dur, type, vol, t0 = 0) => liste.forEach((f, i) => tone(f, t0 + i * pas, dur, type, vol));
const demiTons = n => 2 ** (n / 12);
export const SONS = {
  tap: () => tone(1000, 0, .045, 'sine', .08, 640),
  tick: () => tone(640, 0, .07, 'sine', .12, 990),
  next: () => noise(0, .17, .14, 500, 2800),
  // la note monte avec l'élan
  ok: n => { const up = demiTons(Math.min(n, 8)); tone(660 * up, 0, .12, 'triangle', .12); tone(990 * up, .07, .24, 'triangle', .12); tone(1980 * up, .13, .28, 'sine', .03); },
  bad: () => { tone(230, 0, .16, 'sine', .15, 170); tone(165, .1, .26, 'triangle', .1, 110); },
  combo: n => { const up = demiTons(n >= 5 ? 4 : 0); noise(0, .3, .07, 900, 6500); notes([784, 988, 1175, 1568].map(f => f * up), .055, .2, 'triangle', .08, .08); },
  start: () => { noise(0, .34, .14, 200, 3200); notes([392, 587, 784], .08, .22, 'triangle', .09, .08); },
  coins: () => { for (let i = 0; i < 12; i++) tone(i % 2 ? 1568 : 1319, i * .065, .07, 'square', .04); },
  win: () => { notes([523, 659, 784, 1047], .09, .3, 'triangle', .11); notes([523, 659, 784], 0, .6, 'sine', .05, .36); notes([2093, 2637, 3136], .07, .3, 'sine', .022, .42); },
  level: () => { notes([392, 523, 659, 784, 1047, 1319], .085, .35, 'triangle', .1); notes([523, 784, 1047], 0, .9, 'sine', .06, .52); noise(.45, .7, .06, 2000, 8000); },
  streak: () => { noise(0, .45, .16, 300, 1900); notes([880, 1109, 1319], .13, .55, 'sine', .11, .25); },
  chest: () => { noise(0, .5, .2, 90, 440); notes([523, 698, 880, 1175, 1397], .07, .3, 'triangle', .09, .45); },
  badge: () => { tone(1319, 0, .18, 'sine', .1); tone(1760, .11, .42, 'sine', .1); },
  stars: n => { for (let i = 0; i < n; i++) { tone(1047 * demiTons(i * 4), i * .2, .32, 'triangle', .11); tone(2093 * demiTons(i * 4), i * .2 + .03, .24, 'sine', .03); } },
  flip: () => noise(0, .13, .15, 2000, 500),
  alert: () => tone(880, 0, .11, 'square', .06),
};
const VIBRE = { ok: 14, bad: [30, 40, 30], win: [20, 40, 20, 40, 60], level: [20, 40, 20, 40, 60], stars: [20, 180, 20, 180, 30], chest: [60, 300, 30], tick: 8, alert: 20 };
export function sound(kind, combo = 0) {
  dernier = performance.now();
  if (VIBRE[kind]) navigator.vibrate?.(VIBRE[kind]);
  if (!state().sound) return;
  try { audio(); SONS[kind]?.(combo); } catch {}
}
// Tout bouton qui n'a pas déjà son propre son fait un petit « tap »
if (typeof document !== 'undefined') document.addEventListener('click', e => {
  const b = e.target.closest?.('button, summary, input[type=checkbox]');
  if (!b || b.disabled) return;
  // iOS n'ouvre le son que pendant un geste
  if (state().sound) try { audio(); } catch {}
  const t0 = performance.now();
  setTimeout(() => { if (dernier < t0) sound('tap'); }, 0);
}, true);

export function confetti(n = 130) {
  if (calm()) return;
  const c = document.createElement('canvas'); c.className = 'confetti'; document.body.append(c);
  const x = c.getContext('2d'), W = c.width = innerWidth * 2, H = c.height = innerHeight * 2;
  const col = ['#E9C46A', '#2DF5B0', '#FF4D8D', '#B794FF', '#F7F2E6'];
  // des mini chandeliers plutôt que des confettis
  const P = Array.from({ length: n }, () => ({ x: W / 2 + (Math.random() - .5) * W * .3, y: H * .55, vx: (Math.random() - .5) * 28, vy: -Math.random() * 42 - 8, a: Math.random() * 6, va: (Math.random() - .5) * .3, c: col[Math.random() * col.length | 0], s: 8 + Math.random() * 10 }));
  let t = 0;
  (function loop() {
    x.clearRect(0, 0, W, H);
    for (const p of P) {
      p.vy += 1.1; p.vx *= .985; p.x += p.vx; p.y += p.vy; p.a += p.va;
      x.save(); x.translate(p.x, p.y); x.rotate(p.a); x.fillStyle = p.c;
      x.fillRect(-p.s / 2, -p.s, p.s, p.s * 2); x.fillRect(-1.5, -p.s * 1.9, 3, p.s * 3.8); x.restore();
    }
    if (++t < 120) requestAnimationFrame(loop); else c.remove();
  })();
}

export function countUp(el, to, from = 0, ms = 900, fmt = v => Math.round(v).toLocaleString('fr-FR')) {
  if (calm()) { el.textContent = fmt(to); return; }
  const t0 = performance.now();
  const step = t => { const k = Math.min(1, (t - t0) / ms), e = 1 - (1 - k) ** 3; el.textContent = fmt(from + (to - from) * e); if (k < 1) requestAnimationFrame(step); };
  el.textContent = fmt(from); requestAnimationFrame(step);
}

// Récompense : le gain s'envole de l'endroit où l'on vient de toucher
let tap = null;
if (typeof addEventListener === 'function') addEventListener('pointerdown', e => { tap = [e.clientX, e.clientY]; }, true);
export function reward(text, good = true) {
  if (calm() || typeof document === 'undefined') return;
  const [x, y] = tap || [innerWidth / 2, innerHeight / 2];
  const add = cls => { const el = document.createElement('div'); el.className = cls; el.setAttribute('aria-hidden', 'true'); el.style.left = x + 'px'; el.style.top = y + 'px'; document.body.append(el); setTimeout(() => el.remove(), 1200); return el; };
  if (good) add('halo');
  add('reward').textContent = text;
}

export function toast(msg) {
  const t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); t.innerHTML = msg; document.body.append(t);
  setTimeout(() => t.classList.add('out'), 2600); setTimeout(() => t.remove(), 3000);
}
export function overlay(html, cls = '') {
  const o = document.createElement('div'); o.className = 'overlay ' + cls; o.innerHTML = html;
  document.body.append(o); document.body.classList.add('locked');
  o.close = () => { o.remove(); if (!$('.overlay')) document.body.classList.remove('locked'); };
  return o;
}

// Chandeliers de la cote
export function candles(days, w = 340, h = 150) {
  if (!days.length) return '';
  const lo = Math.min(...days.map(d => d.l)) - 12, hi = Math.max(...days.map(d => d.h)) + 12;
  const y = v => h - 6 - (v - lo) / (hi - lo) * (h - 12);
  const slot = w / Math.max(days.length, 14), bw = Math.min(14, slot * .62), off = w - days.length * slot;
  const grid = [.25, .5, .75].map(k => `<line x1="0" x2="${w}" y1="${h * k}" y2="${h * k}" class="grid"/>`).join('');
  const bars = days.map((d, i) => {
    const cx = off + i * slot + slot / 2, up = d.c >= d.o, top = y(Math.max(d.o, d.c)), bh = Math.max(3, Math.abs(y(d.o) - y(d.c)));
    return `<g class="cdl ${up ? 'up' : 'down'}" style="--i:${i}"><line x1="${cx}" x2="${cx}" y1="${y(d.h)}" y2="${y(d.l)}"/><rect x="${cx - bw / 2}" y="${top}" width="${bw}" height="${bh}" rx="2"/></g>`;
  }).join('');
  const last = days.at(-1);
  return `<svg viewBox="0 0 ${w} ${h}" class="chart" role="img" aria-label="Évolution de ta cote">${grid}<line x1="0" x2="${w}" y1="${y(last.c)}" y2="${y(last.c)}" class="last"/>${bars}</svg>`;
}
