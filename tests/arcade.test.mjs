import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as m from '../public/js/arcade/models.js';
import { CAT, FLOORS, PAIRS, DAILY_GAMES, unlocked } from '../public/js/arcade/catalog.js';
import { GENERATORS } from '../public/js/content/gen.js';
import { TRACKS } from '../public/js/content/lessons.js';
import * as store from '../public/js/store.js';

test('la tour propose chaque niveau une fois, dans un ordre jouable', () => {
  const all = FLOORS.flatMap((f, i) => f.missions.map(x => ({ ...x, i })));
  assert.equal(all.length, CAT.length * 3);
  assert.equal(new Set(all.map(x => x.game + x.level)).size, all.length);
  for (const x of all) if (x.level > 1) assert.ok(all.some(y => y.game === x.game && y.level === x.level - 1 && y.i < x.i), `${x.game}${x.level}`);
  for (const g of DAILY_GAMES) assert.ok(CAT.some(c => c.id === g));
  assert.ok(unlocked({}, 'exec', 1) && !unlocked({}, 'exec', 2) && unlocked({ 'exec:1': 1 }, 'exec', 2));
});

test('paires : assez de cartes et aucune ambiguïté', () => {
  [6, 8, 10].forEach((n, i) => {
    assert.ok(PAIRS[i].length >= n);
    const all = PAIRS[i].flat();
    assert.equal(new Set(all).size, all.length);
  });
});

test('structureur : chaque demande a une solution, distincte des autres', () => {
  for (const list of Object.values(m.CLIENTS)) for (const c of list) {
    const target = c.target || c.sol;
    assert.ok(m.sameProfile(c.sol, target), c.brief);
    assert.ok(c.sol.length <= 4 && !c.sol.some(l => (c.ban || []).includes(l.t)));
    assert.ok(!m.sameProfile([], target));
  }
  assert.equal(m.structureStars(3, 3), 3);
  assert.equal(m.structureStars(2, 9), 1);
});

test('arbitrage : la réponse attendue rapporte vraiment, sinon rien ne rapporte', () => {
  for (const level of [1, 2, 3]) for (let seed = 0; seed < 150; seed++) for (const r of m.arbRounds(level, seed)) {
    if (r.kind === 'fx') {
      const [a, b, c] = r.cur, cw = r.rate(a, b) * r.rate(b, c) * r.rate(c, a), ccw = r.rate(a, c) * r.rate(c, b) * r.rate(b, a);
      if (r.best) assert.ok((r.best === 'cw' ? cw : ccw) > 1.001);
      else assert.ok(cw <= 1.001 && ccw <= 1.001);
    } else {
      let found = 0;
      for (const call of [-1, 0, 1]) for (const put of [-1, 0, 1]) for (const stock of [-1, 0, 1]) {
        if (!call && !put && !stock) continue;
        const pos = { call, put, stock };
        const cash = Object.entries(pos).reduce((s, [k, q]) => s - (q > 0 ? r[k].ask : q < 0 ? r[k].bid : 0) * q, 0);
        const pay = [0, r.K - 7, r.K, r.K + 9, 400].map(S => cash + call * Math.max(S - r.K, 0) + put * Math.max(r.K - S, 0) + stock * S);
        if (Math.min(...pay) > .2) { found++; assert.deepEqual(pos, r.answer); }
      }
      assert.equal(found, r.answer ? 1 : 0);
    }
  }
});

test('couverture : suivre le delta réduit le risque et vaut trois étoiles', () => {
  for (const level of [1, 2, 3]) {
    let hedged = 0, naked = 0;
    for (let seed = 0; seed < 200; seed++) {
      const path = m.hedgePath(level, seed);
      const r = m.hedgeResult(path, Array.from({ length: m.STEPS }, (_, i) => Math.round(m.deltaAt(path[i], i, level) * 100) / 100), level);
      assert.equal(r.stars, 3);
      hedged += r.pnl ** 2; naked += r.naked ** 2;
      assert.equal(m.hedgeResult(path, Array(m.STEPS).fill(0), level).stars, 0);
    }
    assert.ok(hedged < naked / 4, `niveau ${level}`);
  }
});

