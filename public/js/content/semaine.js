// Semaine de jeu : du lundi au dimanche, en clés AAAA-MM-JJ. Les heures sont fixées à midi :
// un changement d'heure ne décale jamais un jour.
const cle = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const plusJours = (k, n) => { const d = new Date(k + 'T12:00'); d.setDate(d.getDate() + n); return cle(d); };
export const lundi = k => plusJours(k, -((new Date(k + 'T12:00').getDay() + 6) % 7));
export const joursSemaine = k => Array.from({ length: 7 }, (_, i) => plusJours(lundi(k), i));

// un objectif par groupe, tiré chaque lundi : le rythme, le métier, l'entraînement
export const GROUPES = [
  [['seance', 3, 'Terminer 3 séances'], ['jour', 4, 'Valider 4 journées']],
  [['entretien', 1, 'Passer 1 entretien'], ['bloc', 2, 'Réécrire 2 blocs Python de mémoire']],
  [['game', 3, 'Jouer 3 mini-jeux'], ['correct', 40, 'Réussir 40 questions'], ['lesson', 2, 'Terminer 2 unités du parcours']],
];
const hache = s => { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
export const tirerObjectifs = k => GROUPES.map((g, i) => g[hache(lundi(k) + ':' + i) % g.length][0]);

export function avancement(days, k, ids) {
  const semaine = joursSemaine(k);
  return ids.map(id => {
    const [, n, label] = GROUPES.flat().find(o => o[0] === id);
    const v = semaine.reduce((s, d) => s + (days[d]?.q?.[id] || 0), 0);
    return { id, label, n, v: Math.min(v, n), done: v >= n };
  });
}

// Récompenses cosmétiques, débloquées dans l'ordre : aucun tirage, rien à acheter.
export const COFFRES = [
  { type: 'accent', v: 'emeraude', nom: 'Accent émeraude' },
  { type: 'title', v: 'Chasseur de gamma', nom: 'Titre « Chasseur de gamma »' },
  { type: 'accent', v: 'saphir', nom: 'Accent saphir' },
  { type: 'title', v: 'Maître des courbes', nom: 'Titre « Maître des courbes »' },
  { type: 'accent', v: 'rubis', nom: 'Accent rubis' },
  { type: 'title', v: 'Desk head', nom: 'Titre « Desk head »' },
  { type: 'accent', v: 'amethyste', nom: 'Accent améthyste' },
  { type: 'title', v: 'Légende du pit', nom: 'Titre « Légende du pit »' },
];

// Point faible de la semaine : le plus bas taux de réussite parmi les domaines (5 réponses au moins)
// et les familles d'entretien passées cette semaine. Sans données : le domaine à la cote la plus basse.
export function pointFaible(days, itv, rating, k, cibles = {}) {
  const semaine = joursSemaine(k), tot = {};
  for (const d of semaine) for (const [dom, [ok, n]] of Object.entries(days[d]?.dom || {})) { const t = (tot[dom] ||= [0, 0]); t[0] += ok; t[1] += n; }
  const cands = Object.entries(tot).filter(([, [, n]]) => n >= 5).map(([id, [ok, n]]) => ({ type: 'dom', id, taux: ok / n }));
  const dernier = itv.filter(x => semaine.includes(x.d)).at(-1);
  for (const id of ['calcul', 'proba', 'marche', 'pitch']) {
    const c = cibles[id], taux = c && semaine.includes(c.d) ? c.s : dernier?.[id];
    if (taux !== undefined) cands.push({ type: 'itv', id, taux });
  }
  if (!cands.length) return { type: 'dom', id: Object.keys(rating).sort((a, b) => rating[a] - rating[b])[0], taux: null };
  return cands.sort((a, b) => a.taux - b.taux)[0];
}
