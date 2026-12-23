import * as store from './store.js';
import { orderOk } from './pool.js';
import { $, $$, md, esc, sound, confetti, countUp, overlay, toast, reward } from './fx.js';
import { editorHTML, bindEditor, runPython, resultHTML } from './editor.js';

const parseNum = s => Number(String(s).replace(/\s/g, '').replace(',', '.').replace('−', '-'));
const fr = x => Number(x).toLocaleString('fr-FR', { maximumFractionDigits: 3 });

export function celebrate(events) {
  for (const e of events) {
    if (e.type === 'day') { confetti(); sound('win'); toast(`<strong>Journée validée.</strong> Série : ${e.streak} jour${e.streak > 1 ? 's' : ''}${e.used ? ` (${e.used} put exercé)` : ''}.`); store.hooks.day?.(); }
    if (e.type === 'level') { confetti(); toast(`<strong>Promotion :</strong> tu passes ${e.name}.`); }
  }
  store.checkBadges().forEach((b, i) => setTimeout(() => toast(`<strong>Badge débloqué :</strong> ${b[1]}`), 900 + i * 700));
}

/* items : liste ; opts : {title, kind, onEnd, timer, next(results) pour le mode adaptatif, total} */
export function runSession(items, opts = {}) {
  const el = overlay('', 'session');
  const total = opts.total || items.length;
  let i = 0, combo = 0, xp = 0, ok = 0, done = 0, timeLeft = opts.timer || 0, clock;
  const r0 = { ...store.state().rating }, c0 = store.composite();
  const quit = () => { clearInterval(clock); el.close(); opts.onClose?.(); };

  el.innerHTML = `<header class="bar"><button class="x" aria-label="Quitter">✕</button>
    <div class="progress"><i></i></div><span class="combo" aria-live="polite"></span></header><main></main><footer></footer>`;
  $('.x', el).onclick = quit;
  const main = $('main', el), foot = $('footer', el);
  if (timeLeft) {
    clock = setInterval(() => { timeLeft--; $('.combo', el).textContent = timeLeft + ' s'; if (timeLeft <= 0) finish(); }, 1000);
  }

  function show() {
    const item = items[i];
    if (!item) return finish();
    $('.progress i', el).style.width = (done / total * 100) + '%';
    foot.className = ''; foot.innerHTML = '';
    main.scrollTop = 0;
    const label = { fin: 'Finance', py: 'Python', quant: 'Probas et stats', logic: 'Brainteaser' }[item.dom];
    const head = `<div class="meta"><span class="tag ${item.dom}">${label}</span><span class="diff" aria-label="Difficulté ${item.d} sur 6">${'<b></b>'.repeat(item.d)}${'<i></i>'.repeat(6 - item.d)}</span></div>`;
    let body = '';
    if (item.type === 'mcq') {
      const order = store.shuffle(item.o.map((_, k) => k));
      body = `<h2>${md(item.q)}</h2>${item.code ? `<pre class="code">${esc(item.code)}</pre>` : ''}
        <div class="opts">${order.map(k => `<button class="opt ${item.kind === 'out' ? 'mono' : ''}" data-k="${k}">${item.kind === 'out' ? esc(item.o[k]) : md(item.o[k])}</button>`).join('')}</div>`;
    } else if (item.type === 'num') {
      body = `<h2>${md(item.q)}</h2><form class="numform"><button type="button" class="pm" aria-label="Changer le signe">±</button>
        <input inputmode="decimal" autocomplete="off" placeholder="Ta réponse" aria-label="Ta réponse"><span>${item.unit || ''}</span><button class="btn">Valider</button></form>`;
    } else if (item.type === 'bug') {
      body = `<h2>${md(item.t)} : touche la ligne qui cloche.</h2><div class="buglines">${item.code.map((l, k) => `<button data-k="${k}"><em>${k + 1}</em>${esc(l) || '&nbsp;'}</button>`).join('')}</div>`;
    } else if (item.type === 'order') {
      const mixed = store.shuffle(item.lines.map((_, k) => k));
      body = `<h2>${md(item.t)} : remets les lignes dans l'ordre.</h2><ol class="built" aria-label="Ton programme"></ol>
        <div class="bank">${mixed.map(k => `<button data-k="${k}">${esc(item.lines[k])}</button>`).join('')}</div><button class="btn check" disabled>Valider l'ordre</button>`;
    } else if (item.type === 'code') {
      body = `<h2>${md(item.t)}</h2><p>${md(item.p)}</p>${editorHTML(item.s)}
        <div class="row"><button class="btn run">Lancer les tests</button><button class="link hint">Indice</button></div><div class="output" aria-live="polite"></div>`;
    }
    main.innerHTML = `<div class="q">${head}${body}</div>`;
    const skip = item.type === 'code' ? 'Voir la solution' : 'Je ne sais pas';
    foot.innerHTML = `${item.h && item.type !== 'code' ? '<button class="link hint">Indice</button>' : '<span></span>'}<button class="link skip">${skip}</button>`;
    $('.skip', foot).onclick = () => resolve(false, true);
    $$('.hint', el).forEach(b => b.onclick = () => toast(md(item.h)));

    if (item.type === 'mcq') $$('.opt', main).forEach(b => b.onclick = () => {
      const good = b.dataset.k === '0';
      b.classList.add(good ? 'ok' : 'ko');
      $(`.opt[data-k="0"]`, main).classList.add('ok');
      resolve(good);
    });
    if (item.type === 'num') {
      const inp = $('input', main);
      $('.pm', main).onclick = () => { inp.value = inp.value.startsWith('-') ? inp.value.slice(1) : '-' + inp.value; inp.focus(); };
      $('form', main).onsubmit = e => {
        e.preventDefault(); if (inp.value.trim() === '') return;
        const v = parseNum(inp.value); if (Number.isNaN(v)) return toast('Entre un nombre, par exemple 12,5.');
        inp.blur(); resolve(Math.abs(v - item.a) <= (item.tol ?? 0.01) + 1e-9);
      };
    }
    if (item.type === 'bug') $$('.buglines button', main).forEach(b => b.onclick = () => {
      const good = +b.dataset.k === item.bug;
      b.classList.add(good ? 'ok' : 'ko'); $(`.buglines [data-k="${item.bug}"]`, main).classList.add('ok');
      resolve(good);
    });
    if (item.type === 'order') {
      const built = $('.built', main), bank = $('.bank', main), check = $('.check', main);
      $$('.bank button', main).forEach(b => b.onclick = () => {
        if (b.parentElement === bank) { const li = document.createElement('li'); li.append(b); built.append(li); }
        else { const li = b.parentElement; bank.append(b); li.remove(); }
        sound('tick'); check.disabled = bank.children.length > 0;
      });
      check.onclick = () => {
        const good = orderOk(item, $$('.built button', main).map(b => +b.dataset.k));
        built.classList.add(good ? 'ok' : 'ko'); check.remove();
        resolve(good);
      };
    }
    if (item.type === 'code') {
      const ta = bindEditor(main), out = $('.output', main), run = $('.run', main);
      let tries = 0;
      run.onclick = async () => {
        run.disabled = true; ta.blur(); out.innerHTML = '<p class="muted loading">Exécution…</p>';
        const r = await runPython(ta.value, item.tests, t => out.innerHTML = `<p class="muted loading">${t}</p>`);
        if (!out.isConnected) return;
        out.innerHTML = resultHTML(r); run.disabled = false; tries++;
        if (!r.error && r.results.length && r.results.every(t => t.ok)) { run.remove(); resolve(true, false, tries > 2 ? .7 : 1); }
        else { sound('bad'); out.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }
      };
    }
  }

  function resolve(good, skipped = false, factor = 1) {
    const item = items[i];
    const fresh = store.answer(item, good); done++;
    if (fresh) combo = good ? combo + 1 : 0; // une question déjà jouée ne touche pas à l'élan
    if (good) { ok++; if (fresh) store.count('combo', combo); }
    const mult = combo >= 5 ? 2 : combo >= 3 ? 1.5 : 1;
    const gained = !fresh || opts.noXp ? 0 : good ? Math.round((6 + item.d * 3) * mult * factor * (item.type === 'code' ? 2 : 1)) : (skipped ? 0 : 2);
    xp += gained;
    sound(good ? 'ok' : 'bad', combo);
    if (!timeLeft) $('.combo', el).textContent = combo >= 3 ? `×${mult} élan` : '';
    $$('.opt, .buglines button, .bank button, .built button, .numform input, .numform button', main).forEach(b => b.disabled = true);
    celebrate(store.gain(gained));
    if (good && gained) reward(`+${gained} XP`);
    opts.onAnswer?.(item, good, gained);

    let answerTxt = '';
    if (!good) {
      if (item.type === 'num') answerTxt = `<p>Réponse : <strong>${Number(item.a).toLocaleString('fr-FR', { maximumFractionDigits: item.unit === 'contrats' ? 0 : item.tol < .005 ? 4 : 2 })} ${item.unit || ''}</strong></p>`;
      if (item.type === 'order') answerTxt = `<pre class="code">${esc(item.lines.join('\n'))}</pre>`;
      if (item.type === 'code') answerTxt = `<pre class="code">${esc(item.sol)}</pre>`;
      if (skipped && item.type === 'mcq') $(`.opt[data-k="0"]`, main).classList.add('ok');
      if (skipped && item.type === 'bug') $(`.buglines [data-k="${item.bug}"]`, main).classList.add('ok');
    }
    foot.className = 'feedback ' + (good ? 'ok' : 'ko');
    foot.innerHTML = `<div class="fb"><h3>${good ? ['Exécuté.', 'Dans le mille.', 'Bien joué.', 'Propre.'][done % 4] : skipped ? 'La voici.' : 'Pas tout à fait.'}<span>${gained ? `+${gained} XP` : !fresh ? 'Déjà joué' : opts.noXp ? 'Plafond du jour' : ''}</span></h3>
      ${answerTxt}${item.fix && item.type === 'bug' ? `<p>Correction : <code>${esc(item.fix.trim())}</code></p>` : ''}${item.e ? `<p>${md(item.e)}</p>` : ''}</div>
      <button class="btn big next">Continuer</button>`;
    $('.next', foot).onclick = () => {
      i++;
      if (opts.next && done < total) items.push(opts.next(item, good));
      show();
    };
  }

  function finish() {
    clearInterval(clock);
    if (!el.isConnected) return;
    if (opts.kind === 'lesson' && done && ok / done >= .6) store.count('lesson');
    opts.onEnd?.({ ok, done, xp });
    if (opts.silent) { el.close(); return; }
    celebrate([]);
    const s = store.state(), c1 = store.composite(), pct = done ? Math.round(ok / done * 100) : 0;
    if (pct >= 80 && done >= 4) { confetti(); sound('win'); }
    const moves = Object.entries(store.DOMS).filter(([k]) => Math.round(s.rating[k]) !== Math.round(r0[k]))
      .map(([k, n]) => { const d = Math.round(s.rating[k] - r0[k]); return `<li><span>${n}</span><b>${Math.round(s.rating[k])}</b><em class="${d >= 0 ? 'up' : 'down'}">${d >= 0 ? '▲' : '▼'} ${Math.abs(d)}</em></li>`; }).join('');
    const t = store.today();
    el.innerHTML = `<main class="summary"><h1>${pct >= 80 ? 'Clôture en forte hausse' : pct >= 50 ? 'Clôture dans le vert' : 'Séance volatile'}</h1>
      <p class="muted">${opts.title || 'Séance'} : ${ok} bonne${ok > 1 ? 's' : ''} réponse${ok > 1 ? 's' : ''} sur ${done}</p>
      <div class="bigxp"><b>0</b><span>XP gagnés</span></div>
      <ul class="moves">${moves}</ul>
      <p class="cote">Ta cote : <b>${c1}</b> <em class="${c1 >= c0 ? 'up' : 'down'}">${c1 >= c0 ? '+' : ''}${c1 - c0}</em></p>
      <div class="goalbar"><i style="width:${Math.min(100, t.xp / s.dailyGoal * 100)}%"></i></div>
      <p class="muted">${store.dayDone() ? 'Objectif du jour atteint. Reviens demain pour garder ta série.' : `Encore ${s.dailyGoal - t.xp} XP pour valider ta journée.`}</p></main>
      <footer><button class="btn big">Terminer</button></footer>`;
    countUp($('.bigxp b', el), xp);
    $('footer button', el).onclick = quit;
  }
  show();
  return el;
}
