import { ITEMS, byId } from './pool.js';
import { BLOCS, RETOURS, blocItem, blocById } from './content/blocs.js';
import { COLLECTION } from './content/lessons.js';
import { lundi, tirerObjectifs, avancement, COFFRES } from './content/semaine.js';

const KEY = 'carry.v1';
export const DOMS = { fin: 'Finance', py: 'Python', quant: 'Probas', logic: 'Logique' };
export const GOALS = {
  st: ['Sales & trading', { fin: .45, py: .2, quant: .2, logic: .15 }],
  quant: ['Finance quantitative', { fin: .25, py: .35, quant: .3, logic: .1 }],
  am: ['Asset management', { fin: .45, py: .25, quant: .2, logic: .1 }],
  corp: ["Finance d'entreprise", { fin: .6, py: .15, quant: .15, logic: .1 }],
  explore: ['Je découvre encore', { fin: .4, py: .3, quant: .2, logic: .1 }],
};
const fresh = () => ({
  v: 1, name: '', goal: 'explore', dailyGoal: 60, placed: false, sound: true, exam: '',
  xp: 0, bps: 50, puts: 1, streak: 0, best: 0, lastValid: '',
  rating: { fin: 1100, py: 1100, quant: 1100, logic: 1100 }, n: 0,
  days: {}, seen: {}, srs: {}, units: {}, code: {}, cards: [], badges: [], chests: {}, daily: {},
  records: {}, jour: null, seances: 0, tour: 0, faite: '', notif: { slot: 18, on: false },
  amf: null, arcade: {}, boss: {}, challenge: {}, algo: {}, exams: [], len: 15, blocs: {}, itv: [], week: null, cos: { got: [], accent: '', title: '' }, cibles: {},
});
let S = fresh();
try { const raw = localStorage.getItem(KEY); if (raw) S = { ...S, ...JSON.parse(raw) }; } catch {}
export const state = () => S;
export const hooks = {};
export function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} }
export function reset() { S = fresh(); save(); }
export function exportData() { return btoa(unescape(encodeURIComponent(JSON.stringify(S)))); }
export function importData(txt) {
  const o = JSON.parse(decodeURIComponent(escape(atob(txt.trim()))));
  if (o.v !== 1 || !o.rating) throw new Error('format');
  S = { ...fresh(), ...o }; save();
}

export const dkey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const addDays = (key, n) => { const d = new Date(key + 'T12:00'); d.setDate(d.getDate() + n); return dkey(d); };
const gap = (a, b) => Math.round((new Date(b + 'T12:00') - new Date(a + 'T12:00')) / 864e5);
export const hash = s => { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };

export function composite(r = S.rating) {
  const w = (GOALS[S.goal] || GOALS.explore)[1];
  return Math.round(Object.keys(w).reduce((s, k) => s + w[k] * r[k], 0));
}
export function today() {
  const k = dkey();
  if (!S.days[k]) { const c = composite(); S.days[k] = { o: c, h: c, l: c, c, xp: 0, n: 0, ok: 0, q: {} }; }
  return S.days[k];
}
// Série affichée : 0 si trop de jours manqués pour être protégés
export function liveStreak() {
  if (!S.lastValid) return 0;
  const missed = gap(S.lastValid, dkey()) - 1;
  return missed <= S.puts ? S.streak : 0;
}
// Bilan d'entretien. Un point travaillé seul ne compte pas comme un entretien : il met à jour
// le score de sa famille pour le point faible, jusqu'au prochain entretien complet.
export function noterEntretien(scores, famille) {
  if (famille) { (S.cibles ||= {})[famille] = { d: dkey(), s: scores[famille] }; save(); return; }
  (S.itv ||= []).push({ d: dkey(), ...scores });
  S.itv = S.itv.slice(-30); S.cibles = {}; count('entretien'); save();
}
export const dayDone = () => S.lastValid === dkey();
// Jours manqués que les gels couvriront à la prochaine journée validée (0 : rien à signaler)
export function joursGeles() {
  if (!S.lastValid || dayDone()) return 0;
  const missed = gap(S.lastValid, dkey()) - 1;
  return missed > 0 && missed <= S.puts ? missed : 0;
}

