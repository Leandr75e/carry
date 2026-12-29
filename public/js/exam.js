// Partiel blanc chronométré : aucune correction pendant l'épreuve, tout est rendu à la fin.
import * as store from './store.js';
import { ITEMS } from './pool.js';
import { DERIV_GEN, DERIV_UNITS } from './content/deriv.js';
import { buildExam } from './mix.js';
import { $, $$, md, esc, sound, confetti, overlay, toast } from './fx.js';
import { celebrate, badge } from './session.js';

export const EXAM_MINUTES = 30;
const parseNum = s => Number(String(s).replace(/\s/g, '').replace(',', '.').replace('−', '-'));
const show = (it, v) => `${Number(v).toLocaleString('fr-FR', { maximumFractionDigits: it.unit === 'contrats' ? 0 : it.tol < .005 ? 4 : 2 })} ${it.unit || ''}`;
const unitName = u => DERIV_UNITS.find(x => x.id === u)?.nom || u;

export function startExam(onClose) {
  const items = buildExam(DERIV_GEN, ITEMS.filter(i => i.dom === 'fin' && i.type === 'mcq' && i.u?.startsWith('d_')), DERIV_UNITS.map(u => u.id));
  const answers = items.map(() => ''), orders = items.map(it => it.type === 'mcq' ? store.shuffle(it.o.map((_, k) => k)) : null);
  const end = Date.now() + EXAM_MINUTES * 60000; // l'heure de fin tient même si l'iPhone met l'app en veille
  const el = overlay(`<header class="bar"><button class="x" aria-label="Abandonner">✕</button><div class="progress"><i></i></div><span class="combo clock"></span></header><main></main><footer></footer>`, 'session exam');
  const main = $('main', el), foot = $('footer', el), clock = $('.clock', el);
  let i = 0, armed = 0, done = false;
  const quit = () => { clearInterval(timer); el.close(); celebrate([]); onClose?.(); };
  $('.x', el).onclick = () => {
    if (done || Date.now() - armed < 3000) return quit();
    armed = Date.now(); toast('Touche encore ✕ pour abandonner la copie.');
  };
  const tick = () => {
    if (!el.isConnected) return clearInterval(timer);
    const left = Math.max(0, Math.round((end - Date.now()) / 1000));
    clock.textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
    if (!left) finish();
  };
  const timer = setInterval(tick, 1000);

  function question() {
    const it = items[i];
    $('.progress i', el).style.width = (i / items.length * 100) + '%';
    main.scrollTop = 0;
    const body = it.type === 'mcq'
      ? `<div class="opts">${orders[i].map(k => `<button class="opt ${answers[i] === k ? 'sel' : ''}" data-k="${k}" aria-pressed="${answers[i] === k}">${md(it.o[k])}</button>`).join('')}</div>`
      : `<form class="numform"><button type="button" class="pm" aria-label="Changer le signe">±</button>
          <input inputmode="decimal" autocomplete="off" placeholder="Ta réponse" aria-label="Ta réponse" value="${esc(String(answers[i]))}"><span>${it.unit || ''}</span></form>`;
    main.innerHTML = `<div class="q"><div class="meta"><span class="tag fin">${unitName(it.u)}</span>${badge(it)}<span class="muted">${i + 1} / ${items.length}</span></div><h2>${md(it.q)}</h2>${body}</div>`;
    foot.innerHTML = `<div class="examnav"><button class="btn ghost prev" ${i ? '' : 'disabled'}>Précédent</button><button class="btn next">${i < items.length - 1 ? 'Suivant' : 'Rendre la copie'}</button></div>`;
    if (it.type === 'mcq') $$('.opt', main).forEach(b => b.onclick = () => {
      answers[i] = +b.dataset.k; sound('tick');
      $$('.opt', main).forEach(x => { x.classList.toggle('sel', x === b); x.setAttribute('aria-pressed', x === b); });
    });
    else {
      const inp = $('input', main);
      inp.oninput = () => answers[i] = inp.value.trim();
      $('.pm', main).onclick = () => { inp.value = inp.value.startsWith('-') ? inp.value.slice(1) : '-' + inp.value; inp.oninput(); inp.focus(); };
      $('form', main).onsubmit = e => { e.preventDefault(); $('.next', foot).click(); };
    }
    $('.prev', foot).onclick = () => { i--; question(); };
    $('.next', foot).onclick = () => { if (i < items.length - 1) { i++; question(); } else finish(); };
  }

  function finish() {
    if (done) return;
    done = true; clearInterval(timer);
    const graded = items.map((it, k) => {
      const a = answers[k], blank = a === '';
      const good = !blank && (it.type === 'mcq' ? a === 0 : Math.abs(parseNum(a) - it.a) <= it.tol + 1e-9);
      return { it, a, blank, good };
    });
    const note = graded.filter(g => g.good).length, used = Math.min(EXAM_MINUTES, Math.ceil((EXAM_MINUTES * 60000 - (end - Date.now())) / 60000));
    graded.forEach(g => { if (!g.blank) store.answer(g.it, g.good); });
    (store.state().exams ||= []).push({ date: store.dkey(), note, total: items.length, min: used });
    store.save();
    el.classList.add('done');
    celebrate(store.gain(note * 8));
    const fautes = {};
    graded.filter(g => !g.good).forEach(g => fautes[g.it.u] = (fautes[g.it.u] || 0) + 1);
    const weak = Object.keys(fautes).sort((a, b) => fautes[b] - fautes[a]).slice(0, 4).map(unitName); // les quatre chapitres les plus faibles
    if (note >= items.length * .7) { confetti(); sound('win'); }
    clock.textContent = ''; $('.progress i', el).style.width = '100%';
    main.scrollTop = 0;
    main.innerHTML = `<div class="q examdone"><div class="bigxp"><b>${note}</b><span>sur ${items.length}, en ${used} min</span></div>
      <p>${weak.length ? `À retravailler : ${weak.join(', ')}.` : 'Copie parfaite.'}</p>
      ${graded.map((g, k) => `<details class="${g.good ? 'ok' : 'ko'}"><summary><b>${g.good ? '✓' : '✗'}</b> ${k + 1}. ${unitName(g.it.u)}</summary>
        <div><p>${md(g.it.q)}</p>
        <p class="muted">Ta réponse : ${g.blank ? 'aucune' : g.it.type === 'mcq' ? md(g.it.o[g.a]) : esc(String(g.a))}</p>
        <p>Attendu : <strong>${g.it.type === 'mcq' ? md(g.it.o[0]) : show(g.it, g.it.a)}</strong></p>
        ${g.it.e ? `<p>${md(g.it.e)}</p>` : ''}</div></details>`).join('')}</div>`;
    foot.innerHTML = '<button class="btn big">Terminer</button>';
    $('button', foot).onclick = quit;
  }
  tick(); question();
  return el;
}
