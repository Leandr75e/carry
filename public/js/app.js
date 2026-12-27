import * as store from './store.js';
import { ITEMS, byId } from './pool.js';
import { TRACKS, COLLECTION } from './content/lessons.js';
import { generate } from './content/gen.js';
import { $, $$, md, esc, sound, confetti, countUp, overlay, toast, candles } from './fx.js';
import { runSession, celebrate } from './session.js';
import { startExam, EXAM_MINUTES } from './exam.js';
import { ouvrirCertif } from './certif-ui.js';
import { estimation, EXAMENS, seuil } from './certif.js';
import { composeSession, composeDaily, LENGTHS } from './compose.js';
import { alternate } from './mix.js';
import { COFFRES, pointFaible } from './content/semaine.js';
import { FAMILLES } from './content/bilan.js';
import { lancerEntretien, DUREE } from './entretien.js';
import { BLOCS, PALIERS, blocItem, blocById } from './content/blocs.js';
import { multiItem } from './content/multi.js';
import { ECONO_SORTIE } from './content/econo.js';
import { MACRO_SCEN } from './content/macro.js';
import { GAMES, startGame } from './games.js';
import { editorHTML, bindEditor, runPython, resultHTML } from './editor.js';
import { runPlacement, label } from './placement.js';
import * as notify from './notify.js';
import { CAT, unlocked } from './arcade/catalog.js';
import { launch, tower, towerStats, dailyChallenge, playChallenge, icon } from './arcade/career.js';
import { starsHTML } from './arcade/shell.js';

const view = $('#view');
const S = () => store.state();
let tab = 'home', track = 'deriv';
const fmt = n => Math.round(n).toLocaleString('fr-FR');
const ICON = {
  home: '<path d="M6 3v3m0 12v3M18 2v4m0 9v3M12 6v2m0 10v3"/><rect x="4" y="6" width="4" height="12" rx="1"/><rect x="10" y="8" width="4" height="10" rx="1"/><rect x="16" y="6" width="4" height="9" rx="1"/>',
  path: '<circle cx="6" cy="19" r="2.5"/><circle cx="18" cy="5" r="2.5"/><path d="M8.5 19H16a3.5 3.5 0 0 0 0-7H8a3.5 3.5 0 0 1 0-7h7.5"/>',
  games: '<rect x="3" y="3" width="18" height="18" rx="5"/><path d="M8 8h.01M16 8h.01M12 12h.01M8 16h.01M16 16h.01" stroke-width="3"/>',
  code: '<path d="m8 8-5 4 5 4M16 8l5 4-5 4M13.5 5l-3 14"/>',
  me: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4.5 4.2-6 8-6s7 1.5 8 6"/>',
};
const TABS = [['home', 'Aujourd’hui'], ['path', 'Parcours'], ['games', 'Jeux'], ['code', 'Python'], ['me', 'Moi']];

function render(to = tab) {
  const changed = to !== tab; tab = to;
  $('#tabs').innerHTML = TABS.map(([k, n]) => `<button data-t="${k}" class="${k === tab ? 'on' : ''}" ${k === tab ? 'aria-current="page"' : ''}><svg viewBox="0 0 24 24">${ICON[k]}</svg><span>${n}</span></button>`).join('');
  $$('#tabs button').forEach(b => b.onclick = () => { sound('tick'); render(b.dataset.t); });
  ({ home, path, games, code, me })[tab]();
  if (changed) { scrollTo(0, 0); view.classList.remove('enter'); void view.offsetWidth; view.classList.add('enter'); }
}

