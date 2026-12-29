// Les jeux à niveaux et la tour de la carrière (données seules, testées dans tests/)
export const CAT = [
  { id: 'paires', nom: 'Paires', sub: 'Retrouve chaque formule et son nom', levels: ['6 paires', '8 paires', '10 paires'] },
  { id: 'arret', nom: 'Stop ou encore', sub: 'Garder le dé ou relancer ? L’arrêt optimal', levels: ['Deux lancers', 'Trois lancers', 'Dé à 20 faces'] },
  { id: 'arbitrage', nom: 'Chasse à l’arbitrage', sub: 'Monte le trade sans risque, calculatrice conseillée', levels: ['Triangle de devises', 'Parité call-put', 'Avec fourchettes'] },
  { id: 'structure', nom: 'Structureur', sub: 'Assemble les options que le client demande', levels: ['Premiers clients', 'Spreads et collars', 'Montages à plusieurs jambes'] },
  { id: 'hedge', nom: 'Couverture en delta', sub: 'Tu as vendu 1 000 calls : protège-toi semaine après semaine', levels: ['Delta affiché', 'Delta à estimer', 'Marché nerveux et frais'] },
  { id: 'kelly', nom: 'Mise de Kelly', sub: 'Combien miser quand les cotes sont en ta faveur ?', levels: ['Pièces truquées', 'Cotes variées', 'Pièges et longs paris'] },
  { id: 'exec', nom: 'Exécution', sub: 'Achète un gros bloc sans faire décaler le prix', levels: ['Carnet profond', 'Marché qui monte', 'Carnet mince'] },
  { id: 'ptf', nom: 'Gérant', sub: 'Trouve le meilleur portefeuille en huit essais', levels: ['Trois actifs', 'Quatre actifs', 'Volatilité plafonnée'] },
  { id: 'algo', nom: 'Arène des algos', sub: 'Écris un robot en Python et lâche-le sur le marché', levels: ['Tendances', 'Retour à la moyenne', 'Bruit et frais'] },
];
export const byGame = Object.fromEntries(CAT.map(g => [g.id, g]));

const m = s => s.split(' ').map(x => ({ game: x.slice(0, -1), level: +x.slice(-1) }));
export const FLOORS = [
  { nom: 'Stagiaire', boss: 'Madame Vasseur', role: 'ta maître de stage', d: 2, hp: 80, missions: m('paires1 arret1 arbitrage1'),
    intro: '« Avant de toucher à un écran, montre-moi que les bases tiennent. »', win: '« Pas mal. Demain, tu viens au desk. »', lose: '« On reprend. Personne ne réussit au premier essai. »' },
  { nom: 'Summer analyst', boss: 'Karim', role: 'trader options', d: 2, hp: 90, missions: m('structure1 hedge1 kelly1'),
    intro: '« Un client appelle dans dix minutes. Tu es prêt ? »', win: '« OK, je te laisse répondre au prochain. »', lose: '« Le client a raccroché. Revois ton affaire et reviens. »' },
  { nom: 'Analyste', boss: 'Ingrid', role: 'responsable quant', d: 3, hp: 100, missions: m('exec1 ptf1 algo1'),
    intro: '« Je ne crois que ce qui est testé. Teste-toi. »', win: '« Résultat significatif. Je note. »', lose: '« Hypothèse rejetée. Recommence avec plus de données. »' },
  { nom: 'Associate', boss: 'Monsieur Delcourt', role: 'directeur du risque', d: 3, hp: 110, missions: m('paires2 arret2 arbitrage2 structure2'),
    intro: '« Combien pouvons-nous perdre ? Réfléchis avant de répondre. »', win: '« Limite de risque relevée. »', lose: '« Position coupée. On en reparle. »' },
  { nom: 'Vice President', boss: 'Sofia', role: 'cheffe de desk', d: 4, hp: 120, missions: m('hedge2 kelly2 exec2 ptf2'),
    intro: '« Le marché décroche et tu es seul au desk. »', win: '« Tu as tenu. Le desk est à toi. »', lose: '« Appel de marge. Respire et retente. »' },
  { nom: 'Director', boss: 'Hugo', role: 'ancien du floor', d: 4, hp: 130, missions: m('algo2 paires3 arret3 arbitrage3'),
    intro: '« De mon temps on calculait tout de tête. Voyons. »', win: '« Bon. Tu calcules encore. »', lose: '« La machine à café est par là. Reviens réveillé. »' },
  { nom: 'Managing Director', boss: 'Madame Okafor', role: 'comité de direction', d: 5, hp: 140, missions: m('structure3 hedge3 kelly3'),
    intro: '« Le comité a cinq questions. Peut-être plus. »', win: '« Approuvé à l’unanimité. »', lose: '« Dossier renvoyé. Représente-le. »' },
  { nom: 'Partner', boss: 'Le fondateur', role: 'qui ne reçoit presque personne', d: 6, hp: 160, missions: m('exec3 ptf3 algo3'),
    intro: '« Assieds-toi. Surprends-moi. »', win: '« Ton nom sera sur la porte. »', lose: '« Pas encore. La porte reste ouverte. »' },
];
export const DAILY_GAMES = ['arbitrage', 'hedge', 'kelly', 'exec', 'arret', 'paires'];

export const unlocked = (arcade, game, level) => level === 1 || (arcade[`${game}:${level - 1}`] || 0) > 0;
export const floorDone = (arcade, i) => FLOORS[i].missions.every(x => arcade[`${x.game}:${x.level}`] > 0);
export const floorOpen = (boss, i) => i === 0 || !!boss[i - 1];
export const currentFloor = boss => { let i = 0; while (i < FLOORS.length - 1 && boss[i]) i++; return i; };

// Paires : [nom, formule]
export const PAIRS = [
  [['Actualisation', 'FV/(1+r)ⁿ'], ['Capitalisation', 'PV(1+r)ⁿ'], ['Perpétuité', 'C/r'], ['Règle des 72', '72/r'], ['Payoff call', 'max(S−K,0)'], ['Payoff put', 'max(K−S,0)'], ['Sharpe', '(R−rf)/σ'], ['Espérance', 'Σ x·p'], ['Spread', 'ask − bid'], ['1 bp', '0,01 %']],
  [['Gordon', 'D/(r−g)'], ['MEDAF', 'rf+β·prime'], ['Parité call-put', 'C−P = S−Ke⁻ʳᵀ'], ['Duration', 'ΔP/P ≈ −DΔy'], ['Fisher', '(1+r)(1+π)'], ['Bêta', 'Cov/Var'], ['Vol annuelle', 'σⱼ·√252'], ['Delta', '∂V/∂S'], ['Forward', 'S(1+r)ᵀ'], ['EV', 'capi + dette nette'], ['Variance', 'E[X²]−E[X]²'], ['Bayes', 'P(B|A)P(A)/P(B)']],
  [['Gamma', '∂²V/∂S²'], ['Véga', '∂V/∂σ'], ['Thêta', '∂V/∂t'], ['Kelly', 'p − q/b'], ['Itô', '½f″σ²dt'], ['MCO', '(XᵀX)⁻¹Xᵀy'], ['VWAP', 'ΣPV/ΣV'], ['Forward de change', 'S(1+r_d)/(1+r_f)'], ['d₂', 'd₁ − σ√T'], ['Convexité', '+½CΔy²'], ['Var. portefeuille', 'wᵀΣw'], ['Levier', 'L × perf'], ['WACC', 'E·kₑ + D·k_d(1−t)']],
];