export const LEVELS = [[0, 'Stagiaire'], [300, 'Summer analyst'], [900, 'Analyste'], [2000, 'Associate'], [4000, 'Vice President'], [7000, 'Director'], [12000, 'Managing Director'], [20000, 'Partner']];
export function level() {
  let i = 0; while (i + 1 < LEVELS.length && S.xp >= LEVELS[i + 1][0]) i++;
  const next = LEVELS[i + 1];
  return { i, name: LEVELS[i][1], next: next?.[1], pct: next ? (S.xp - LEVELS[i][0]) / (next[0] - LEVELS[i][0]) : 1, left: next ? next[0] - S.xp : 0 };
}

// Ajoute de l'XP ; renvoie les évènements à célébrer
export function gain(xp) {
  const ev = [], before = level().i, t = today();
  S.xp += Math.round(xp); t.xp += Math.round(xp);
  if (t.xp >= S.dailyGoal) ev.push(...valider());
  if (level().i > before) ev.push({ type: 'level', name: level().name });
  save(); return ev;
}
// La journée compte pour la série (objectif d'XP atteint, ou séance du jour terminée)
function valider() {
  const ev = [], t = today();
  if (!dayDone()) {
    const k = dkey(); let used = 0;
    if (!S.lastValid) S.streak = 1;
    else {
      const missed = gap(S.lastValid, k) - 1;
      if (missed <= 0) S.streak++;
      else if (missed <= S.puts) { S.puts -= missed; used = missed; S.streak++; }
      else S.streak = 1;
    }
    S.lastValid = k; S.best = Math.max(S.best, S.streak); S.bps += 10;
    t.q.jour = 1;
    ev.push({ type: 'day', streak: S.streak, used });
    // un gel de série tous les 7 jours d'affilée, 2 en réserve au maximum
    if (S.streak % 7 === 0 && S.puts < 2) { S.puts++; ev.push({ type: 'gel', puts: S.puts }); }
  }
  return ev;
}

export const seanceFaite = () => S.faite === dkey();
// La séance du jour, gardée en cours pour pouvoir la reprendre plus tard dans la journée
// une séance de l'ancien format long (plus de 8 exercices) n'est pas reprise
export const seanceEnCours = () => S.jour?.k === dkey() && S.jour.reste.length && S.jour.total <= 8 ? S.jour : null;
export function prochainTour() { const t = S.tour++; save(); return t; }
export function garderSeance(reste, total, acquis) { S.jour = { k: dkey(), reste, total, acquis }; save(); }
export function annulerSeance() { S.jour = null; save(); }
export function finirSeance() {
  S.jour = null;
  if (seanceFaite()) { save(); return []; }
  S.faite = dkey(); S.seances++; count('seance');
  const ev = valider(); save(); return ev;
}
export function count(key, n = 1) { const t = today(); t.q[key] = key === 'combo' ? Math.max(t.q[key] || 0, n) : (t.q[key] || 0) + n; save(); }

// Bougie du jour après le test de niveau. Première fois : elle part de la moyenne du marché (1100).
// Test refait : `before` (la bougie d'avant le test) garde son ouverture ; haut et bas s'étendent à la clôture.
export function placementCandle(before) {
  const c = composite(), b = before || { o: 1100, h: 1100, l: 1100 };
  Object.assign(today(), { o: b.o, h: Math.max(b.h, c), l: Math.min(b.l, c), c });
  save();
}

// XP d'un mini-jeu : pleine pour les 3 premières parties payées du jour, puis 0
export const GAME_CAP = 3;
export const playsLeft = key => GAME_CAP - (today().plays?.[key] || 0);
export function gameXp(key, xp) {
  if (!(xp > 0) || playsLeft(key) <= 0) return 0;
  const t = today(); (t.plays ||= {})[key] = (t.plays[key] || 0) + 1; save();
  return xp;
}

