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

let ac;
function tone(freq, t, dur, type = 'sine', vol = .09) {
  const o = ac.createOscillator(), g = ac.createGain();
  o.type = type; o.frequency.value = freq;
  g.gain.setValueAtTime(vol, ac.currentTime + t);
  g.gain.exponentialRampToValueAtTime(.001, ac.currentTime + t + dur);
  o.connect(g).connect(ac.destination); o.start(ac.currentTime + t); o.stop(ac.currentTime + t + dur);
}
export function sound(kind, combo = 0) {
  navigator.vibrate?.(kind === 'bad' ? [30, 40, 30] : 12);
  if (!state().sound) return;
  try {
    ac ||= new (window.AudioContext || window.webkitAudioContext)();
    ac.resume();
    const up = 2 ** (Math.min(combo, 8) / 12);
    if (kind === 'ok') { tone(660 * up, 0, .12, 'triangle'); tone(990 * up, .08, .2, 'triangle'); }
    if (kind === 'bad') { tone(196, 0, .18, 'sawtooth', .05); tone(147, .1, .25, 'sawtooth', .05); }
    if (kind === 'win') [523, 659, 784, 1047].forEach((f, i) => tone(f, i * .09, .3, 'triangle'));
    if (kind === 'tick') tone(1200, 0, .04, 'square', .03);
  } catch {}
}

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
