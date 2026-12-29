import * as store from './store.js';
import { orderOk } from './pool.js';
import { $, $$, md, esc, codeHTML, sound, confetti, countUp, overlay, toast, reward } from './fx.js';
import { editorHTML, bindEditor, runPython, resultHTML } from './editor.js';
import { byGame } from './arcade/catalog.js';
import { PALIERS } from './content/blocs.js';
import { aCalculer, deTete } from './effort.js';

// prévient avant de commencer : de tête, ou avec de quoi calculer
export const badge = it => aCalculer(it) ? `<span class="effort ${deTete(it) ? 'tete' : 'papier'}">${deTete(it) ? 'De tête' : 'Calculatrice ou papier'}</span>` : '';
const marge = it => it.marge && it.tol || it.tol >= .05 && ![.5, .51].includes(it.tol) ? `<p class="muted marge">Réponse acceptée ${it.marge || `à ${it.tol.toLocaleString('fr-FR', { maximumSignificantDigits: 2 })} près`}.</p>` : '';
const parseNum = s => Number(String(s).replace(/\s/g, '').replace(',', '.').replace('−', '-'));
const fr = x => Number(x).toLocaleString('fr-FR', { maximumFractionDigits: 3 });
// une sortie de régression garde ses espaces : ce sont ses colonnes
const sortieHTML = it => !it.code ? '' : it.sortie ? `<pre class="code sortie">${esc(it.code)}</pre>` : codeHTML(it.code);
const answerFr = it => `${Number(it.a).toLocaleString('fr-FR', { maximumFractionDigits: it.unit === 'contrats' ? 0 : it.tol < .005 ? 4 : 2 })} ${it.unit || ''}`;

// Pendant une séance, les annonces attendent le bilan : un bandeau masquerait la question.
const pending = [];
export function celebrate(events) {
  for (const e of events) {
    if (e.type === 'day') { confetti(); setTimeout(() => sound('streak'), 850); pending.push(`<strong>Journée validée.</strong> Série : ${e.streak} jour${e.streak > 1 ? 's' : ''}${e.used ? `. ${e.used > 1 ? `${e.used} gels utilisés pour les jours manqués` : '1 gel utilisé pour le jour manqué'} : ta série est gardée` : ''}.`); store.hooks.day?.(); }
    if (e.type === 'gel') pending.push(`<strong>Gel de série gagné</strong> pour 7 jours d'affilée. En réserve : ${e.puts}/2.`);
    if (e.type === 'level') { confetti(); sound('level'); pending.push(`<strong>Promotion :</strong> tu passes ${e.name}.`); }
  }
  store.checkBadges().forEach(b => pending.push(`<strong>Badge débloqué :</strong> ${b[1]}`));
  if (!document.querySelector('.overlay.session:not(.done)')) pending.splice(0).forEach((m, i) => setTimeout(() => { toast(m); if (m.includes('Badge') || m.includes('Gel de série gagné')) sound('badge'); }, i * 900));
}