test('exécution : trois étoiles atteignables, aucune en achetant tout d’un coup', () => {
  for (const level of [1, 2, 3]) {
    let three = 0;
    for (let seed = 0; seed < 300; seed++) {
      const all = m.execMarket(level, seed); all.step({ mkt: m.EXEC[level].qty });
      assert.equal(m.execStars(all.bps(), level), 0);
      const x = m.execMarket(level, seed), c = m.EXEC[level];
      while (!x.done()) x.step(level === 1 ? { limit: 2500 } : x.tick % 2 ? { mkt: 2500 } : { limit: 2500 });
      assert.equal(x.left, 0);
      assert.equal(x.fills.reduce((s, f) => s + f.q, 0), c.qty);
      if (m.execStars(x.bps(), level) === 3) three++;
    }
    assert.ok(three > 75, `niveau ${level} : ${three}`);
  }
});

test('gérant : l’optimum vaut trois étoiles, un actif seul non', () => {
  for (const level of [1, 2, 3]) {
    const best = m.bestPortfolio(level), n = m.PORTFOLIO[level].n;
    assert.equal(m.portfolioStars(m.portfolioScore(level, best.w, best)), 3);
    for (let i = 0; i < n; i++) assert.ok(m.portfolioStars(m.portfolioScore(level, Array.from({ length: n }, (_, j) => +(i === j)), best)) < 3);
  }
});

test('Kelly et arrêt optimal', () => {
  assert.ok(Math.abs(m.kellyF(.6, 1) - .2) < 1e-9);
  assert.equal(m.kellyF(.45, 1), 0);
  for (const bets of Object.values(m.KELLY)) for (const { p, b } of bets) {
    assert.ok(m.kellyScore(p, b, m.kellyF(p, b)) > .999);
    assert.ok(m.kellyScore(p, b, Math.round(m.kellyF(p, b) * 100) / 100) > .97);
    assert.equal(m.kellyScore(p, b, 1), 0);
  }
  assert.deepEqual(m.stopValues(6, 2), [0, 3.5, 4.25]);
  assert.ok(m.goodStop(5, 1, true, m.stopValues(6, 2)) && m.goodStop(3, 1, false, m.stopValues(6, 2)));
});

test('problèmes chiffrés : réponses finies et unités existantes', () => {
  const units = new Set([...TRACKS.flatMap(t => t.units.map(u => `${t.dom || t.id}:${u.id}`)), 'logic:brain']); // les brainteasers n'ont pas de parcours
  for (const g of GENERATORS) for (let i = 0; i < 300; i++) {
    const it = g();
    assert.ok(Number.isFinite(it.a) && it.tol > 0, it.q);
    assert.ok(units.has(`${it.dom}:${it.u}`), `${it.dom}:${it.u}`);
    assert.ok(!/NaN|undefined|Infinity/.test(it.q + it.e), it.q);
  }
});

test('jeux à niveaux : XP par nouvelle étoile, bonus du défi une fois par jour', () => {
  store.reset();
  assert.equal(store.arcadeResult('exec:1', 0).xp, 0);
  assert.equal(store.arcadeResult('exec:1', 2).xp, 2 * store.STAR_XP);
  assert.equal(store.arcadeResult('exec:1', 3).xp, store.STAR_XP);
  assert.deepEqual([1, 2, 3, 4].map(() => store.arcadeResult('exec:1', 1).xp), [10, 10, 10, 0]);
  assert.equal(store.state().arcade['exec:1'], 3);
  assert.equal(store.arcadeResult('kelly:1', 1, true).bonus, store.DAILY_XP);
  assert.equal(store.arcadeResult('kelly:1', 2, true).bonus, 0);
  assert.equal(store.bossWin(0).xp, 80);
  assert.equal(store.bossWin(0).xp, 0);
});

test('une ancienne sauvegarde reçoit les nouvelles rubriques', () => {
  const old = { v: 1, rating: { fin: 1300, py: 1100, quant: 1100, logic: 1100 }, xp: 900, units: { taux: 2 } };
  store.importData(Buffer.from(JSON.stringify(old)).toString('base64'));
  const s = store.state();
  assert.deepEqual([s.xp, s.units.taux, s.arcade, s.boss, s.challenge, s.algo], [900, 2, {}, {}, {}, {}]);
});