/* ---------- Aujourd'hui ---------- */
// La séance du jour : reprise là où on l'a laissée ; une fois faite, on peut en relancer une en bonus
function dailySession() {
  const cours = store.seanceEnCours(), bonus = store.seanceFaite();
  const items = cours ? [...cours.reste] : composeDaily(Math.random, store.prochainTour()), total = cours ? cours.total : items.length;
  if (!bonus) store.garderSeance(items, total, cours?.acquis);
  runSession(items, {
    title: bonus ? 'Séance bonus' : 'Séance du jour', onClose: () => render(), total, acquis: cours?.acquis, encore: dailySession,
    onProgress: (reste, acquis) => { if (!store.seanceFaite()) store.garderSeance(reste, total, acquis); },
    onEnd: ({ tentes }) => {
      if (bonus) return void (tentes >= Math.ceil(total / 2) && store.count('seance'));
      // passer les exercices ne valide pas la séance : il en faut au moins la moitié de tentés
      const mini = Math.ceil(total / 2);
      if (tentes >= mini) return void celebrate(store.finirSeance());
      store.annulerSeance();
      return `Séance non validée : ${tentes} exercice${tentes > 1 ? 's' : ''} tenté${tentes > 1 ? 's' : ''} sur ${total}, il en faut ${mini}. Tu peux en relancer une.`;
    },
  });
}
function freeSession(len) {
  runSession(composeSession(len, S().goal), { title: `Séance de ${len} min`, onClose: () => render(), onEnd: ({ done }) => done && store.count('seance') });
}
function home() {
  const s = S(), t = store.today(), streak = store.liveStreak(), lv = store.level(), c = store.composite();
  // seuls les jours réellement joués comptent (ouvrir l'app ne crée pas de bougie)
  const keys = Object.keys(s.days).filter(k => s.days[k].n > 0 || s.days[k].xp > 0).sort();
  const prevKey = keys.filter(k => k < store.dkey()).at(-1), prev = prevKey ? s.days[prevKey].c : t.o;
  const delta = c - prev, days = keys.slice(-14).map(k => s.days[k]);
  const q = store.quests(), due = store.dueReviews().length;
  const daily = store.dailyBrain(), dailyDone = s.daily[store.dkey()];
  const tape = Object.entries(store.DOMS).map(([k, n]) => `<span>${n.toUpperCase()} <b>${Math.round(s.rating[k])}</b> <em class="up">${label(s.rating[k])}</em></span>`).join('') + `<span>SÉRIE <b>${streak} j</b></span><span>XP <b>${fmt(s.xp)}</b></span>`;
  const exam = s.exam ? Math.ceil((new Date(s.exam + 'T08:00') - new Date()) / 864e5) : null;
  const geles = store.joursGeles();
  const faite = store.seanceFaite(), cours = store.seanceEnCours();
  const fait = cours ? cours.total - cours.reste.length : 0, pct = faite ? 1 : cours ? fait / cours.total : 0;
  const hero = `
    <section class="hero">
      <div class="quotehead"><div><p>Ta cote</p><b class="big">${fmt(c)}</b></div><em class="${delta >= 0 ? 'up' : 'down'}">${delta >= 0 ? '▲' : '▼'} ${Math.abs(delta)}<small>${prevKey ? 'depuis ta dernière séance' : 'aujourd’hui'}</small></em></div>
      ${candles(days)}
      ${days.length < 3 ? '<p class="firstnote">Une bougie par jour joué : reviens demain pour dessiner ta tendance.</p>' : ''}
      <div class="level"><span>${lv.name}</span><span>${lv.next ? `${fmt(lv.left)} XP avant ${lv.next}` : 'Sommet atteint'}</span><i><u style="width:${lv.pct * 100}%"></u></i></div>
    </section>
`;
  const play = `
    <button class="btn play" id="play">
      <svg viewBox="0 0 44 44" class="ring"><circle cx="22" cy="22" r="18"/><circle cx="22" cy="22" r="18" class="v" style="stroke-dasharray:${pct * 113} 113"/></svg>
      <span><b>${cours && fait ? 'Reprendre ma séance' : faite ? 'Encore une séance' : 'Séance du jour'}</b><small>${cours && fait ? `${fait} exercices faits sur ${cours.total}` : faite ? `Jour ${s.seances} validé. Relance autant que tu veux, 5 min à chaque fois.` : `Jour ${s.seances + 1} · 6 exercices, 4 à 5 min`}</small></span></button>
    <p class="libre">Plus longtemps</p>
    <div class="seg lengths" role="group" aria-label="Séances plus longues">${LENGTHS.filter(m => m > 5).map(m => `<button data-len="${m}">${m} min</button>`).join('')}</div>
`;
  view.innerHTML = `
    <div class="tape" aria-hidden="true"><div>${tape}${tape}</div></div>
    <header class="top"><h1>${s.name ? `Salut ${esc(s.name)}` : 'Salut'}</h1>
      <div class="chips"><span class="chip flame ${store.dayDone() ? 'lit' : ''}" title="Série">${flame()} ${streak}</span><span class="chip gold" title="Points de base">${fmt(s.bps)} bps</span></div></header>
    ${!notify.isStandalone() && notify.isIOS() ? `<button class="install">Installe Carry sur ton écran d’accueil pour les notifications</button>` : ''}
    ${geles ? `<p class="gel" role="status"><b>${geles > 1 ? `${geles} jours manqués` : 'Un jour manqué'}.</b> Valide ta journée pour garder ta série de ${s.streak}.</p>` : ''}
    ${geles ? play + hero : hero + play}
    ${weekCard()}
    ${towerCard()}
    <section class="rows">${certifRow()}${entretienRow()}</section>
    ${exam !== null && exam >= 0 ? `<p class="exam"><b>J−${exam}</b> avant tes examens</p>` : ''}
    <section><h2>Objectifs du jour</h2>
      <ul class="quests">${q.map(x => `<li class="${x.done ? 'done' : ''}"><span>${x.label}</span><em>${x.v}/${x.n}</em><i><u style="width:${x.v / x.n * 100}%"></u></i></li>`).join('')}</ul>
      ${s.chests[store.dkey()] ? '<p class="muted">Coffre du jour ouvert. Un nouveau demain.</p>' : store.chestReady() ? '<button class="btn chest ready">Ouvrir le coffre</button>' : '<p class="muted">Remplis les trois pour ouvrir le coffre : des bps et une fiche à collectionner.</p>'}
    </section>
    <section class="rows">
      ${challengeRow()}
      <button id="brain"><span><b>Brainteaser du jour</b><small>${dailyDone ? (dailyDone === 'ko' ? 'Tenté, pas trouvé. Nouveau demain.' : dailyDone === 'ok' ? 'Résolu. Rendez-vous demain.' : 'Fait. Rendez-vous demain.') : daily.t}</small></span><em>${dailyDone ? (dailyDone === 'ko' ? '✕' : '✓') : '+40 XP'}</em></button>
      <button id="review" ${due ? '' : 'disabled'}><span><b>Revoir mes erreurs</b><small>${due ? 'Au bon moment, pour que ça reste' : 'Rien à revoir aujourd’hui'}</small></span><em>${due || ''}</em></button>
    </section>`;
  countUp($('.big', view), c, c - delta);
  bindArcade();
  bindEntretien();
  bindCertif();
  $('#play').onclick = dailySession;
  $('.week-chest')?.addEventListener('click', weekChest);
  $$('[data-len]', view).forEach(b => b.onclick = () => { sound('tick'); freeSession(+b.dataset.len); });
  $('.install')?.addEventListener('click', installSheet);
  $('.chest')?.addEventListener('click', chest);
  $('#brain').onclick = () => runSession([daily], { title: 'Brainteaser du jour', onAnswer: (_, ok, xp) => { if (!s.daily[store.dkey()]) { s.daily[store.dkey()] = ok ? 'ok' : 'ko'; store.save(); if (ok) celebrate(store.gain(40 - xp)); } }, onClose: () => render() });
  $('#review').onclick = () => runSession(store.shuffle(store.dueReviews()).slice(0, 10), { title: 'Révision', onAnswer: () => store.count('review'), onClose: () => render() });
}
const flame = () => '<svg viewBox="0 0 24 24"><path d="M12 2c1 4 6 6.5 6 12a6 6 0 0 1-12 0c0-2.5 1.2-4 2.5-5 .2 1.7 1 2.7 2 3C10 8 10.5 5 12 2z"/></svg>';