/* items : liste ; opts : {title, kind, onEnd, timer, next(results) pour le mode adaptatif, total} */
export function runSession(items, opts = {}) {
  const el = overlay('', 'session');
  const total = opts.total || items.length;
  // une séance reprise repart avec ses compteurs, pour que le bilan la couvre en entier
  const acquis = opts.acquis || {};
  let i = 0, combo = 0, xp = acquis.xp || 0, ok = acquis.ok || 0, done = acquis.done || 0, tentes = acquis.tentes || 0, timeLeft = opts.timer || 0, clock;
  const r0 = acquis.r0 || { ...store.state().rating }, c0 = acquis.c0 ?? store.composite();
  const avancer = reste => opts.onProgress?.(reste, { xp, ok, done, tentes, r0, c0 });
  const quit = () => { clearInterval(clock); el.close(); celebrate([]); opts.onClose?.(); };

  el.innerHTML = `<header class="bar"><button class="x" aria-label="Quitter">✕</button>
    <div class="progress"><i></i></div><span class="combo" aria-live="polite"></span></header><main></main><footer></footer>`;
  $('.x', el).onclick = quit;
  const main = $('main', el), foot = $('footer', el);
  if (timeLeft) {
    clock = setInterval(() => { timeLeft--; $('.combo', el).textContent = timeLeft + ' s'; if (timeLeft > 0 && timeLeft <= 5) sound('alert'); if (timeLeft <= 0) finish(); }, 1000);
  }

  function show() {
    const item = items[i];
    if (!item) return finish();
    $('.progress i', el).style.width = (done / total * 100) + '%';
    foot.className = ''; foot.innerHTML = '';
    main.scrollTop = 0;
    const label = item.label ? item.label : item.bloc ? `Bloc Python : ${PALIERS[item.step]}` : item.type === 'game' ? 'Mini-jeu' : item.type === 'open' ? 'Réponse rédigée' : item.type === 'multi' ? 'Calcul en étapes' : item.u?.startsWith('e_') ? 'Économétrie' : item.u?.startsWith('m_') ? 'Macro et micro' : { fin: 'Finance', py: 'Python', quant: 'Probas et stats', logic: 'Brainteaser' }[item.dom];
    const head = `<div class="meta"><span class="tag ${item.dom}">${label}</span>${badge(item)}<span class="diff" aria-label="Difficulté ${item.d} sur 6">${'<b></b>'.repeat(item.d)}${'<i></i>'.repeat(6 - item.d)}</span></div>`;
    let body = '';
    if (item.type === 'mcq') {
      const order = store.shuffle(item.o.map((_, k) => k));
      body = `<h2>${md(item.q)}</h2>${sortieHTML(item)}
        <div class="opts">${order.map(k => `<button class="opt ${item.kind === 'out' ? 'mono' : ''}" data-k="${k}">${item.kind === 'out' ? esc(item.o[k]) : md(item.o[k])}</button>`).join('')}</div>`;
    } else if (item.type === 'num') {
      body = `<h2>${md(item.q)}</h2>${sortieHTML(item)}${marge(item)}<form class="numform"><button type="button" class="pm" aria-label="Changer le signe">±</button>
        <input inputmode="decimal" autocomplete="off" placeholder="Ta réponse" aria-label="Ta réponse"><span>${item.unit || ''}</span><button class="btn">Valider</button></form>`;
    } else if (item.type === 'bug') {
      body = `<h2>${md(item.t)} : touche la ligne qui cloche.</h2><div class="buglines">${item.code.map((l, k) => `<button data-k="${k}"><em>${k + 1}</em>${esc(l) || '&nbsp;'}</button>`).join('')}</div>`;
    } else if (item.type === 'order') {
      const mixed = store.shuffle(item.lines.map((_, k) => k));
      body = `<h2>${md(item.t)} : remets les lignes dans l'ordre.</h2><ol class="built" aria-label="Ton programme"></ol>
        <div class="bank">${mixed.map(k => `<button data-k="${k}">${esc(item.lines[k])}</button>`).join('')}</div><button class="btn check" disabled>Valider l'ordre</button>`;
    } else if (item.type === 'open') {
      body = `<h2>${md(item.q)}</h2><textarea class="answer" rows="6" placeholder="Réponds comme en entretien, en quelques phrases." aria-label="Ta réponse"></textarea>
        <button class="btn reveal-model">Voir le corrigé</button><div class="model" aria-live="polite"></div>`;
    } else if (item.type === 'multi') {
      body = `<p class="context">${md(item.q)}</p><ol class="steps-multi" aria-live="polite"></ol>`;
    } else if (item.type === 'game') {
      body = `<h2>Pause jeu : ${byGame[item.game].nom}</h2><p>${byGame[item.game].sub.replace(/([^.!?])$/, '$1.')} Niveau ${item.level}.</p><button class="btn big play-game">Jouer</button>`;
    } else if (item.type === 'fill') {
      let n = 0;
      // chaque trou est dans un label : toute la zone autour de la case donne le focus
      const trou = () => `<label class="hw"><input class="hole" data-n="${n}" aria-label="Trou ${++n}" size="5" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false"></label>`;
      const code = codeHTML(item.code, 'fill', line => line.split('___').map(esc).reduce((h, part) => h + trou() + part));
      // code fourni (long) : replié, pour que les trous soient visibles d'emblée
      const fourni = item.avant ? `<details class="fourni"><summary>${esc(item.fourni)} est fournie : voir son code</summary>${codeHTML(item.avant)}</details>` : '';
      body = `<h2>Complète les trous</h2><p class="bloc-nom">${md(item.t)}</p>${fourni}${code}
        <div class="tokens" role="group" aria-label="Jetons">${store.shuffle([...item.tokens]).map(t => `<button type="button">${esc(t)}</button>`).join('')}</div><button class="btn check" disabled>Valider</button>`;
    } else if (item.type === 'code') {
      body = `<h2>${md(item.t)}</h2><p>${md(item.p)}</p>${editorHTML(item.s)}
        <div class="row"><button class="btn run">Lancer les tests</button><button class="link hint">Indice</button></div><div class="output" aria-live="polite"></div>`;
    }
    main.innerHTML = `<div class="q">${head}${body}</div>`;
    const skip = item.type === 'code' ? 'Voir la solution' : item.type === 'game' ? 'Passer le jeu' : 'Je ne sais pas';
    foot.innerHTML = `${item.h && item.type !== 'code' ? '<button class="link hint">Indice</button>' : '<span></span>'}<button class="link skip">${skip}</button>`;
    $('.skip', foot).onclick = () => item.type === 'game' ? pass() : resolve(false, true);
    if (aCalculer(item) && !deTete(item) && !opts.next) {
      $('.skip', foot).insertAdjacentHTML('beforebegin', '<button class="link later">Pas de calculatrice : passer</button>');
      $('.later', foot).onclick = () => { sound('next'); pass(); };
    }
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
    if (item.type === 'open') $('.reveal-model', main).onclick = e => {
      e.target.remove(); $('.answer', main).blur(); $('.answer', main).readOnly = true;
      const box = $('.model', main);
      box.innerHTML = `<h3>Corrigé type</h3><p>${md(item.model)}</p><h3>Coche ce que ta réponse contenait</h3>
        ${item.points.map(p => `<label class="point"><input type="checkbox"><span>${md(p)}</span></label>`).join('')}<button class="btn big grade">Je me note</button>`;
      $('.grade', box).onclick = () => {
        const n = $$('input:checked', box).length;
        $$('input', box).forEach(x => x.disabled = true); $('.grade', box).remove();
        resolve(n >= Math.ceil(item.points.length * 2 / 3), false, 1, `<p>${n} point${n > 1 ? 's' : ''} sur ${item.points.length}.</p>`);
      };
      box.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    if (item.type === 'multi') {
      const list = $('.steps-multi', main);
      let k = 0, right = 0;
      const ask = () => {
        const st = item.steps[k], li = document.createElement('li');
        li.innerHTML = `<p><b>${k + 1}.</b> ${md(st.q)}</p><form class="numform"><button type="button" class="pm" aria-label="Changer le signe">±</button>
          <input inputmode="decimal" autocomplete="off" placeholder="Ta réponse" aria-label="Étape ${k + 1}"><span>${st.unit}</span><button class="btn">Valider</button></form>`;
        list.append(li);
        const inp = $('input', li);
        $('.pm', li).onclick = () => { inp.value = inp.value.startsWith('-') ? inp.value.slice(1) : '-' + inp.value; inp.focus(); };
        $('form', li).onsubmit = e => {
          e.preventDefault(); if (inp.value.trim() === '') return;
          const v = parseNum(inp.value); if (Number.isNaN(v)) return toast('Entre un nombre, par exemple 12,5.');
          const good = Math.abs(v - st.a) <= st.tol + 1e-9; if (good) right++;
          inp.blur(); li.className = good ? 'ok' : 'ko';
          li.querySelector('form').outerHTML = `<p class="given">${good ? '✓' : '✗'} Ta réponse : ${esc(inp.value)}. Attendu : <strong>${answerFr(st)}</strong></p><p class="muted">${md(st.e)}</p>`;
          sound(good ? 'ok' : 'bad');
          if (++k < item.steps.length) { ask(); list.lastElementChild.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }
          else resolve(right === item.steps.length, false, 1, `<p>${right} étape${right > 1 ? 's' : ''} sur ${item.steps.length}.</p>`);
        };
      };
      ask();
    }
    if (item.type === 'game') $('.play-game', main).onclick = async () => {
      const { launch } = await import('./arcade/career.js');
      let stars = null;
      launch(item.game, item.level, { onStars: n => stars = Math.max(stars ?? 0, n), onClose: () => {
        if (stars === null) return; // quitté avant la fin : on peut relancer ou passer
        done++; tentes++; if (stars) ok++;
        next();
      } });
    };
    if (item.type === 'fill') {
      const holes = $$('.hole', main), check = $('.check', main);
      let cur = holes[0];
      const clean = v => v.replace(/\s/g, '').replace(/[‘’]/g, "'").replace(/[“”]/g, '"');
      const sync = () => { holes.forEach(h => h.size = Math.max(5, h.value.length + 1)); check.disabled = holes.some(h => !h.value.trim()); };
      holes.forEach(h => { h.onfocus = () => cur = h; h.oninput = sync; });
      // un jeton remplit le trou choisi, puis passe au trou vide suivant
      $$('.tokens button', main).forEach(b => b.onclick = () => {
        cur.value = b.textContent; sound('tick'); sync();
        cur = holes.find(h => !h.value.trim()) || cur;
      });
      check.onclick = () => {
        const bad = holes.filter((h, k) => !item.blanks[k].some(a => clean(a) === clean(h.value)));
        holes.forEach(h => { h.classList.add(bad.includes(h) ? 'ko' : 'ok'); h.readOnly = true; });
        check.remove(); $$('.tokens button', main).forEach(b => b.disabled = true);
        resolve(!bad.length);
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

  function next(item, good) {
    i++;
    avancer(items.slice(i));
    if (opts.next && done < total) items.push(opts.next(item, good));
    show();
  }
  function pass() { done++; next(); }

  function resolve(good, skipped = false, factor = 1, note = '') {
    const item = items[i];
    const fresh = store.answer(item, good); done++;
    if (!skipped) tentes++;
    if (fresh) combo = good ? combo + 1 : 0; // une question déjà jouée ne touche pas à l'élan
    if (good) { ok++; if (fresh) store.count('combo', combo); }
    const mult = combo >= 5 ? 2 : combo >= 3 ? 1.5 : 1;
    const gained = !fresh || opts.noXp ? 0 : good ? Math.round((6 + item.d * 3) * mult * factor * (item.type === 'code' || item.type === 'multi' ? 2 : 1)) : (skipped ? 0 : 2);
    xp += gained;
    avancer(items.slice(i + 1));
    sound(good ? 'ok' : 'bad', combo);
    // un palier d'élan vient d'être franchi
    if (fresh && good && (combo === 3 || combo === 5)) setTimeout(() => sound('combo', combo), 260);
    if (!timeLeft) $('.combo', el).textContent = combo >= 3 ? `×${mult} élan` : '';
    $$('.opt, .buglines button, .bank button, .built button, .numform input, .numform button', main).forEach(b => b.disabled = true);
    celebrate(store.gain(gained));
    if (good && gained) reward(`+${gained} XP`);
    opts.onAnswer?.(item, good, gained);

    let answerTxt = '';
    if (!good) {
      if (item.type === 'num') answerTxt = `<p>Réponse : <strong>${answerFr(item)}</strong></p>`;
      if (item.type === 'multi' && skipped) answerTxt = item.steps.map((st, n) => `<p>${n + 1}. <strong>${answerFr(st)}</strong> : ${md(st.e)}</p>`).join('');
      if (item.type === 'open' && skipped) answerTxt = `<p>${md(item.model)}</p>`;
      if (item.type === 'fill') answerTxt = `<p>Réponses : ${item.blanks.map((b, k) => `${k + 1}. <code>${esc(b[0])}</code>`).join('  ')}</p>`;
      if (item.type === 'order') answerTxt = codeHTML(item.lines.join('\n'));
      if (item.type === 'code') answerTxt = codeHTML(item.sol);
      if (skipped && item.type === 'mcq') $(`.opt[data-k="0"]`, main).classList.add('ok');
      if (skipped && item.type === 'bug') $(`.buglines [data-k="${item.bug}"]`, main).classList.add('ok');
    }
    foot.className = 'feedback ' + (good ? 'ok' : 'ko');
    foot.innerHTML = `<div class="fb"><h3>${good ? ['Exécuté.', 'Dans le mille.', 'Bien joué.', 'Propre.'][done % 4] : skipped ? 'La voici.' : 'Pas tout à fait.'}<span>${gained ? `+${gained} XP` : !fresh ? 'Déjà joué' : opts.noXp ? 'Plafond du jour' : ''}</span></h3>
      ${note}${answerTxt}${item.fix && item.type === 'bug' ? `<p>Correction : <code>${esc(item.fix.trim())}</code></p>` : ''}${item.e ? `<p>${md(item.e)}</p>` : ''}</div>
      <button class="btn big next">Continuer</button>`;
    $('.next', foot).onclick = () => { sound('next'); next(item, good); };
  }

  function finish() {
    clearInterval(clock);
    if (!el.isConnected) return;
    if (opts.kind === 'lesson' && done && ok / done >= .6) store.count('lesson');
    const mention = opts.onEnd?.({ ok, done, xp, tentes });
    if (opts.silent) { el.close(); celebrate([]); return; }
    el.classList.add('done');
    celebrate([]);
    const s = store.state(), c1 = store.composite(), pct = done ? Math.round(ok / done * 100) : 0;
    if (pct >= 80 && done >= 4) { confetti(); sound(pct === 100 ? 'level' : 'win'); }
    else if (xp) sound('coins');
    const moves = Object.entries(store.DOMS).filter(([k]) => Math.round(s.rating[k]) !== Math.round(r0[k]))
      .map(([k, n]) => { const d = Math.round(s.rating[k] - r0[k]); return `<li><span>${n}</span><b>${Math.round(s.rating[k])}</b><em class="${d >= 0 ? 'up' : 'down'}">${d >= 0 ? '▲' : '▼'} ${Math.abs(d)}</em></li>`; }).join('');
    const t = store.today();
    el.innerHTML = `<main class="summary"><h1>${pct >= 80 ? 'Clôture en forte hausse' : pct >= 50 ? 'Clôture dans le vert' : 'Séance volatile'}</h1>
      <p class="muted">${opts.title || 'Séance'} : ${ok} bonne${ok > 1 ? 's' : ''} réponse${ok > 1 ? 's' : ''} sur ${done}</p>
      <div class="bigxp"><b>0</b><span>XP gagnés</span></div>
      <ul class="moves">${moves}</ul>
      <p class="cote">Ta cote : <b>${c1}</b> <em class="${c1 >= c0 ? 'up' : 'down'}">${c1 >= c0 ? '+' : ''}${c1 - c0}</em></p>
      <div class="goalbar"><i style="width:${Math.min(100, t.xp / s.dailyGoal * 100)}%"></i></div>
      ${typeof mention === 'string' ? `<p class="gel">${mention}</p>` : ''}
      <p class="muted">${store.dayDone() ? 'Objectif du jour atteint. Reviens demain pour garder ta série.' : `Encore ${s.dailyGoal - t.xp} XP pour valider ta journée.`}</p></main>
      <footer><button class="btn big fin">Terminer</button>${opts.encore ? '<button class="btn ghost encore">Encore une séance · 5 min</button>' : ''}</footer>`;
    countUp($('.bigxp b', el), xp);
    $('.fin', el).onclick = quit;
    if (opts.encore) $('.encore', el).onclick = () => { quit(); opts.encore(); };
  }
  sound('start');
  show();
  return el;
}
