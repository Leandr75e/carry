// Jamais plus de deux QCM d'affilée : on intercale bugs, remises en ordre et calculs.

// Flux sans fin (combats de boss) : qcm et autres sont des files, gen fabrique un calcul neuf.
export function mixer(qcm, autres, gen, rnd = Math.random) {
  let run = 0, turn = 0;
  return () => {
    turn++;
    let it = run >= 2 || turn % 4 === 0 || !qcm.length ? (rnd() < .5 && autres.shift()) || gen() || autres.shift() : null;
    it = it || qcm.shift() || autres.shift() || gen();
    run = it?.type === 'mcq' ? run + 1 : 0;
    return it;
  };
}

// Partiel blanc : 14 calculs de chapitres variés et 6 QCM, dans l'ordre du cours, jamais deux QCM de suite.
export function buildExam(gens, mcqs, units, rnd = Math.random) {
  const shuffle = a => a.map(x => [rnd(), x]).sort((p, q) => p[0] - q[0]).map(x => x[1]);
  const rank = it => units.indexOf(it.u);
  // à tour de rôle dans chaque chapitre, pour couvrir le plus large possible
  const spread = (list, n) => {
    const byUnit = shuffle(units).map(u => shuffle(list.filter(it => it.u === u))), out = [];
    while (out.length < n && byUnit.some(l => l.length)) for (const l of byUnit) if (l.length && out.length < n) out.push(l.shift());
    return out.sort((a, b) => rank(a) - rank(b));
  };
  const nums = spread(gens.map(g => g()), 14), qcm = spread(mcqs, 6), out = [];
  nums.forEach((it, i) => { out.push(it); if (i % 2 === 1 && qcm.length) out.push(qcm.shift()); });
  return out.concat(qcm);
}

// Liste finie : on réordonne pour ne jamais enchaîner plus de deux QCM (gen dépanne s'il ne reste que des QCM).
export function alternate(list, gen) {
  const rest = [...list], out = [];
  let run = 0;
  while (rest.length) {
    const m = rest.filter(i => i.type === 'mcq').length;
    // s'il reste beaucoup de QCM, on en place tant qu'il y a des séparateurs devant eux
    let k = run < 2 && m > 2 * (rest.length - m) ? rest.findIndex(i => i.type === 'mcq') : 0;
    if (run >= 2 && (k = rest.findIndex(i => i.type !== 'mcq')) < 0) {
      const g = gen?.();
      if (g) { out.push(g); run = 0; continue; }
      k = 0;
    }
    const [it] = rest.splice(k, 1);
    out.push(it); run = it.type === 'mcq' ? run + 1 : 0;
  }
  return out;
}
