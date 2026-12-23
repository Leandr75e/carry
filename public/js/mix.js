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
