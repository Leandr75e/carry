// Salle d'entretien : calcul mental chronométré, probabilités, market making, pitch écrit, puis bilan.
import * as store from './store.js';
import { $, $$, md, esc, sound, confetti, overlay, reward } from './fx.js';
import { celebrate } from './session.js';
import { tirerCalculs, fr } from './content/calcul.js';
import { tirerProbas } from './content/probas.js';
import { TOURS, tirerMarche, nouvelleCotation, cotationValide, coter, pnl, noteMarche } from './content/marche.js';
import { TRAME, CRITERES, tirerPitch, notePitch } from './content/pitch.js';
import { FAMILLES, bilan } from './content/bilan.js';

export const DUREE = 11;
const nombre = s => Number(String(s).replace(/[\s%€°]/g, '').replace(',', '.').replace('−', '-'));
const champ = (label, ph = label) => `<input inputmode="decimal" autocomplete="off" placeholder="${ph}" aria-label="${label}">`;

// famille : ne travailler qu'un point (depuis la page Moi), sans bilan enregistré
export function lancerEntretien(onClose, famille) {
  const o = overlay('', 'session itv');
  const calculs = tirerCalculs(8), probas = tirerProbas(2);
  const complet = [...calculs.slice(0, 4).map(c => ['calcul', c]), ['proba', probas[0]], ['marche', tirerMarche()],
    ...calculs.slice(4).map(c => ['calcul', c]), ['proba', probas[1]], ['pitch', tirerPitch()]];
  const etapes = famille ? complet.filter(x => x[0] === famille) : complet;
  const res = { calcul: [], proba: [], marche: 0, pitch: { note: 0, manques: [] } };
  let i = 0, xp = 0, chrono;
  const quitter = () => { clearInterval(chrono); o.close(); celebrate([]); onClose?.(); };

  o.innerHTML = `<header class="bar"><button class="x" aria-label="Quitter">✕</button><div class="progress"><i></i></div><span class="combo chrono" aria-live="off"></span></header><main></main><footer></footer>`;
  $('.x', o).onclick = quitter;
  const main = $('main', o), foot = $('footer', o);

  const corrige = (good, titre, html, gain) => {
    clearInterval(chrono);
    xp += gain;
    sound(good ? 'ok' : 'bad');
    if (good && gain) reward(`+${gain} XP`);
    $$('input, textarea, form button', main).forEach(x => x.disabled = true);
    foot.className = 'feedback ' + (good ? 'ok' : 'ko');
    foot.innerHTML = `<div class="fb"><h3>${titre}</h3>${html}</div><button class="btn big next">Continuer</button>`;
    $('.next', foot).onclick = () => { i++; montrer(); };
  };

  // question à réponse numérique (calcul mental et probabilités)
  function question(famille, c) {
    main.innerHTML = `<div class="q"><div class="meta"><span class="tag quant">${FAMILLES[famille]}</span></div>
      <h2>${md(c.q)}</h2><p class="muted">Tolérance : ${c.marge || (c.tol ? `à ${fr(c.tol)} près` : 'réponse exacte')}${c.unit ? `, en ${c.unit}` : ''}.</p>
      <form class="numform"><button type="button" class="pm" aria-label="Changer le signe">±</button>${champ('Ta réponse')}<span>${c.unit || ''}</span><button class="btn">Valider</button></form></div>`;
    const inp = $('input', main);
    const repondre = v => {
      const good = v !== null && Math.abs(v - c.a) <= c.tol + 1e-9;
      res[famille].push({ ok: good, nom: c.nom || c.t });
      store.answer({ id: 'gen', type: 'num', dom: c.dom || 'quant', d: famille === 'proba' ? 4 : 3 }, good);
      corrige(good, good ? 'Juste.' : v === null ? 'Temps écoulé.' : 'Pas tout à fait.', `<p>Réponse : <strong>${fr(c.a)} ${c.unit || ''}</strong></p><p>${md(c.e)}</p>`, good ? (famille === 'proba' ? 18 : 12) : 0);
    };
    $('.pm', main).onclick = () => { inp.value = inp.value.startsWith('-') ? inp.value.slice(1) : '-' + inp.value; inp.focus(); };
    $('form', main).onsubmit = e => {
      e.preventDefault(); const v = nombre(inp.value);
      if (inp.value.trim() === '' || Number.isNaN(v)) return inp.focus();
      inp.blur(); repondre(v);
    };
    if (c.sec) {
      const fin = Date.now() + c.sec * 1000, aff = $('.chrono', o);
      const tic = () => { const reste = Math.max(0, Math.ceil((fin - Date.now()) / 1000)); aff.textContent = reste + ' s'; if (!reste) repondre(null); };
      chrono = setInterval(tic, 250); tic();
    }
    inp.focus({ preventScroll: true });
  }

  function marche(m) {
    let etat = nouvelleCotation();
    main.innerHTML = `<div class="q"><div class="meta"><span class="tag">${FAMILLES.marche}</span></div>
      <h2>Fais-moi un marché : ${md(m.q.charAt(0).toLowerCase() + m.q.slice(1))}.</h2>
      <p class="muted">${TOURS} tours, fourchette de ${fr(m.largeur)} au maximum. L’intervieweur connaît la valeur : il t’achète si elle est au-dessus de ton milieu, sinon il te vend.</p>
      <ol class="mmlog" aria-live="polite"></ol><p class="inv"></p>
      <form class="quote">${champ('Bid', 'Bid (j’achète)')}${champ('Ask', 'Ask (je vends)')}<p class="err" role="alert"></p><button class="btn">Coter</button></form></div>`;
    const [b, a] = $$('input', main), err = $('.err', main);
    const inventaire = () => $('.inv', main).textContent = `Inventaire : ${etat.inv > 0 ? '+' : ''}${etat.inv} · Trésorerie : ${fr(etat.cash)}`;
    inventaire();
    $('form', main).onsubmit = e => {
      e.preventDefault();
      const bid = b.value.trim() ? nombre(b.value) : NaN, ask = a.value.trim() ? nombre(a.value) : NaN;
      err.textContent = cotationValide(m, bid, ask);
      if (err.textContent) return;
      etat = coter(etat, m, bid, ask);
      const t = etat.tours.at(-1);
      $('.mmlog', main).insertAdjacentHTML('beforeend', `<li><span>${fr(t.bid)} / ${fr(t.ask)}</span><b class="${t.achete ? 'up' : 'down'}">${t.achete ? 'Il t’achète' : 'Il te vend'} à ${fr(t.prix)}</b></li>`);
      sound('tick'); inventaire(); b.value = a.value = '';
      if (etat.tours.length < TOURS) return b.focus();
      a.blur();
      const gain = pnl(etat, m.val), note = noteMarche(etat, m);
      res.marche = note; $('.quote', main).remove();
      corrige(note === 1, note === 1 ? 'Marché trouvé.' : note ? 'Tu t’en approches.' : 'Trop loin.',
        `<p>Vraie valeur : <strong>${fr(m.val)}</strong>. P&L : <strong>${gain >= 0 ? '+' : ''}${fr(gain)}</strong> avec un inventaire de ${etat.inv}.</p><p>${md(m.e)}</p>`, Math.round(30 * note));
      $('.inv', main).scrollIntoView({ block: 'end' });
    };
    b.focus({ preventScroll: true });
  }

  function pitch(p) {
    main.innerHTML = `<div class="q"><div class="meta"><span class="tag logic">${FAMILLES.pitch}</span></div><h2>${esc(p.sujet)}</h2>
      <div class="pitchform">${TRAME.map((t, k) => `<label><span>${t}</span><textarea rows="2" data-k="${k}"></textarea></label>`).join('')}</div>
      <button class="btn reveal-model">Voir une réponse modèle</button><div class="model" aria-live="polite"></div></div>`;
    $('.reveal-model', main).onclick = e => {
      e.target.remove(); $$('textarea', main).forEach(t => { t.blur(); t.readOnly = true; });
      const box = $('.model', main);
      box.innerHTML = `<h3>Une réponse possible</h3>${TRAME.map((t, k) => `<p><b>${t}.</b> ${esc(p.modele[k])}</p>`).join('')}<h3>Coche ce que ton pitch contenait</h3>
        ${CRITERES.map(c => `<label class="point"><input type="checkbox"><span>${c}</span></label>`).join('')}<button class="btn big grade">Je me note</button>`;
      $('.grade', box).onclick = () => {
        const coches = $$('.point input', box).map(x => x.checked), n = coches.filter(Boolean).length;
        res.pitch = { note: notePitch(n), manques: CRITERES.filter((_, k) => !coches[k]) };
        $('.grade', box).remove();
        corrige(n >= 4, `${n} critères sur ${CRITERES.length}.`, '<p>Relis le modèle, puis redis ton pitch à voix haute en une minute.</p>', Math.round(30 * notePitch(n)));
      };
      box.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
  }

  function terminer() {
    const b = bilan(res), gagne = store.gameXp('itv', xp), s = store.state();
    if (!famille) {
      (s.itv ||= []).push({ d: store.dkey(), ...b.scores });
      s.itv = s.itv.slice(-30); store.count('entretien');
    }
    o.classList.add('done');
    celebrate(store.gain(gagne));
    confetti(60); sound('win');
    o.innerHTML = `<main class="summary"><h1>${famille ? 'Point travaillé' : 'Bilan d’entretien'}</h1>
      <ul class="familles">${Object.entries(b.scores).filter(([id]) => !famille || id === famille).map(([id, v]) => `<li><span>${FAMILLES[id]}</span><b>${Math.round(v * 100)} %</b><i><u style="width:${v * 100}%"></u></i></li>`).join('')}</ul>
      ${famille ? '' : `<h2>À retravailler</h2><ol class="faibles">${b.faibles.map(f => `<li><b>${f.nom}</b><span>${esc(f.conseil)}</span></li>`).join('')}</ol>`}
      <p class="muted">${gagne ? `+${gagne} XP` : xp ? 'Plafond d’XP des entretiens atteint pour aujourd’hui.' : 'Pas d’XP cette fois : réessaie pour faire mieux.'}</p></main><footer><button class="btn big">Terminer</button></footer>`;
    $('footer button', o).onclick = quitter;
  }

  function montrer() {
    clearInterval(chrono);
    $('.chrono', o).textContent = '';
    if (i >= etapes.length) return terminer();
    $('.progress i', o).style.width = (i / etapes.length * 100) + '%';
    foot.className = ''; foot.innerHTML = ''; main.scrollTop = 0;
    const [famille, x] = etapes[i];
    if (famille === 'marche') marche(x); else if (famille === 'pitch') pitch(x); else question(famille, x);
  }

  function intro() {
    const last = store.state().itv?.at(-1);
    main.innerHTML = `<div class="q"><h2>Salle d’entretien</h2><p>Environ ${DUREE} minutes, comme devant un desk.</p>
      <ul class="plan"><li><b>Calcul mental</b> 8 questions chronométrées</li><li><b>Probabilités</b> 2 problèmes, raisonnement corrigé</li><li><b>Market making</b> ${TOURS} cotations contre un intervieweur informé</li><li><b>Pitch</b> une idée de marché à rédiger</li></ul>
      ${last ? `<p class="muted">Dernière fois : ${Object.entries(FAMILLES).map(([id, n]) => `${n.toLowerCase()} ${Math.round(last[id] * 100)} %`).join(', ')}.</p>` : ''}</div>`;
    foot.innerHTML = '<button class="btn big go">Entrer</button>';
    $('.go', foot).onclick = () => { sound('tick'); montrer(); };
  }
  if (famille) montrer(); else intro();
  return o;
}
