// Certification AMF : accueil, fiches, entraînement et examens blancs.
import * as store from './store.js';
import * as C from './certif.js';
import { $, $$, md, esc, sound, confetti, overlay, toast } from './fx.js';
import { celebrate } from './session.js';

const etat = () => { const a = store.state().amf ||= {}; a.vu ||= {}; a.exams ||= []; return a; };
const pct = x => Math.round(x * 100);
const badge = cat => `<i class="cat ${cat === 'A' ? 'a' : ''}">${cat}</i>`;
const quand = d => d.split('-').reverse().slice(0, 2).join('/');

// XP seulement pour la première réponse du jour à une question
function repondre(q, ok) {
  const a = etat(), deja = a.vu[q.id] && store.dkey(new Date(a.vu[q.id].t)) === store.dkey();
  C.noter(a.vu, q.id, ok);
  store.save();
  return deja ? 0 : ok ? 4 : 1;
}

export function ouvrirCertif(onClose) {
  const el = overlay('<header class="bar"><button class="x" aria-label="Retour">✕</button><h2 class="certif-titre"></h2></header><main></main>', 'session done certif');
  const main = $('main', el), titre = $('.certif-titre', el);
  let theme = null;
  $('.x', el).onclick = () => {
    if (theme) { theme = null; return accueil(); }
    el.close(); celebrate([]); onClose?.();
  };
  const revenir = () => { if (el.isConnected) theme ? pageTheme(theme) : accueil(); };

  function jauge(cat, note) {
    const total = C.EXAMENS.complet[cat], s = C.seuil(total);
    return `<div class="jauge ${note >= s ? 'ok' : ''}"><p><b>Catégorie ${cat}</b><span>${note} / ${total}, seuil ${s}</span></p>
      <div><i style="width:${note / total * 100}%"></i><u style="left:${s / total * 100}%"></u></div></div>`;
  }

  function accueil() {
    theme = null; titre.textContent = 'Certification AMF';
    const a = etat(), est = C.estimation(a.vu), fautes = C.erreurs(a.vu).length, run = a.run;
    const vues = Object.keys(a.vu).filter(id => C.qById[id]).length;
    const reste = run ? Math.max(0, Math.ceil((run.end - Date.now()) / 60000)) : 0;
    main.scrollTop = 0;
    main.innerHTML = `<div class="q">
      <section class="certif-estim"><h3>Où tu en es</h3>${jauge('A', est.A)}${jauge('C', est.C)}
        <p class="muted">Estimation d'après tes réponses : ${vues} question${vues > 1 ? 's' : ''} vue${vues > 1 ? 's' : ''} sur ${C.QUESTIONS.length}. Une question jamais vue compte comme répondue au hasard.</p></section>
      ${run ? `<button class="examrow" data-a="reprendre"><span><b>Reprendre : ${C.EXAMENS[run.kind].nom.toLowerCase()}</b><small>${reste ? 'Le chronomètre tourne toujours' : 'Temps écoulé : la copie va être corrigée'}</small></span><em>${reste} min</em></button>
        <button class="link" data-a="abandon">Abandonner cet examen</button>` : ''}
      <button class="btn big" data-a="seance">Séance de 15 questions</button>
      <div class="rows">
        <button data-a="erreurs" ${fautes ? '' : 'disabled'}><span><b>Revoir mes erreurs</b><small>${fautes ? `${fautes} question${fautes > 1 ? 's' : ''} à reprendre` : 'Aucune pour le moment'}</small></span></button>
        <button data-a="complet" ${run ? 'disabled' : ''}><span><b>Examen blanc</b><small>120 questions, 2 heures, proportions officielles</small></span><em>2 h</em></button>
        <button data-a="court" ${run ? 'disabled' : ''}><span><b>Examen court</b><small>40 questions, mêmes seuils</small></span><em>40 min</em></button>
      </div>
      <h3 class="certif-h">Les 12 thèmes et leurs fiches</h3>
      <div class="rows">${C.THEMES.map(th => {
        const ps = C.PARAS.filter(p => p.t === th.t), n = ps.reduce((s, p) => s + p.n, 0), m = pct(C.maitrise(q => q.t === th.t, a.vu));
        return `<button data-th="${th.t}"><span><b>${th.t}. ${th.nom}</b><small>${n} questions à l'examen ${[...new Set(ps.map(p => p.cat))].map(badge).join('')}</small>
          <span class="mini-bar"><i style="width:${m}%"></i></span></span><em>${m} %</em></button>`;
      }).join('')}</div>
      ${a.exams.length ? `<h3 class="certif-h">Tes examens</h3><ul class="certif-hist">${a.exams.slice(-6).reverse().map(x =>
        `<li><span>${quand(x.date)} · ${C.EXAMENS[x.kind].nom.toLowerCase()}</span><b class="${x.recu ? 'up' : 'down'}">A ${x.A} · C ${x.C} · ${x.recu ? 'reçu' : 'ajourné'}</b></li>`).join('')}</ul>` : ''}
      <p class="muted certif-source">Programme : instruction AMF DOC-2010-09, version applicable au 1er janvier 2027. Fiches et questions rédigées pour Carry : ce ne sont pas les questions de la base officielle.</p></div>`;
    $$('[data-th]', main).forEach(b => b.onclick = () => { sound('tick'); pageTheme(+b.dataset.th); });
    $$('[data-a]', main).forEach(b => b.onclick = () => {
      sound('tick'); const k = b.dataset.a;
      if (k === 'seance') quiz(C.tirerSeance(() => true, etat().vu), 'Séance AMF', revenir);
      else if (k === 'erreurs') quiz(C.erreurs(etat().vu).slice(0, 20), 'Mes erreurs', revenir);
      else if (k === 'abandon') {
        if (b.dataset.sur) { delete etat().run; store.save(); accueil(); }
        else { b.dataset.sur = 1; b.textContent = 'Toucher encore pour abandonner la copie'; }
      } else if (k === 'reprendre') examen(revenir);
      else {
        const qs = C.tirerExamen(k, etat().vu);
        etat().run = { kind: k, ids: qs.map(q => q.id), ordres: qs.map(() => store.shuffle([0, 1, 2])), rep: qs.map(() => null), marque: {}, i: 0, end: Date.now() + C.EXAMENS[k].min * 60000 };
        store.save(); examen(revenir);
      }
    });
  }

  function pageTheme(t) {
    theme = t;
    const th = C.THEMES[t - 1], vu = etat().vu;
    titre.textContent = `Thème ${t}`;
    main.scrollTop = 0;
    main.innerHTML = `<div class="q"><h2>${th.nom}</h2>
      <button class="btn big" data-all>S'entraîner sur ce thème</button>
      ${C.PARAS.filter(p => p.t === t).map(p => `<article class="amf-fiche"><h3>${p.id} · ${p.nom}</h3>
        <p class="muted">${p.n} question${p.n > 1 ? 's' : ''} à l'examen ${badge(p.cat)} · ${pct(C.maitrise(q => q.para === p.id, vu))} % réussi</p>
        <details><summary>Lire la fiche</summary><div>${p.fiche.split('\n').map(l => `<p>${md(l)}</p>`).join('')}</div></details>
        <button class="btn ghost" data-p="${p.id}">10 questions</button></article>`).join('')}</div>`;
    $('[data-all]', main).onclick = () => { sound('tick'); quiz(C.tirerSeance(q => q.t === t, etat().vu), th.nom, revenir); };
    $$('[data-p]', main).forEach(b => b.onclick = () => { sound('tick'); quiz(C.tirerSeance(q => q.para === b.dataset.p, etat().vu, 10), `${b.dataset.p} · ${C.paraById[b.dataset.p].nom}`, revenir); });
  }

  accueil();
  return el;
}