function weekCard() {
  const o = store.semaine(), n = o.filter(x => x.done).length;
  return `<section class="week" aria-label="Objectifs de la semaine"><h2>Cette semaine <span>${n}/3</span></h2>
    <ul class="quests">${o.map(x => `<li class="${x.done ? 'done' : ''}"><span>${x.label}</span><em>${x.v}/${x.n}</em><i><u style="width:${x.v / x.n * 100}%"></u></i></li>`).join('')}</ul>
    ${store.weekChestReady() ? '<button class="btn chest ready week-chest">Ouvrir le coffre de la semaine</button>' : S().week.claimed ? '<p class="muted">Coffre de la semaine ouvert. Trois nouveaux objectifs lundi.</p>' : '<p class="muted">Les trois réussis ouvrent un coffre : une couleur ou un titre.</p>'}</section>`;
}
function weekChest() {
  const r = store.openWeekChest(); if (!r) return;
  apparence();
  const o = overlay(`<div class="reveal"><div class="box"></div><div class="prize"><p>${r.c ? r.c.nom : '+100 bps'}</p><p class="muted">${r.c ? 'En place dès maintenant. Tu peux changer dans Moi.' : 'Tu as déjà toutes les récompenses.'}</p><button class="btn big">Encaisser</button></div></div>`, 'dim');
  sound('tick'); setTimeout(() => { if (o.isConnected) { o.classList.add('open'); confetti(); sound('chest'); } }, 900);
  $('button', o).onclick = () => { o.close(); render(); };
}
const apparence = () => { document.documentElement.dataset.accent = S().cos.accent; };
function recompenses() {
  const s = S(), dispo = type => s.cos.got.map(i => COFFRES[i]).filter(c => c?.type === type);
  const choix = (type, defaut) => `<div class="seg wrap" role="group">${[{ v: '', nom: defaut }, ...dispo(type)].map(c => `<button data-cos="${type}" data-v="${c.v}" class="${s.cos[type] === c.v ? 'on' : ''}" aria-pressed="${s.cos[type] === c.v}">${c.nom.replace(/^(Accent |Titre « )| »$/g, '')}</button>`).join('')}</div>`;
  return `<section><h2>Récompenses ${s.cos.got.length}/${COFFRES.length}</h2>${s.cos.got.length ? `<p class="muted">Couleur</p>${choix('accent', 'or')}${dispo('title').length ? `<p class="muted">Titre</p>${choix('title', 'aucun')}` : ''}` : '<p class="muted">Ouvre un coffre de la semaine pour débloquer ta première couleur.</p>'}</section>`;
}

function chest() {
  const r = store.openChest(); if (!r) return;
  const card = r.card !== null ? COLLECTION[r.card] : null;
  const o = overlay(`<div class="reveal"><div class="box"></div>
    <div class="prize"><p>+${r.bps} bps</p>${card ? `<article class="fiche"><h3>${card[0]}</h3><code>${esc(card[1])}</code><p>${card[2]}</p></article><p class="muted">Nouvelle fiche dans ta collection</p>` : '<p class="muted">Collection complète, chapeau.</p>'}<button class="btn big">Encaisser</button></div></div>`, 'dim');
  sound('tick'); setTimeout(() => { if (o.isConnected) { o.classList.add('open'); confetti(); sound('chest'); } }, 900);
  $('button', o).onclick = () => { o.close(); store.checkBadges().forEach(b => toast(`<strong>Badge :</strong> ${b[1]}`)); render(); };
}

function installSheet() {
  const o = overlay(`<div class="sheet"><h2>Installer Carry</h2><ol class="steps"><li>Ouvre cette page dans <b>Safari</b>.</li><li>Touche le bouton <b>Partager</b> (le carré avec une flèche).</li><li>Choisis <b>Sur l’écran d’accueil</b>, puis <b>Ajouter</b>.</li><li>Ouvre Carry depuis son icône.</li></ol><p class="muted">L’app installée a sa propre mémoire. Pour emporter une progression commencée ici : Moi, puis Exporter.</p><button class="btn big">Compris</button></div>`, 'dim');
  $('button', o).onclick = () => o.close();
}