// Elo avec correction du hasard. Rejouer (question déjà vue aujourd'hui, ou code déjà réussi)
// ne touche ni la cote, ni les compteurs : renvoie false pour ne pas donner d'XP non plus.
export function answer(item, ok) {
  const dom = item.dom, r = S.rating[dom], t = today(), gen = item.id === 'gen';
  const replay = !gen && !!(t.seen?.[item.id] || (item.type === 'code' && !item.bloc && S.code[item.id]));
  if (item.bloc) blocResult(item, ok);
  if (!gen) (t.seen ||= {})[item.id] = 1;
  const guess = item.type === 'mcq' ? 1 / item.o.length : 0;
  const p = guess + (1 - guess) / (1 + 10 ** (((item.r || 700 + item.d * 150) - r) / 400));
  const K = Math.max(14, 48 - S.n / 6) * (item.type === 'open' ? .5 : 1); // auto-évaluation : moitié moins de poids
  if (!replay) {
    S.rating[dom] = Math.min(1900, Math.max(700, r + K * ((ok ? 1 : 0) - p)));
    S.n++; t.n++; if (ok) t.ok++;
    t.c = composite(); t.h = Math.max(t.h, t.c); t.l = Math.min(t.l, t.c);
    // pour la page Moi : cote de chaque domaine et réussites du jour
    t.r = Object.fromEntries(Object.entries(S.rating).map(([k, v]) => [k, Math.round(v)]));
    const c = ((t.dom ||= {})[dom] ||= [0, 0]); if (ok) c[0]++; c[1]++;
    if (ok) { count('correct'); if (dom === 'py') count('py'); if (dom === 'logic') count('brain'); }
  }
  if (!gen && !item.bloc) { // les blocs ont leur propre calendrier
    S.seen[item.id] = Date.now();
    const card = S.srs[item.id];
    // Répétition espacée (boîtes de Leitner)
    if (!ok) S.srs[item.id] = { box: 0, due: addDays(dkey(), 1) };
    else if (card && card.due <= dkey()) { // on ne monte de boîte qu'à l'échéance
      card.box++;
      if (card.box > 3) delete S.srs[item.id];
      else card.due = addDays(dkey(), [1, 3, 7, 16][card.box]);
    }
  }
  if (item.type === 'code' && ok) S.code[item.id] = true;
  save();
  return !replay;
}
// Blocs Python : step = palier atteint (0 à 3) ; au palier « écrire », retour à J+1, J+3, J+7, J+16
export function blocState(id) { return S.blocs?.[id] || { step: 0, box: 0, due: '' }; }
// certains blocs n'ouvrent l'écriture libre qu'après d'autres, réussis au moins une fois
export const verrou = (id, step = blocState(id).step) => step === 3 && !!blocById[id].requis?.some(r => !blocState(r).ecrit);
function blocResult({ bloc, step }, ok) {
  const b = { ...blocState(bloc) };
  if (step < 3) { if (ok && step === b.step) b.step = step + 1; }
  else if (!ok) { b.box = 0; b.due = addDays(dkey(), 1); }
  else if (!b.due || b.due <= dkey()) { // réécrire avant l'échéance n'avance pas le calendrier
    b.due = b.box < RETOURS.length ? addDays(dkey(), RETOURS[b.box]) : '9999-12-31';
    b.box = Math.min(RETOURS.length, b.box + 1);
  }
  b.seen = dkey();
  if (step === 3 && ok) b.ecrit = true;
  (S.blocs ||= {})[bloc] = b;
  if (step === 3 && ok) count('bloc'); // réécrit de mémoire
}
// Bloc à proposer : d'abord ceux à réécrire, puis celui en cours, puis un nouveau
export function nextBlocs(n = 1) {
  const today = dkey(), st = b => blocState(b.id);
  const due = BLOCS.filter(b => st(b).due && st(b).due <= today);
  const encours = BLOCS.filter(b => st(b).seen && !st(b).due).sort((a, b) => st(b).step - st(a).step);
  const neufs = BLOCS.filter(b => !st(b).seen);
  return [...due, ...encours, ...neufs].filter(b => !verrou(b.id)).slice(0, n).map(b => blocItem(b.id, st(b).step));
}
export const dueReviews = () => Object.entries(S.srs).filter(([id, c]) => c.due <= dkey() && byId[id]).map(([id]) => byId[id]);

