// Certification AMF : banque de questions, tirage des examens, notation et suivi. Sans affichage.
import { AMF_THEMES, AMF_PARAS } from './content/amf.js';
import { AMF_Q1 } from './content/amf_q1.js';
import { AMF_Q2 } from './content/amf_q2.js';
import { AMF_Q3 } from './content/amf_q3.js';
import { AMF_Q4 } from './content/amf_q4.js';

export const PARAS = AMF_PARAS.map(([id, n, cat, nom, fiche]) => ({ id, n, cat, nom, fiche, t: +id.split('.')[0] }));
export const THEMES = AMF_THEMES;
export const paraById = Object.fromEntries(PARAS.map(p => [p.id, p]));

export const QUESTIONS = Object.entries({ ...AMF_Q1, ...AMF_Q2, ...AMF_Q3, ...AMF_Q4 }).flatMap(([para, texte]) =>
  texte.trim().split('\n').map((l, i) => {
    const [q, bonne, l1, l2, e] = l.split('§');
    return { id: `amf:${para}:${i}`, para, t: paraById[para].t, cat: paraById[para].cat, q, o: [bonne, l1, l2], e };
  }));
export const qById = Object.fromEntries(QUESTIONS.map(q => [q.id, q]));
const parPara = Object.fromEntries(PARAS.map(p => [p.id, QUESTIONS.filter(q => q.para === p.id)]));

export const EXAMENS = {
  complet: { nom: 'Examen blanc', A: 33, C: 87, min: 120 },
  court: { nom: 'Examen court', A: 11, C: 29, min: 40 },
};
export const seuil = total => Math.ceil(total * 0.8 - 1e-9);

const melange = (a, rnd) => a.map(x => [rnd(), x]).sort((p, q) => p[0] - q[0]).map(x => x[1]);

// vu : { id: { n: essais, k: réussites d'affilée, ok: dernière réponse juste, t: horodatage } }
export function noter(vu, id, ok, now = Date.now()) {
  const v = vu[id] || { n: 0, k: 0 };
  vu[id] = { n: v.n + 1, k: ok ? v.k + 1 : 0, ok, t: now };
}

// Examen aux proportions officielles : chaque paragraphe fournit son nombre de questions,
// les moins récemment vues d'abord. L'examen court tire au hasard parmi les mêmes places.
export function tirerExamen(kind, vu = {}, rnd = Math.random) {
  const ex = EXAMENS[kind], pris = new Set(), out = [];
  for (const cat of ['A', 'C']) {
    const places = PARAS.filter(p => p.cat === cat).flatMap(p => Array(p.n).fill(p.id));
    const choisies = kind === 'complet' ? places : melange(places, rnd).slice(0, ex[cat]);
    for (const para of choisies) {
      const libres = parPara[para].filter(q => !pris.has(q.id));
      // vues il y a longtemps (ou jamais) en tête, avec assez de hasard pour changer d'un tirage à l'autre
      const age = q => vu[q.id] ? Math.min(30, (Date.now() - vu[q.id].t) / 864e5) : 45;
      const q = libres.map(q => [age(q) + rnd() * 25, q]).sort((a, b) => b[0] - a[0])[0][1];
      pris.add(q.id); out.push(q);
    }
  }
  return melange(out, rnd);
}

// reponses : index choisi dans q.o (0 = bonne), ou null
export function corriger(questions, reponses) {
  const cat = { A: { ok: 0, total: 0 }, C: { ok: 0, total: 0 } }, themes = {};
  questions.forEach((q, i) => {
    const bon = reponses[i] === 0, th = themes[q.t] ||= { ok: 0, total: 0 };
    cat[q.cat].total++; th.total++;
    if (bon) { cat[q.cat].ok++; th.ok++; }
  });
  for (const c of Object.values(cat)) c.seuil = seuil(c.total);
  return { ...cat, themes, recu: cat.A.ok >= cat.A.seuil && cat.C.ok >= cat.C.seuil };
}

// Séance d'entraînement : erreurs, puis nouvelles (paragraphes les plus notés en tête), puis à consolider.
export function tirerSeance(filtre, vu = {}, n = 15, rnd = Math.random) {
  const rang = q => { const v = vu[q.id]; return !v ? 1 : !v.ok ? 0 : v.k < 2 ? 2 : 3; };
  const tri = q => {
    const r = rang(q), poids = paraById[q.para].n * (q.cat === 'A' ? 1.5 : 1);
    return r * 100 + (r === 3 ? vu[q.id].t / 1e11 : 0) - rnd() * Math.min(20, poids * 3) - rnd();
  };
  const tous = QUESTIONS.filter(filtre).map(q => [tri(q), q]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  // au plus trois questions par paragraphe tant que d'autres paragraphes attendent
  const out = [], reste = [], compte = {};
  for (const q of tous) {
    if (out.length >= n) break;
    if ((compte[q.para] = (compte[q.para] || 0) + 1) <= 3) out.push(q); else reste.push(q);
  }
  return melange(out.concat(reste.slice(0, n - out.length)), rnd);
}

export const erreurs = (vu = {}) => QUESTIONS.filter(q => vu[q.id] && !vu[q.id].ok);

// part des questions dont la dernière réponse est juste
export const maitrise = (filtre, vu = {}) => {
  const l = QUESTIONS.filter(filtre);
  return l.length ? l.filter(q => vu[q.id]?.ok).length / l.length : 0;
};

// Score probable par catégorie : une question jamais vue compte comme une réponse au hasard (1 sur 3).
export function estimation(vu = {}) {
  const out = { A: 0, C: 0 };
  for (const p of PARAS) {
    const l = parPara[p.id];
    out[p.cat] += p.n * l.reduce((s, q) => s + (vu[q.id] ? +vu[q.id].ok : 1 / 3), 0) / l.length;
  }
  return { A: Math.round(out.A), C: Math.round(out.C) };
}