// Entraînement : correction immédiate, fiche à portée de main
function quiz(questions, nom, onClose) {
  if (!questions.length) return;
  const el = overlay('<header class="bar"><button class="x" aria-label="Quitter">✕</button><div class="progress"><i></i></div></header><main></main><footer></footer>', 'session');
  const main = $('main', el), foot = $('footer', el);
  let i = 0, ok = 0, xp = 0;
  const quit = () => { el.close(); celebrate([]); onClose?.(); };
  $('.x', el).onclick = quit;

  function show() {
    const q = questions[i], p = C.paraById[q.para];
    $('.progress i', el).style.width = i / questions.length * 100 + '%';
    main.scrollTop = 0; foot.className = '';
    main.innerHTML = `<div class="q"><div class="meta"><span class="tag fin">${p.id} · ${p.nom}</span>${badge(q.cat)}</div><h2>${md(q.q)}</h2>
      <div class="opts">${store.shuffle([0, 1, 2]).map(k => `<button class="opt" data-k="${k}">${md(q.o[k])}</button>`).join('')}</div></div>`;
    foot.innerHTML = '<span></span><button class="link skip">Je ne sais pas</button>';
    $('.skip', foot).onclick = () => corriger(null);
    $$('.opt', main).forEach(b => b.onclick = () => corriger(+b.dataset.k));
  }
  function corriger(k) {
    const q = questions[i], bon = k === 0, gagne = repondre(q, bon);
    if (bon) ok++;
    xp += gagne;
    sound(bon ? 'ok' : 'bad');
    $$('.opt', main).forEach(b => { b.disabled = true; if (b.dataset.k === '0') b.classList.add('ok'); else if (+b.dataset.k === k) b.classList.add('ko'); });
    celebrate(store.gain(gagne));
    foot.className = 'feedback ' + (bon ? 'ok' : 'ko');
    foot.innerHTML = `<div class="fb"><h3>${bon ? 'Juste.' : k === null ? 'La voici.' : 'Pas tout à fait.'}<span>${gagne ? `+${gagne} XP` : ''}</span></h3><p>${md(q.e)}</p>
      ${bon ? '' : `<details><summary>Relire la fiche ${q.para}</summary><div>${C.paraById[q.para].fiche.split('\n').map(l => `<p>${md(l)}</p>`).join('')}</div></details>`}</div>
      <button class="btn big next">Continuer</button>`;
    $('.next', foot).onclick = () => { sound('next'); i++; i < questions.length ? show() : fin(); };
  }
  function fin() {
    el.classList.add('done');
    if (ok >= C.seuil(questions.length)) { confetti(); sound('win'); }
    el.innerHTML = `<main class="summary"><h1>${ok >= C.seuil(questions.length) ? 'Au-dessus du seuil' : 'Sous le seuil de 80 %'}</h1>
      <p class="muted">${esc(nom)}</p><div class="bigxp"><b>${ok}</b><span>bonnes réponses sur ${questions.length}</span></div>
      <p class="muted">+${xp} XP</p></main><footer><button class="btn big">Terminer</button></footer>`;
    $('footer button', el).onclick = quit;
    celebrate([]);
  }
  sound('start');
  show();
}

