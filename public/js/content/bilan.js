// E5 : bilan d'entretien. res = { calcul: [{ok, nom}], proba: [{ok}], marche: note 0..1, pitch: {note, manques: []} }
export const FAMILLES = { calcul: 'Calcul mental', proba: 'Probas et brainteasers', marche: 'Market making', pitch: 'Pitch de marché' };
const part = l => l.length ? l.filter(x => x.ok).length / l.length : 0;

export function bilan(res) {
  const scores = { calcul: part(res.calcul), proba: part(res.proba), marche: res.marche, pitch: res.pitch.note };
  const rates = res.calcul.filter(x => !x.ok).map(x => x.nom.toLowerCase());
  const conseil = {
    calcul: rates.length ? `Refais à voix haute : ${rates.slice(0, 3).join(', ')}.` : 'Vise la même justesse en allant plus vite.',
    proba: 'Écris l’espace des possibles ou le cas n = 2 avant de calculer.',
    marche: 'Après chaque trade, déplace ton milieu dans son sens, d’au moins une demi-fourchette.',
    pitch: res.pitch.manques.length ? `À ajouter la prochaine fois : ${res.pitch.manques.slice(0, 2).map(m => `« ${m} »`).join(' et ')}.` : 'Redis-le à voix haute en une minute, sans notes.',
  };
  // les deux familles les plus faibles ; à égalité, l'ordre de l'entretien
  const faibles = Object.keys(scores).sort((a, b) => scores[a] - scores[b]).slice(0, 2).map(id => ({ id, nom: FAMILLES[id], conseil: conseil[id] }));
  return { scores, faibles };
}