const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export { shuffle };
// Brainteaser du jour : ordre mélangé fixe parcouru au fil des jours, aucun ne revient avant le tour complet
const BRAINS = ITEMS.filter(i => i.dom === 'logic').sort((a, b) => hash(a.id) - hash(b.id));
export const dailyBrain = (key = dkey()) => BRAINS[Math.round(Date.parse(key + 'T12:00Z') / 864e5) % BRAINS.length];

// Items proches du niveau (cible ~70 % de réussite), peu vus
export function pickItems(filter, n, offset = -50) {
  const scored = ITEMS.filter(filter).map(it => {
    const target = S.rating[it.dom] + offset;
    const age = S.seen[it.id] ? (Date.now() - S.seen[it.id]) / 864e5 : 30;
    return { it, s: Math.abs(it.r - target) / 100 + Math.max(0, 7 - age) * 1.5 + Math.random() * 2.2 };
  }).sort((a, b) => a.s - b.s);
  return scored.slice(0, n).map(x => x.it);
}

const QUESTS = [
  ['xp', () => S.dailyGoal, n => `Gagner ${n} XP`],
  ['correct', () => 10, n => `Réussir ${n} questions`],
  ['py', () => 3, n => `Réussir ${n} questions Python`],
  ['game', () => 1, () => 'Jouer à un mini-jeu'],
  ['brain', () => 1, () => 'Craquer un brainteaser'],
  ['combo', () => 5, n => `Enchaîner ${n} bonnes réponses`],
  ['lesson', () => 1, () => 'Terminer une unité du parcours'],
];
export function quests() {
  const k = dkey(), t = today();
  if (!t.quests) {
    let h = hash(k); const pool = QUESTS.slice(1), ids = ['xp'];
    while (ids.length < 3) { const i = h % pool.length; ids.push(pool.splice(i, 1)[0][0]); h = hash(k + ids.length + h); }
    t.quests = ids; save();
  }
  return t.quests.map(id => {
    const [, goal, label] = QUESTS.find(q => q[0] === id), n = goal();
    const v = id === 'xp' ? t.xp : (t.q[id] || 0);
    return { id, label: label(n), n, v: Math.min(v, n), done: v >= n };
  });
}
export const chestReady = () => quests().every(q => q.done) && !S.chests[dkey()];
export function openChest() {
  if (!chestReady()) return null;
  S.chests[dkey()] = true;
  const bps = 20 + Math.floor(Math.random() * 41);
  const left = COLLECTION.map((_, i) => i).filter(i => !S.cards.includes(i));
  const card = left.length ? left[Math.floor(Math.random() * left.length)] : null;
  if (card !== null) S.cards.push(card);
  S.bps += bps; save(); return { bps, card };
}
// Une série déjà rompue est actée : un put acheté après coup ne la fait pas revivre
function settle() {
  if (S.lastValid && !liveStreak()) { S.streak = 0; S.lastValid = ''; }
}
export function buyPut() { if (S.puts >= 2 || S.bps < 100) return false; settle(); S.bps -= 100; S.puts++; save(); return true; }