/* ---------- Parcours ---------- */
const domOf = t => TRACKS.find(x => x.id === t)?.dom || t;
function unitItems(tr, u) {
  const dom = domOf(tr);
  const pool = store.pickItems(i => i.dom === dom && i.u === u && i.type !== 'code' && i.type !== 'open', 7, 0);
  const extra = [multiItem(i => i.dom === dom && i.u === u), ...store.pickItems(i => i.dom === dom && i.u === u && i.type === 'open', 1, 0)].filter(Boolean);
  const gens = [];
  for (let k = 0; k < 2; k++) { const g = generate(i => i.dom === dom && i.u === u); if (g) gens.push(g); }
  const codes = store.pickItems(i => i.dom === dom && i.u === u && i.type === 'code', 3, 0).filter(c => !S().code[c.id]).slice(0, 1);
  const lire = (ECONO_SORTIE[u] || MACRO_SCEN[u])?.(); // une sortie de régression ou une publication à interpréter
  return [...alternate(store.shuffle([...pool.slice(0, lire ? 4 : gens.length ? 5 : 6), ...gens, ...(lire ? [lire] : [])]), () => generate(i => i.dom === dom && i.u === u)), ...extra, ...codes];
}
function lesson(tr, unit) {
  let i = 0;
  const o = overlay('', 'lesson');
  const show = () => {
    const [title, body] = unit.cards[i];
    o.innerHTML = `<header class="bar"><button class="x" aria-label="Quitter">✕</button><div class="dots">${unit.cards.map((_, k) => `<i class="${k <= i ? 'on' : ''}"></i>`).join('')}</div><span></span></header>
      <main><article class="card"><p class="muted">${unit.nom}</p><h2>${title}</h2><div>${md(body)}</div></article></main>
      <footer>${i ? '<button class="link back">Précédent</button>' : '<button class="link skip">Aller au quiz</button>'}<button class="btn big next">${i < unit.cards.length - 1 ? 'Suivant' : 'Passer au quiz'}</button></footer>`;
    $('.x', o).onclick = () => o.close();
    $('.back', o)?.addEventListener('click', () => { i--; show(); });
    $('.skip', o)?.addEventListener('click', quiz);
    $('.next', o).onclick = () => { sound('next'); if (i < unit.cards.length - 1) { i++; show(); } else quiz(); };
  };
  const quiz = () => {
    o.close();
    runSession(unitItems(tr, unit.id), {
      title: unit.nom, kind: 'lesson', onClose: () => render(),
      onEnd: ({ ok, done }) => {
        const p = ok / done, stars = p >= 1 ? 3 : p >= .8 ? 2 : p >= .6 ? 1 : 0;
        if (stars > (S().units[unit.id] || 0)) { S().units[unit.id] = stars; store.save(); }
      },
    });
  };
  show();
}
function path() {
  const tr = TRACKS.find(t => t.id === track);
  const myD = Math.round((S().rating[domOf(track)] - 700) / 150);
  const sorted = tr.units;
  const reco = sorted.find(u => !S().units[u.id] && u.d >= myD - 1) || sorted.find(u => !S().units[u.id]);
  const done = sorted.filter(u => S().units[u.id]).length;
  view.innerHTML = `<header class="top"><h1>Parcours</h1></header>
    <div class="rows">${certifRow()}</div>
    <div class="seg wrap" role="tablist">${TRACKS.map(t => `<button role="tab" aria-selected="${t.id === track}" data-tr="${t.id}" class="${t.id === track ? 'on' : ''}">${t.nom}</button>`).join('')}</div>
    <p class="muted">${done} unité${done > 1 ? 's' : ''} validée${done > 1 ? 's' : ''} sur ${sorted.length}. Cote ${Math.round(S().rating[domOf(track)])}, niveau ${label(S().rating[domOf(track)]).toLowerCase()}.</p>
    ${track === 'deriv' ? examRow() : ''}
    <ol class="path">${sorted.map((u, i) => { const st = S().units[u.id] || 0; return `<li style="--x:${[0, 1, 2, 1][i % 4]}" class="${st ? 'done' : ''} ${u === reco ? 'reco' : ''}">
      <button data-u="${u.id}"><i>${st ? '✓' : i + 1}</i><span><b>${u.nom}</b><small>${u === reco ? 'Conseillé pour toi' : st ? '★'.repeat(st) + '☆'.repeat(3 - st) : u.d < myD - 1 ? 'Sans doute acquis' : `${u.cards.length} carte${u.cards.length > 1 ? 's' : ''} puis quiz`}</small></span></button></li>`; }).join('')}</ol>`;
  bindCertif();
  $('#exam')?.addEventListener('click', () => { sound('tick'); startExam(() => render()); });
  $$('[data-tr]', view).forEach(b => b.onclick = () => { track = b.dataset.tr; sound('tick'); path(); });
  $$('[data-u]', view).forEach(b => b.onclick = () => lesson(track, tr.units.find(u => u.id === b.dataset.u)));
}

function examRow() {
  const past = S().exams || [], best = past.length ? Math.max(...past.map(e => e.note)) : null;
  return `<button id="exam" class="examrow"><span><b>Partiel blanc</b><small>${best === null ? '20 questions, 30 minutes, correction à la fin' : `Dernier : ${past.at(-1).note}/${past.at(-1).total}. Record : ${best}/${past.at(-1).total}`}</small></span><em>${EXAM_MINUTES} min</em></button>`;
}

function certifRow() {
  const a = S().amf || {}, e = estimation(a.vu), n = Object.keys(a.vu || {}).length;
  return `<button data-certif><span><b>Certification AMF</b><small>${a.run ? 'Un examen est en cours' : n ? `Estimation : A ${e.A}/${EXAMENS.complet.A} (seuil ${seuil(EXAMENS.complet.A)}), C ${e.C}/${EXAMENS.complet.C} (seuil ${seuil(EXAMENS.complet.C)})` : 'Fiches, entraînement et examens blancs de 120 questions'}</small></span><em>›</em></button>`;
}
const bindCertif = () => $$('[data-certif]', view).forEach(b => b.onclick = () => { sound('tick'); ouvrirCertif(() => render()); });