// Examen chronométré, enregistré à chaque geste : on peut fermer l'app et reprendre
function examen(onClose) {
  const run = etat().run;
  if (!run) return onClose?.();
  const questions = run.ids.map(id => C.qById[id]);
  if (questions.some(q => !q)) { delete etat().run; store.save(); toast('Cet examen n’est plus disponible après la mise à jour.'); return onClose?.(); }
  const el = overlay(`<header class="bar"><button class="x" aria-label="Mettre de côté">✕</button><button class="link grille">Grille</button><div class="progress"><i></i></div><span class="combo clock"></span></header><main></main><footer></footer>`, 'session exam');
  const main = $('main', el), foot = $('footer', el), clock = $('.clock', el);
  let fini = false;
  const quit = () => { clearInterval(timer); el.close(); celebrate([]); onClose?.(); };
  $('.x', el).onclick = quit;
  const tick = () => {
    if (!el.isConnected) return clearInterval(timer);
    const s = Math.max(0, Math.round((run.end - Date.now()) / 1000));
    clock.textContent = `${Math.floor(s / 3600) ? Math.floor(s / 3600) + ':' : ''}${String(Math.floor(s / 60) % 60).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
    if (!s) finir();
  };
  const timer = setInterval(tick, 1000);

  function question() {
    if (fini) return;
    const i = run.i, q = questions[i];
    $('.progress i', el).style.width = run.rep.filter(r => r !== null).length / questions.length * 100 + '%';
    main.scrollTop = 0;
    main.innerHTML = `<div class="q"><div class="meta"><span class="muted">${i + 1} / ${questions.length}</span><button class="link marque" aria-pressed="${!!run.marque[i]}">${run.marque[i] ? '★ À revoir' : '☆ Marquer à revoir'}</button></div><h2>${md(q.q)}</h2>
      <div class="opts">${run.ordres[i].map(k => `<button class="opt ${run.rep[i] === k ? 'sel' : ''}" data-k="${k}" aria-pressed="${run.rep[i] === k}">${md(q.o[k])}</button>`).join('')}</div></div>`;
    foot.innerHTML = `<div class="examnav"><button class="btn ghost prev" ${i ? '' : 'disabled'}>Précédent</button><button class="btn next">${i < questions.length - 1 ? 'Suivant' : 'Voir la grille'}</button></div>`;
    $$('.opt', main).forEach(b => b.onclick = () => {
      run.rep[i] = +b.dataset.k; store.save(); sound('tick');
      $$('.opt', main).forEach(x => { x.classList.toggle('sel', x === b); x.setAttribute('aria-pressed', x === b); });
    });
    $('.marque', main).onclick = () => { run.marque[i] ? delete run.marque[i] : run.marque[i] = 1; store.save(); question(); };
    $('.prev', foot).onclick = () => { run.i--; store.save(); question(); };
    $('.next', foot).onclick = () => { if (i < questions.length - 1) { run.i++; store.save(); question(); } else grille(); };
  }
  function grille() {
    if (fini) return;
    const vides = run.rep.filter(r => r === null).length, marques = Object.keys(run.marque).length;
    main.scrollTop = 0;
    main.innerHTML = `<div class="q"><h2>Ta copie</h2><p class="muted">${vides} sans réponse, ${marques} à revoir.</p>
      <div class="qgrid">${questions.map((_, k) => `<button data-n="${k}" class="${run.rep[k] === null ? '' : 'fait'} ${run.marque[k] ? 'marque' : ''}" aria-label="Question ${k + 1}">${k + 1}</button>`).join('')}</div></div>`;
    foot.innerHTML = '<div class="examnav"><button class="btn ghost back">Revenir</button><button class="btn rendre">Rendre la copie</button></div>';
    $$('[data-n]', main).forEach(b => b.onclick = () => { run.i = +b.dataset.n; store.save(); question(); });
    $('.back', foot).onclick = question;
    $('.rendre', foot).onclick = e => {
      if (!vides || e.target.dataset.sur) return finir();
      e.target.dataset.sur = 1; e.target.textContent = `Rendre avec ${vides} vide${vides > 1 ? 's' : ''} ?`;
    };
  }
  $('.grille', el).onclick = grille;

  function finir() {
    if (fini) return;
    fini = true; clearInterval(timer);
    const r = C.corriger(questions, run.rep), a = etat();
    const juste = r.A.ok + r.C.ok, repondues = run.rep.filter(x => x !== null).length;
    questions.forEach((q, k) => { if (run.rep[k] !== null) C.noter(a.vu, q.id, run.rep[k] === 0); });
    a.exams.push({ date: store.dkey(), kind: run.kind, A: `${r.A.ok}/${r.A.total}`, C: `${r.C.ok}/${r.C.total}`, recu: r.recu });
    a.exams = a.exams.slice(-30);
    delete a.run; store.save();
    el.classList.add('done');
    if (repondues) celebrate(store.gain(juste * 2));
    if (r.recu) { confetti(); sound('level'); } else sound('bad');
    $('.grille', el).remove(); clock.textContent = ''; $('.progress i', el).style.width = '100%';
    main.scrollTop = 0;
    const ligne = (c, x) => `<p class="verdict ${x.ok >= x.seuil ? 'up' : 'down'}"><b>Catégorie ${c}</b><span>${x.ok} / ${x.total}, seuil ${x.seuil}</span></p>`;
    const fautes = questions.map((q, k) => ({ q, k, rep: run.rep[k] })).filter(x => x.rep !== 0);
    main.innerHTML = `<div class="q examdone"><div class="bigxp"><b>${r.recu ? 'Reçu' : 'Ajourné'}</b><span>${juste} bonnes réponses sur ${questions.length}</span></div>
      ${ligne('A', r.A)}${ligne('C', r.C)}
      <h3 class="certif-h">Par thème</h3><ul class="certif-hist">${Object.entries(r.themes).sort((x, y) => x[1].ok / x[1].total - y[1].ok / y[1].total).map(([t, x]) =>
        `<li><span>${t}. ${C.THEMES[t - 1].nom}</span><b class="${x.ok >= C.seuil(x.total) ? 'up' : 'down'}">${x.ok}/${x.total}</b></li>`).join('')}</ul>
      <h3 class="certif-h">${fautes.length ? `À revoir (${fautes.length})` : 'Aucune erreur'}</h3>
      ${fautes.map(({ q, k, rep }) => `<details class="ko"><summary><b>✗</b> ${k + 1}. ${q.para} · ${C.paraById[q.para].nom}</summary>
        <div><p>${md(q.q)}</p><p class="muted">Ta réponse : ${rep === null ? 'aucune' : md(q.o[rep])}</p><p>Attendu : <strong>${md(q.o[0])}</strong></p><p>${md(q.e)}</p></div></details>`).join('')}</div>`;
    foot.innerHTML = '<button class="btn big">Terminer</button>';
    $('button', foot).onclick = quit;
  }
  tick(); if (!fini) question();
}