// Jeux à niveaux : chaque nouvelle étoile rapporte, le défi du jour une fois par jour ;
// rejouer sans progresser ne donne qu'un peu d'XP, plafonné comme les autres mini-jeux.
export const STAR_XP = 30, DAILY_XP = 50, REPLAY_XP = 10;
export function arcadeResult(key, stars, daily = false) {
  const prev = S.arcade[key] || 0; let xp = 0, bonus = 0;
  if (stars > prev) { xp = (stars - prev) * STAR_XP; S.arcade[key] = stars; }
  if (daily && stars && !S.challenge[dkey()]) { S.challenge[dkey()] = stars; bonus = DAILY_XP; S.bps += 15; }
  if (!xp && !bonus && stars) xp = gameXp(key.split(':')[0], REPLAY_XP);
  count('game'); save();
  return { xp: xp + bonus, bonus, fresh: Math.max(0, stars - prev) };
}
export function bossWin(i) {
  if (S.boss[i]) return { xp: 0, bps: 0 };
  S.boss[i] = dkey(); S.bps += 50; save();
  return { xp: 80, bps: 50 };
}

// Objectifs de la semaine, tirés le lundi ; la progression vient des compteurs de chaque jour
export function semaine() {
  const k = lundi(dkey());
  if (S.week?.k !== k) { S.week = { k, ids: tirerObjectifs(k) }; save(); }
  return avancement(S.days, k, S.week.ids);
}

export const weekChestReady = () => semaine().every(o => o.done) && !S.week.claimed;
// Le coffre de la semaine débloque la récompense suivante de la liste et la met aussitôt en place
export function openWeekChest() {
  if (!weekChestReady()) return null;
  S.week.claimed = true;
  const c = COFFRES[S.cos.got.length] || null;
  if (c) { S.cos.got.push(S.cos.got.length); S.cos[c.type] = c.v; } else S.bps += 100;
  save(); return { c };
}

export const BADGES = [
  ['first', 'Premier trade', 'Terminer une séance', () => S.n >= 5],
  ['s3', 'Trois jours en position', 'Série de 3 jours', () => S.best >= 3],
  ['s7', 'Semaine verte', 'Série de 7 jours', () => S.best >= 7],
  ['s30', 'Long terme', 'Série de 30 jours', () => S.best >= 30],
  ['s100', 'Buy and hold', 'Série de 100 jours', () => S.best >= 100],
  ['n100', 'Volume', '100 réponses', () => S.n >= 100],
  ['n500', 'Flow desk', '500 réponses', () => S.n >= 500],
  ['code1', 'Hello, market', 'Premier exercice de code réussi', () => Object.keys(S.code).length >= 1],
  ['code10', 'Desk quant', '10 exercices de code réussis', () => Object.keys(S.code).length >= 10],
  ['fin1400', 'Cote finance 1400', 'Atteindre 1400 en finance', () => S.rating.fin >= 1400],
  ['py1400', 'Cote Python 1400', 'Atteindre 1400 en Python', () => S.rating.py >= 1400],
  ['mm', 'Teneur de marché', 'Finir le market maker en gain', () => (S.records.mm ?? 0) > 0],
  ['sprint', 'Calculette humaine', '15 bonnes réponses au sprint', () => (S.records.sprint ?? 0) >= 15],
  ['cards', 'Collectionneur', '10 fiches en collection', () => S.cards.length >= 10],
  ['floor1', 'Embauché', 'Battre le premier boss', () => !!S.boss[0]],
  ['floor4', 'Front office', 'Battre quatre boss', () => Object.keys(S.boss).length >= 4],
  ['floor8', 'Corner office', 'Atteindre le sommet de la tour', () => !!S.boss[7]],
  ['algo', 'Robot rentable', 'Trois étoiles dans l’arène des algos', () => Object.entries(S.arcade).some(([k, v]) => k.startsWith('algo') && v === 3)],
];
export function checkBadges() {
  const got = BADGES.filter(b => !S.badges.includes(b[0]) && b[3]());
  got.forEach(b => S.badges.push(b[0]));
  if (got.length) save();
  return got;
}
export function record(key, v) { const best = S.records[key]; if (best === undefined || v > best) { S.records[key] = v; save(); return true; } return false; }