/* ---------- Jeux ---------- */
const entretienRow = () => `<button data-entretien><span><b>Entretien</b><small>Calcul mental, probas, market making, pitch</small></span><em>${DUREE} min</em></button>`;
const bindEntretien = () => $$('[data-entretien]', view).forEach(b => b.onclick = () => { sound('tick'); lancerEntretien(() => render()); });
function towerCard() {
  const t = towerStats();
  return `<button class="towercard" id="tower"><span class="mini" aria-hidden="true">${Array.from({ length: 8 }, (_, i) => 7 - i).map(i => `<i class="${S().boss[i] ? 'lit' : i === t.f ? 'here' : ''}"></i>`).join('')}</span>
    <span><b>${t.top ? 'Tu es au sommet de la tour' : `Étage ${t.f + 1} : ${t.floor.nom}`}</b><small>${t.top ? `Il reste des étoiles à prendre : ${t.stars} sur ${t.max}` : t.left ? `Encore ${t.left} mission${t.left > 1 ? 's' : ''} avant d’affronter ${t.floor.boss}` : `${t.floor.boss} t’attend`}</small><em>Ta carrière, ${t.stars} ★</em></span></button>`;
}
function challengeRow() {
  const c = dailyChallenge();
  return `<button id="challenge"><span><b>Défi du jour : ${c.nom}</b><small>${c.done ? 'Réussi. Nouveau tirage demain.' : `Niveau ${c.level}, le même tirage toute la journée`}</small></span><em>${c.done ? starsHTML(c.done, 'mini') : '+50 XP'}</em></button>`;
}
function bindArcade() {
  $('#tower')?.addEventListener('click', () => { sound('tick'); tower(() => render()); });
  $('#challenge')?.addEventListener('click', () => { sound('tick'); playChallenge(() => render()); });
}
function games() {
  const a = S().arcade;
  view.innerHTML = `<header class="top"><h1>Jeux</h1></header>
    ${towerCard()}
    <div class="rows">${entretienRow()}${challengeRow()}</div>
    <section><h2>Jeux à niveaux</h2><ul class="levelled">${CAT.map(g => `<li><span class="art" aria-hidden="true">${icon(g.id)}</span><div><b>${g.nom}</b><small>${g.sub}</small>
      <div class="lvls">${[1, 2, 3].map(lv => `<button data-g="${g.id}" data-lv="${lv}" ${unlocked(a, g.id, lv) ? '' : 'disabled'} aria-label="${g.nom}, niveau ${lv} : ${g.levels[lv - 1]}${unlocked(a, g.id, lv) ? '' : ', verrouillé'}"><span>Niveau ${lv}</span>${starsHTML(a[`${g.id}:${lv}`] || 0, 'mini')}</button>`).join('')}</div></div></li>`).join('')}</ul></section>
    <section><h2>Parties rapides</h2><div class="games">${GAMES.map(g => `<button class="game-${g.id}" data-q="${g.id}"><span class="art" aria-hidden="true">${ART[g.id]}</span><span><b>${g.nom}</b><small>${g.sub}</small>${S().records[g.id] !== undefined ? `<em>Record : ${g.rec(S().records[g.id])}</em>` : ''}</span></button>`).join('')}</div></section>`;
  bindArcade();
  bindEntretien();
  $$('[data-lv]', view).forEach(b => b.onclick = () => { sound('tick'); launch(b.dataset.g, +b.dataset.lv, { onClose: () => render() }); });
  $$('[data-q]', view).forEach(b => b.onclick = () => { sound('tick'); startGame(b.dataset.q); watchClose(); });
}
const watchClose = () => new MutationObserver((_, ob) => { if (!$('.overlay')) { ob.disconnect(); render(); } }).observe(document.body, { childList: true });
const svg = p => `<svg viewBox="0 0 64 64">${p}</svg>`;
const ART = {
  sprint: svg('<circle cx="32" cy="36" r="20"/><path d="M32 36V24M26 8h12M32 8v8M48 18l4-4"/>'),
  mm: svg('<rect x="8" y="14" width="22" height="22" rx="5"/><rect x="34" y="30" width="22" height="22" rx="5"/><path d="M15 21h.1M23 29h.1M41 37h.1M45 41h.1M49 45h.1" stroke-width="5"/>'),
  trade: svg('<path d="M8 48l12-14 9 7 13-22 14 10"/><path d="M8 56h48"/>'),
  payoff: svg('<path d="M8 42h22l24-28"/><path d="M8 32h48" stroke-dasharray="3 5"/>'),
  rush: svg('<path d="M20 18 8 32l12 14M44 18l12 14-12 14M36 12l-8 40"/>'),
};

/* ---------- Atelier Python ---------- */
function blocsList(titre, blocs) {
  const today = store.dkey();
  return `<section><h2>${titre}</h2><ul class="blocs">${blocs.map(b => {
    const st = store.blocState(b.id), written = !!st.box, due = st.due && st.due <= today;
    const done = written ? 4 : st.step;
    const info = store.verrou(b.id) ? 'Écrire seul : réussis d’abord B1 à B5' : due ? 'À réécrire aujourd’hui' : written ? (st.due === '9999-12-31' ? 'Acquis' : `Retour le ${st.due.slice(8)}/${st.due.slice(5, 7)}`) : `Palier suivant : ${PALIERS[st.step].toLowerCase()}`;
    return `<li><button data-bloc="${b.id}" class="${due ? 'due' : ''}"><span><b>${b.nom}</b><small>${info}</small></span><em aria-label="${done} paliers sur 4">${[0, 1, 2, 3].map(k => `<i class="${k < done ? 'on' : ''}"></i>`).join('')}</em></button></li>`;
  }).join('')}</ul></section>`;
}
// Un palier réussi enchaîne sur le suivant
function runBloc(id) {
  const st = store.blocState(id), first = st.step;
  if (store.verrou(id)) return toast('Écris d’abord les blocs B1 à B5 de mémoire.');
  const dernier = store.verrou(id, 3) ? 2 : 3;
  runSession([blocItem(id, first)], { title: blocById[id].nom, total: dernier + 1 - first, next: (it, good) => good && it.step < dernier ? blocItem(id, it.step + 1) : null, onClose: () => render() });
}
function code() {
  const s = S(), list = ITEMS.filter(i => i.type === 'code').sort((a, b) => a.d - b.d);
  const next = list.find(c => !s.code[c.id] && c.r >= s.rating.py - 250) || list.find(c => !s.code[c.id]);
  const units = TRACKS.find(t => t.id === 'py').units;
  view.innerHTML = `<header class="top"><h1>Atelier Python</h1></header>
    ${blocsList('Blocs à écrire de mémoire', BLOCS.filter(b => !b.serie))}
    <p class="muted">Ton code tourne vraiment, sur ton téléphone. ${Object.keys(s.code).length} exercice${Object.keys(s.code).length > 1 ? 's' : ''} réussi${Object.keys(s.code).length > 1 ? 's' : ''} sur ${list.length}.</p>
    ${next ? `<button class="btn play" id="next"><span><b>Exercice suivant : ${next.t}</b><small>Choisi selon ta cote Python (${Math.round(s.rating.py)})</small></span></button>` : ''}
    <button class="btn ghost" id="sandbox">Ouvrir le bac à sable</button>
    ${blocsList('Entraîner un modèle', BLOCS.filter(b => b.serie === 'ml'))}
    ${units.map(u => { const ex = list.filter(c => c.u === u.id); return ex.length ? `<section><h2>${u.nom}</h2><div class="rows">${ex.map(c => `<button data-c="${c.id}"><span><b>${c.t}</b><small>Difficulté ${c.d}/6</small></span><em>${s.code[c.id] ? '✓' : ''}</em></button>`).join('')}</div></section>` : ''; }).join('')}`;
  const open = id => runSession([byId[id]], { title: 'Exercice', onClose: () => render() });
  $('#next')?.addEventListener('click', () => open(next.id));
  $$('[data-c]', view).forEach(b => b.onclick = () => open(b.dataset.c));
  $$('[data-bloc]', view).forEach(b => b.onclick = () => { sound('tick'); runBloc(b.dataset.bloc); });
  $('#sandbox').onclick = sandbox;
}
function sandbox() {
  let saved = 'prix = [100, 103, 101, 108]\nr = [b / a - 1 for a, b in zip(prix, prix[1:])]\nfor x in r:\n    print(f"{x:+.2%}")\n';
  try { saved = localStorage.getItem('carry.sandbox') || saved; } catch {}
  const o = overlay(`<header class="bar"><button class="x" aria-label="Quitter">✕</button><h2>Bac à sable</h2><span></span></header><main><div class="q">${editorHTML(saved)}<div class="output" aria-live="polite"></div></div></main><footer><button class="btn big">Exécuter</button></footer>`, 'session');
  const ta = bindEditor(o), out = $('.output', o), btn = $('footer button', o);
  ta.addEventListener('input', () => { try { localStorage.setItem('carry.sandbox', ta.value); } catch {} });
  $('.x', o).onclick = () => o.close();
  btn.onclick = async () => {
    btn.disabled = true; ta.blur(); out.innerHTML = '<p class="muted loading">Exécution…</p>';
    const r = await runPython(ta.value, [], t => out.innerHTML = `<p class="muted loading">${t}</p>`);
    out.innerHTML = resultHTML(r); btn.disabled = false; out.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };
}

