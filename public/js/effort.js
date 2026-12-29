/* « De tête » ou « Calculatrice ou papier » : chaque calcul l'annonce avant qu'on s'y mette,
   et la séance rapide ne garde que ce qui se fait de tête.
   De tête = quelques opérations simples. Ni exponentielle, ni puissance, ni racine qui tombe mal,
   ni division à plusieurs décimales. Dans le doute : calculatrice. */
const tous = (val, noms) => Object.fromEntries(noms.split(' ').map(k => [k, val]));

// par famille de calcul ; une fonction quand cela dépend des chiffres tirés
const REGLES = {
  ...tous(true, 'fwd_payoff var_elim margin_price fwd_rate dv01 comp_adv swap_rate_b bull straddle butterfly tree_delta vol_ann delta_gamma dg_neutral vega'),
  ...tous(false, 'fwd_value margin_call margin_bal n_from_stats f_carry arb_carry f_simple f_yield f_income f_storage f_fx h_star beta_hedge to_cont bootstrap accrued fra dur_conv macaulay dur_hedge swap_value lb_call lb_put parity_put parity_arb box cum_pd risky_zc p_rn tree1 tree2_am bs_d bs_price theta'),
  n_contracts: p => p.Qc !== 42000,
  hazard: p => p.R === 50 || p.R === 20,
  // économétrie
  ...tous(true, 'e_prevision e_bp e_rho e_vif e_iv e_rw e_moyenne'),
  ...tous(false, 'e_r2 e_r2aj e_tstat e_ic e_f e_fres e_trob e_dw'),
  e_pente: p => p.vx <= 12,
  e_sevif: p => p.R2 === .75 || p.R2 === .84,
  e_biais: p => [4, 10, 20, 25].includes(p.vx),
  e_adf: p => [.02, .04, .05].includes(p.se),
  e_prevision_ar: p => p.h === 2,
  // macro et micro
  ...tous(true, 'm_elast m_equil m_monop m_lerner m_hhi m_defl m_taylor m_taylorvar m_prime m_pnc m_ppa m_mult m_islm m_surp m_dur'),
  ...tous(false, 'm_reel m_croiss m_fwd m_pti m_multo'),
  m_mixte: p => [2, 4, 5, 8, 10].includes(p.g + p.h),
  m_repete: p => [2, 4, 5, 8, 10].includes(p.T - p.P),
  // logique et probas
  ...tous(true, 'poignees diagonales somme debits vitesse rattrapage remises angle matchs choix zeros chiffre multiples fibo sommedes esperance ecarttype'),
  ...tous(false, 'urne bayes'),
  chemins: p => p.m + p.n <= 8,
  aumoins: p => p.n === 2 && (p.m === 4 || p.m === 10),
  binom: p => p.n <= 5,
  maxdes: p => p.k / p.n === .5,
  // finance
  ...tous(true, 'simple perp convex per ve wacc levier spreadcds beta delta gamma volj'),
  ...tous(false, 'zc sharpe fx parite'),
  effectif: p => p.m === 2,
  mid: p => [20, 25, 40, 50, 100, 200].includes(Math.round((p.bid + p.ask) / 2)),
  var10: p => p.n !== 10,
  tranche: p => p.det - p.att !== 7,
  // calculs en étapes
  ...tous(true, 'm_swap m_spread m_hedgedelta'),
  ...tous(false, 'm_margin m_hedge m_tree m_forward m_bs m_bond'),
};

// brainteasers de la banque qui demandent de poser le calcul
export const PAPIER = new Set(['brain:34', 'brain:37', ...[23, 25, 28, 31, 32, 33, 34, 36, 41, 69, 76, 77].map(n => `pbrain:${n}`)]);

// true, false, ou undefined pour un calcul que rien ne classe (un test l'interdit)
export function deTete(it) {
  if (typeof it.tete === 'boolean') return it.tete;
  if (it.k in REGLES) { const r = REGLES[it.k]; return typeof r === 'function' ? r(it.p) : r; }
  if (/^p?brain:/.test(it.id)) return !PAPIER.has(it.id);
}
export const aCalculer = it => it.type === 'num' || it.type === 'multi';
export const sansCalculette = it => !aCalculer(it) || deTete(it) === true;