/* ---------- Moi ---------- */
const COULEURS = { fin: '#E9C46A', // fixe : l'accent choisi ne doit pas confondre deux domaines
  py: 'var(--up)', quant: 'var(--vio)', logic: 'var(--down)' };
function courbes() {
  const s = S(), jours = Object.keys(s.days).filter(k => s.days[k].r && k >= store.addDays(store.dkey(), -30)).sort();
  if (jours.length < 2) return '<p class="muted">Tes courbes apparaissent après deux jours joués.</p>';
  const vals = jours.flatMap(k => Object.values(s.days[k].r)), lo = Math.min(...vals) - 20, hi = Math.max(...vals) + 20;
  const x = i => 4 + i * 312 / (jours.length - 1), y = v => 116 - (v - lo) / (hi - lo) * 112;
  return `<svg class="courbes" viewBox="0 0 320 120" role="img" aria-label="Cote par domaine sur 30 jours">${Object.keys(store.DOMS).map(d => `<polyline fill="none" stroke="${COULEURS[d]}" stroke-width="2.5" stroke-linejoin="round" points="${jours.map((k, i) => `${x(i)},${y(s.days[k].r[d])}`).join(' ')}"/>`).join('')}</svg>
    <p class="legende">${Object.entries(store.DOMS).map(([d, n]) => `<span><i style="background:${COULEURS[d]}"></i>${n}</span>`).join('')}</p>`;
}
function historiqueEntretiens() {
  const l = (S().itv || []).slice(-8);
  if (!l.length) return '<p class="muted">Pas encore d’entretien. Le premier bilan s’affichera ici.</p>';
  return `<ul class="histo">${Object.entries(FAMILLES).map(([id, n]) => `<li><span>${n}</span><em aria-label="Scores : ${l.map(x => Math.round(x[id] * 100) + ' %').join(', ')}">${l.map(x => `<i style="height:${Math.max(6, x[id] * 100)}%"></i>`).join('')}</em><b>${Math.round(l.at(-1)[id] * 100)} %</b></li>`).join('')}</ul>`;
}
function faiblesse() {
  const s = S(), f = pointFaible(s.days, s.itv || [], s.rating, store.dkey(), s.cibles);
  const nom = f.type === 'dom' ? store.DOMS[f.id] : FAMILLES[f.id];
  return `<section class="faible"><h2>Ton point faible de la semaine</h2><p><b>${nom}</b>${f.taux === null ? ' : ta cote la plus basse' : ` : ${Math.round(f.taux * 100)} % de réussite`}.</p><button class="btn" id="travailler" data-type="${f.type}" data-id="${f.id}">M’entraîner</button></section>`;
}
// lance l'exercice qui correspond au point faible
function travailler(type, id) {
  const onClose = () => render();
  if (type === 'itv') return lancerEntretien(onClose, id);
  const pool = store.pickItems(i => i.dom === id && i.type !== 'code', id === 'py' ? 6 : 8);
  runSession(id === 'py' ? [...pool, ...store.nextBlocs(1)] : pool, { title: `Entraînement ${store.DOMS[id]}`, onClose });
}
function heatmap() {
  const s = S(), today = new Date(), offset = (today.getDay() + 6) % 7, cells = [];
  for (let i = 15 * 7 + offset; i >= 0; i--) {
    const d = s.days[store.addDays(store.dkey(), -i)], v = d ? d.xp : 0;
    cells.push(`<i class="h${v === 0 ? 0 : v < s.dailyGoal ? 1 : v < s.dailyGoal * 2 ? 2 : 3}"></i>`);
  }
  return `<div class="heat" role="img" aria-label="Activité des 16 dernières semaines">${cells.join('')}</div>`;
}
function me() {
  const s = S(), lv = store.level(), n = s.notif;
  view.innerHTML = `<header class="top"><h1>${s.name ? esc(s.name) : 'Moi'}</h1><div class="chips">${s.cos.title ? `<span class="chip gold">${esc(s.cos.title)}</span>` : ''}<span class="chip">${lv.name}</span></div></header>
    <section><h2>Tes cotes</h2><ul class="skills">${Object.entries(store.DOMS).map(([k, nom]) => `<li><span>${nom}</span><b>${Math.round(s.rating[k])}</b><i><u class="${k}" style="width:${Math.max(4, Math.min(100, (s.rating[k] - 700) / 10))}%"></u></i><small>${label(s.rating[k])}</small></li>`).join('')}</ul></section>
    ${faiblesse()}
    <section><h2>Ta progression</h2>${courbes()}</section>
    <section><h2>Tes entretiens</h2>${historiqueEntretiens()}</section>
    <section><h2>Ton assiduité</h2>${heatmap()}<p class="muted">Série actuelle ${store.liveStreak()} j, record ${s.best} j. ${fmt(s.xp)} XP au total.</p>
      <div class="rows"><button id="put" ${s.puts >= 2 || s.bps < 100 ? 'disabled' : ''}><span><b>Gels de série : ${s.puts}/2</b><small>Un jour manqué en consomme un. Un gagné tous les 7 jours d’affilée.</small></span><em>100 bps</em></button></div></section>
    ${recompenses()}
    <section><h2>Badges ${s.badges.length}/${store.BADGES.length}</h2><div class="badges">${store.BADGES.map(b => `<div class="${s.badges.includes(b[0]) ? 'got' : ''}"><i></i><b>${b[1]}</b><small>${b[2]}</small></div>`).join('')}</div></section>
    <section><h2>Fiches ${s.cards.length}/${COLLECTION.length}</h2><div class="fiches">${COLLECTION.map((c, i) => s.cards.includes(i) ? `<button class="fiche"><h3>${c[0]}</h3><code>${esc(c[1])}</code><p>${c[2]}</p></button>` : '<div class="fiche locked" aria-label="Fiche verrouillée">?</div>').join('')}</div></section>
    <section><h2>Rappel quotidien</h2>
      <div class="seg">${[8, 12, 18, 21].map(h => `<button data-h="${h}" class="${n.slot === h ? 'on' : ''}">${h} h</button>`).join('')}</div>
      <button class="btn" id="notif">${n.on ? 'Désactiver les notifications' : 'Activer les notifications'}</button>
      ${n.on ? '<button class="btn ghost" id="ntest">Envoyer une notification test</button>' : ''}
      <button class="link" id="ics">Ou ajouter un rappel à mon calendrier</button>
      <p class="muted">Envoi dans l’heure choisie (heure de Paris), seulement si ta journée n’est pas validée.</p></section>
    <section class="form"><h2>Réglages</h2>
      <label>Prénom <input id="name" value="${esc(s.name)}" maxlength="20"></label>
      <label>Objectif <select id="goal">${Object.entries(store.GOALS).map(([k, v]) => `<option value="${k}" ${k === s.goal ? 'selected' : ''}>${v[0]}</option>`).join('')}</select></label>
      <label>XP par jour <select id="dg">${[30, 60, 120].map(v => `<option ${v === s.dailyGoal ? 'selected' : ''}>${v}</option>`).join('')}</select></label>
      <label>Date des examens <input type="date" id="exam" value="${s.exam}"></label>
      <label class="check">Sons (coupés en mode silencieux) <input type="checkbox" id="snd" ${s.sound ? 'checked' : ''}></label>
      <button class="btn ghost" id="redo">Refaire le test de niveau</button>
      <button class="btn ghost" id="exp">Exporter ma progression</button>
      <button class="btn ghost" id="imp">Importer une progression</button>
      <button class="link danger" id="rst">Tout effacer</button></section>`;
  $('#travailler').onclick = e => { sound('tick'); travailler(e.currentTarget.dataset.type, e.currentTarget.dataset.id); };
  $$('[data-cos]', view).forEach(b => b.onclick = () => { s.cos[b.dataset.cos] = b.dataset.v; store.save(); apparence(); sound('tick'); me(); });
  $('#put').onclick = () => { if (store.buyPut()) { sound('coins'); me(); } };
  $$('.fiche:not(.locked)', view).forEach(b => b.onclick = () => { b.classList.toggle('flip'); sound('flip'); });
  $$('[data-h]', view).forEach(b => b.onclick = () => { s.notif.slot = +b.dataset.h; store.save(); notify.sync(); me(); });
  $('#notif').onclick = async e => {
    e.target.disabled = true;
    try { if (n.on) await notify.disable(); else { await notify.enable(n.slot); toast('Rappels activés.'); } } catch (err) { toast(esc(err.message)); }
    me();
  };
  $('#ntest')?.addEventListener('click', () => notify.test().then(() => toast('Notification envoyée.')).catch(e => toast(esc(e.message))));
  $('#ics').onclick = () => notify.calendar(s.notif.slot);
  $('#name').onchange = e => { s.name = e.target.value.trim(); store.save(); };
  $('#goal').onchange = e => { s.goal = e.target.value; store.save(); };
  $('#dg').onchange = e => { s.dailyGoal = +e.target.value; const t = store.today(); delete t.quests; store.save(); celebrate(store.gain(0)); me(); };
  $('#exam').onchange = e => { s.exam = e.target.value; store.save(); };
  $('#snd').onchange = e => { s.sound = e.target.checked; store.save(); if (s.sound) sound('win'); };
  $('#redo').onclick = () => runPlacement(results, () => render());
  $('#exp').onclick = () => {
    const data = store.exportData();
    const o = overlay(`<div class="sheet"><h2>Ta sauvegarde</h2><p class="muted">Copie ce texte et garde-le dans tes Notes.</p><textarea readonly rows="6">${data}</textarea><button class="btn big copy">Copier</button><button class="link close">Fermer</button></div>`, 'dim');
    $('.copy', o).onclick = () => { $('textarea', o).select(); (navigator.clipboard?.writeText(data) || Promise.reject()).catch(() => document.execCommand('copy')); toast('Copié.'); };
    $('.close', o).onclick = () => o.close();
  };
  $('#imp').onclick = () => {
    const o = overlay(`<div class="sheet"><h2>Importer</h2><p class="muted">Colle ta sauvegarde. Elle remplace la progression actuelle.</p><textarea rows="6"></textarea><button class="btn big ok">Importer</button><button class="link close">Annuler</button></div>`, 'dim');
    $('.ok', o).onclick = () => { try { store.importData($('textarea', o).value); o.close(); toast('Progression importée.'); apparence(); render('home'); } catch { toast('Ce texte n’est pas une sauvegarde Carry.'); } };
    $('.close', o).onclick = () => o.close();
  };
  let armed = false;
  $('#rst').onclick = e => { if (!armed) { armed = true; e.target.textContent = 'Toucher encore pour tout effacer'; return; } notify.disable().finally(() => { store.reset(); apparence(); onboarding(); }); };
}

/* ---------- Première ouverture ---------- */
function results(ans) {
  const s = S(), c = store.composite();
  const tips = [];
  for (const tr of TRACKS.filter(t => !t.dom)) { const d = Math.round((s.rating[tr.id] - 700) / 150); const u = tr.units.find(u => u.d >= d - 1) || tr.units.at(-1); tips.push(`<li><b>${tr.nom}</b><span>commence par « ${u.nom} »</span></li>`); }
  const o = overlay(`<main class="summary"><h1>Ton niveau de départ</h1><div class="bigxp"><b>0</b><span>ta cote d’introduction</span></div>
    <ul class="moves">${Object.entries(store.DOMS).map(([k, n]) => `<li><span>${n}<small>${ans[k][0]}/${ans[k][1]} réussies</small></span><b>${s.rating[k]}</b><em>${label(s.rating[k])}</em></li>`).join('')}</ul>
    <h2>Par où commencer</h2><ul class="tips">${tips.join('')}</ul>
    <p class="muted">C’est une première estimation : elle s’affine à chaque réponse.</p></main><footer><button class="btn big">${s.notif.on ? 'Terminer' : 'Continuer'}</button></footer>`, 'session');
  countUp($('.bigxp b', o), c, 700, 1400); confetti(); sound('win');
  $('footer button', o).onclick = () => { o.close(); render('home'); if (!s.notif.on && notify.isStandalone()) askNotif(); };
}
function askNotif() {
  let slot = 18;
  const o = overlay(`<div class="sheet"><h2>Un rappel par jour ?</h2><p>Seulement si tu n’as pas encore fait ta séance. À quelle heure ?</p><div class="seg">${[8, 12, 18, 21].map(h => `<button data-h="${h}" class="${h === slot ? 'on' : ''}">${h} h</button>`).join('')}</div><button class="btn big yes">Activer les rappels</button><button class="link no">Plus tard</button></div>`, 'dim');
  $$('[data-h]', o).forEach(b => b.onclick = () => { slot = +b.dataset.h; $$('[data-h]', o).forEach(x => x.classList.toggle('on', x === b)); });
  $('.yes', o).onclick = async () => { try { await notify.enable(slot); toast('Rappels activés.'); } catch (e) { toast(esc(e.message)); } o.close(); };
  $('.no', o).onclick = () => o.close();
}
function onboarding() {
  const s = S();
  const o = overlay('', 'onboard');
  const logo = `<svg viewBox="0 0 120 80" class="logo" aria-hidden="true">${[[10, 52, 20], [34, 38, 24], [58, 44, 14, 'd'], [82, 18, 34], [106, 6, 22]].map(([x, y, h, c], i) => `<g class="cdl ${c ? 'down' : 'up'}" style="--i:${i * 3}"><line x1="${x}" x2="${x}" y1="${y - 6}" y2="${y + h + 8}"/><rect x="${x - 7}" y="${y}" width="14" height="${h}" rx="3"/></g>`).join('')}</svg>`;
  const step = (html, btn, next, alt, altFn) => {
    o.innerHTML = `<main><div class="ob">${html}</div></main><footer><button class="btn big">${btn}</button>${alt ? `<button class="link">${alt}</button>` : ''}</footer>`;
    $('footer .btn', o).onclick = () => { sound('tick'); next(); };
    if (alt) $('footer .link', o).onclick = altFn;
  };
  const install = () => step(`${logo}<h1>Installe d’abord Carry</h1><ol class="steps"><li>Dans <b>Safari</b>, touche <b>Partager</b>.</li><li>Choisis <b>Sur l’écran d’accueil</b>.</li><li>Ouvre Carry depuis son icône.</li></ol><p class="muted">C’est indispensable pour les notifications, et ta progression restera dans l’app installée.</p>`, 'J’ai compris, continuer ici', hello);
  const hello = () => step(`${logo}<h1>Carry</h1><p class="lead">La finance de marché et Python, dix minutes par jour. Chaque jour en position rapporte.</p><label>Ton prénom<input id="nm" maxlength="20" autocomplete="given-name" value="${esc(s.name)}"></label>`, 'Commencer', () => { s.name = $('#nm', o).value.trim(); store.save(); goal(); }, 'J’ai déjà une sauvegarde', () => { const t = prompt('Colle ta sauvegarde Carry'); if (!t) return; try { store.importData(t); o.close(); render('home'); } catch { toast('Sauvegarde non reconnue.'); } });
  const choice = (title, opts, current, set, next) => {
    step(`<h1>${title}</h1><div class="choices">${opts.map(([v, a, b]) => `<button data-v="${v}" class="${String(v) === String(current) ? 'on' : ''}"><b>${a}</b>${b ? `<small>${b}</small>` : ''}</button>`).join('')}</div>`, 'Continuer', next);
    $$('[data-v]', o).forEach(b => b.onclick = () => { set(b.dataset.v); store.save(); sound('tick'); $$('[data-v]', o).forEach(x => x.classList.toggle('on', x === b)); });
  };
  const goal = () => choice('Tu vises quoi ?', Object.entries(store.GOALS).map(([k, v]) => [k, v[0]]), s.goal, v => s.goal = v, time);
  const time = () => choice('Quel rythme ?', [[30, 'Tranquille', 'environ 5 minutes par jour'], [60, 'Régulier', 'environ 10 minutes par jour'], [120, 'Intensif', 'environ 20 minutes par jour']], s.dailyGoal, v => s.dailyGoal = +v, test);
  const test = () => step(`<h1>Calibrons ton niveau</h1><p class="lead">18 questions qui s’adaptent à tes réponses : finance, Python, probas et logique.</p><p>Si tu ne sais pas, dis-le : deviner fausse la mesure. Des questions sembleront dures, c’est voulu.</p>`, 'Lancer le test', () => { o.close(); runPlacement(results, onboarding); }, 'Passer, je découvre', () => { s.placed = true; store.save(); o.close(); render('home'); });
  if (notify.isIOS() && !notify.isStandalone()) install(); else hello();
}

/* ---------- Démarrage ---------- */
store.hooks.day = () => { notify.sync(); navigator.clearAppBadge?.().catch(() => {}); };
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
navigator.storage?.persist?.().catch(() => {});
document.addEventListener('visibilitychange', () => { if (!document.hidden && S().placed && !$('.overlay')) render(); });
apparence();
render('home');
if (!S().placed) onboarding();
else { notify.sync(); if (store.dayDone()) navigator.clearAppBadge?.().catch(() => {}); }
