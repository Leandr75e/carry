// Macro et micro orientées salle des marchés : exercices originaux, scénarios fictifs.
// Aucun chiffre d'actualité. Chaque nombre est recalculé en Python par tests/check.py.

const ri = (a, b, step = 1) => a + step * Math.floor(Math.random() * (Math.floor((b - a) / step) + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
const f = (x, n = 2) => Number(x.toFixed(n)).toLocaleString('fr-FR', { maximumFractionDigits: n });
const r = (x, n) => +x.toFixed(n);

export const MACRO_UNITS = [
{id:"m_od",nom:"Offre, demande, élasticités",d:2,cards:[
 ["L'équilibre","La demande baisse avec le prix, l'offre monte. Le prix d'équilibre égalise les deux quantités."],
 ["Déplacement ou mouvement","Le prix bouge : on glisse **le long** de la courbe. Un revenu, un coût ou un goût change : la courbe **se déplace**."],
 ["L'élasticité-prix","`e = (ΔQ/Q) / (ΔP/P)`. Au-delà de 1 en valeur absolue, la demande est **élastique** : monter le prix réduit la recette."]]},
{id:"m_conc",nom:"Concurrence et pouvoir de marché",d:3,cards:[
 ["Concurrence parfaite","Beaucoup de vendeurs, produit identique, libre entrée : chacun subit le prix, qui rejoint le **coût marginal**."],
 ["Monopole","Il produit jusqu'à `recette marginale = coût marginal`. Avec `P = A − B·Q`, la recette marginale est `A − 2B·Q`."],
 ["Mesurer le pouvoir","Indice de Lerner `(P − Cm)/P`. Concentration : `HHI` = somme des carrés des parts de marché en %."]]},
{id:"m_jeux",nom:"Jeux et équilibre de Nash",d:3,cards:[
 ["Équilibre de Nash","Une situation où **personne ne gagne à changer seul** de stratégie."],
 ["Dilemme du prisonnier","Chacun a une stratégie dominante (trahir), et le résultat est pire pour les deux que la coopération."],
 ["Stratégie mixte","Quand on ne veut pas être prévisible, on tire au sort avec des probabilités qui rendent **l'autre indifférent**."]]},
{id:"m_pib",nom:"PIB, inflation, taux réel",d:2,cards:[
 ["Nominal et réel","Le PIB nominal est aux prix courants, le PIB réel à prix constants. `déflateur = nominal / réel × 100`."],
 ["Inflation","La variation en % d'un indice de prix. Une inflation qui ralentit (**désinflation**) n'est pas une baisse des prix (**déflation**)."],
 ["Taux réel","`1 + r = (1 + i)/(1 + π)`, soit à peu près `r ≈ i − π`. C'est lui qui pèse sur les décisions d'investir."]]},
{id:"m_mon",nom:"Politique monétaire et règle de Taylor",d:3,cards:[
 ["L'outil","La banque centrale fixe un taux très court. Le relever renchérit le crédit et freine la demande, avec du délai."],
 ["La règle de Taylor","`i = r* + π + 0,5·(π − π*) + 0,5·écart de production`. Un repère, pas un pilotage automatique."],
 ["Le principe","Face à l'inflation, le taux doit monter **de plus d'un pour un**, sinon le taux réel baisse."]]},
{id:"m_courbe",nom:"La courbe des taux",d:4,cards:[
 ["Ce qu'elle montre","Le rendement selon l'échéance. Normale : croissante. **Inversée** : le court dépasse le long."],
 ["Anticipations et prime","Un taux long ≈ moyenne des taux courts attendus **+ une prime de terme**."],
 ["Le taux forward","`(1 + r₂)² = (1 + r₁)·(1 + f)` : le taux d'un an dans un an que la courbe permet de bloquer."]]},
{id:"m_change",nom:"Change : parités et pouvoir d'achat",d:4,cards:[
 ["La cotation","Ici `S` = unités de devise X pour **1 euro**. Si S monte, l'euro s'apprécie."],
 ["Parité couverte","`F = S·(1 + r_X)/(1 + r_€)`. C'est un **arbitrage** : la devise au taux le plus haut cote en report."],
 ["Non couverte et PPA","La parité non couverte dit que S est **attendu** vers F : souvent démentie à court terme. La PPA compare des prix de paniers, à long terme."]]},
{id:"m_islm",nom:"IS-LM et multiplicateur",d:3,cards:[
 ["Le multiplicateur","Économie fermée sans impôts proportionnels : `1/(1 − c)`, où c est la propension à consommer."],
 ["IS et LM","IS : équilibre des biens, décroissante en r. LM : équilibre de la monnaie, croissante en Y."],
 ["La relance","Elle pousse IS à droite. Le taux monte, l'investissement recule : **effet d'éviction**, nul si la banque centrale tient le taux."]]},
{id:"m_news",nom:"Un chiffre sort : que font les marchés ?",d:4,cards:[
 ["La surprise","Le marché a déjà intégré le **consensus**. Il réagit à `publié − attendu`, pas au niveau."],
 ["La chaîne","Inflation plus forte qu'attendu → taux attendus en hausse → obligations en baisse, devise plutôt en hausse."],
 ["Les actions","Deux effets opposés : taux d'actualisation et profits. Dis toujours **lequel domine** dans ton scénario."]]},
];

export const MACRO_MCQ = {
m_od:[
 [2,"Le revenu des ménages augmente. Pour un bien normal…",["la demande se déplace à droite","la demande se déplace à gauche","on glisse le long de la demande","l'offre se déplace à droite"],"Le revenu n'est pas le prix du bien : toute la courbe bouge."],
 [3,"La demande est élastique. Le vendeur monte son prix : sa recette…",["diminue","augmente","reste identique","double"],"La quantité chute plus que proportionnellement."],
 [3,"Un coût de production monte pour tous les vendeurs. À l'équilibre…",["prix en hausse, quantité en baisse","prix en hausse, quantité en hausse","prix en baisse, quantité en baisse","prix en baisse, quantité en hausse"],"L'offre recule le long d'une demande inchangée."],
 [3,"Deux biens substituts ont une élasticité-prix croisée…",["positive","négative","exactement nulle","toujours égale à −1"],"Si l'un devient cher, on achète davantage de l'autre."],
 [3,"Une taxe pèse surtout sur le côté du marché…",["le moins élastique","le plus élastique","qui la verse à l'État","qui a le plus d'acteurs"],"Celui qui peut le moins s'ajuster supporte la charge."],
],
m_conc:[
 [2,"En concurrence parfaite à long terme, avec libre entrée, le profit économique…",["tend vers zéro","croît sans limite","égale la recette","reste très élevé"],"Tout profit attire de nouveaux vendeurs."],
 [3,"Par rapport à la concurrence, un monopole à prix unique…",["produit moins et vend plus cher","produit plus et vend moins cher","produit autant mais vend plus cher","produit moins et vend moins cher"],"Il restreint la quantité pour soutenir le prix."],
 [3,"Deux vendeurs d'un produit identique fixent leurs prix, à coûts égaux. Équilibre de Bertrand…",["le prix égale le coût marginal","le prix égale celui du monopole","le prix dépasse celui du monopole","aucun des deux ne vend rien"],"Chacun a intérêt à passer un cran sous l'autre."],
 [4,"Un HHI de 10 000 correspond à…",["un monopole","dix vendeurs égaux","cent vendeurs égaux","un duopole égal"],"100² = 10 000."],
 [4,"Vendre le même billet à deux prix selon le client suppose surtout…",["d'empêcher la revente entre clients","d'avoir un coût marginal nul","d'être en concurrence parfaite","d'avoir une demande verticale"],"Sinon le client au petit prix revend à l'autre."],
],
m_jeux:[
 [2,"Une stratégie est dominante si elle est la meilleure…",["quoi que fasse l'autre","quand l'autre coopère","en moyenne seulement","au premier tour seul"],"Aucune anticipation n'est nécessaire."],
 [3,"Un équilibre de Nash est une situation où…",["nul ne gagne à dévier seul","la somme des gains est maximale","chacun a le même gain","personne ne peut plus perdre"],"Il peut être très mauvais collectivement."],
 [3,"Dans un jeu à pile ou face opposés (matching pennies), il existe…",["un équilibre en stratégies mixtes seulement","deux équilibres en stratégies pures","une stratégie dominante pour chaque joueur","aucun équilibre, même en tirant au sort"],"Toute stratégie pure est exploitable."],
 [4,"La coopération devient tenable dans un dilemme répété quand…",["l'avenir compte assez et l'horizon est ouvert","le jeu a une dernière manche connue de tous","la trahison rapporte énormément tout de suite","les joueurs ne peuvent jamais se reconnaître"],"La menace de représailles doit valoir plus que le gain immédiat."],
 [4,"Aux enchères au second prix, avec valeur privée, mieux vaut miser…",["sa vraie valeur","moins que sa valeur","plus que sa valeur","la mise moyenne attendue"],"La mise décide qui gagne, pas le prix payé."],
],
m_pib:[
 [2,"Le PIB nominal monte de 5 % et les prix de 5 %. Le PIB réel…",["est à peu près stable","monte d'environ 10 %","monte d'environ 5 %","baisse d'environ 5 %"],"Toute la hausse vient des prix."],
 [2,"L'inflation passe de 6 % à 3 %. Les prix…",["montent moins vite","baissent de 3 %","restent inchangés","reviennent en arrière"],"C'est une désinflation."],
 [3,"Taux nominal 2 %, inflation 5 %. Le taux réel est…",["négatif","nul","égal à 7 %","égal à 2,5 %"],"L'argent prêté perd du pouvoir d'achat."],
 [3,"Lequel de ces montants n'entre pas dans le PIB ?",["la revente d'une voiture d'occasion","un repas servi au restaurant","la construction d'un logement neuf","le salaire d'un professeur public"],"Aucune production nouvelle : la voiture avait déjà été comptée."],
 [3,"Une obligation indexée protège d'abord contre…",["une inflation plus forte que prévu","une baisse des taux réels","un défaut de l'émetteur","une inflation plus faible que prévu"],"Son flux suit l'indice des prix."],
],
m_mon:[
 [3,"Relever le taux directeur vise en premier à…",["freiner la demande et l'inflation","accélérer le crédit et l'emploi","faire monter le cours des actions","réduire la valeur de la devise"],"Le crédit devient plus cher."],
 [3,"Dans la règle de Taylor, un écart de production négatif pousse le taux…",["vers le bas","vers le haut","vers l'inflation","vers zéro exactement"],"L'économie tourne sous son potentiel."],
 [4,"L'inflation monte d'un point. Pour freiner, le taux nominal doit monter de…",["plus d'un point","moins d'un point","un demi-point","zéro point"],"Sinon le taux réel recule."],
 [4,"Un assouplissement quantitatif consiste surtout à…",["acheter des titres de long terme","vendre des titres de long terme","relever les réserves obligatoires","augmenter les impôts indirects"],"On pèse sur les taux longs quand le taux court est au plancher."],
 [3,"Un ton « hawkish » d'un banquier central annonce plutôt…",["des taux plus hauts","des taux plus bas","des impôts plus bas","un statu quo sur tout"],"Faucon : priorité à l'inflation."],
],
m_courbe:[
 [3,"Une courbe inversée signale que le marché attend plutôt…",["des taux courts en baisse","des taux courts en hausse","une inflation qui s'emballe","un défaut de l'État émetteur"],"Le long moyenne des taux courts futurs plus bas."],
 [4,"La prime de terme rémunère surtout…",["le risque de taux sur une longue durée","le risque de change sur la devise","le coût de transaction à l'achat","l'impôt prélevé sur le coupon"],"Plus l'échéance est loin, plus le prix bouge."],
 [4,"« Pentification » de la courbe : l'écart long moins court…",["augmente","diminue","reste fixe","s'annule"],"La courbe se redresse."],
 [4,"La banque centrale relève le court, le long bouge peu. La courbe…",["s'aplatit","se pentifie","se déplace en parallèle","ne change pas de forme"],"L'écart entre long et court se réduit."],
 [4,"Courbe croissante : le forward 1 an dans 1 an est…",["au-dessus du taux à 2 ans","en dessous du taux à 1 an","égal au taux à 1 an","égal au taux à 2 ans"],"Il faut compenser un premier taux plus bas que la moyenne."],
],
m_change:[
 [3,"`S` = devise X pour 1 euro. S passe de 1,20 à 1,30 : l'euro…",["s'apprécie","se déprécie","reste stable","disparaît"],"Un euro achète davantage de X."],
 [4,"Parité couverte : si le taux en X dépasse le taux en euro, le forward est…",["au-dessus du spot","en dessous du spot","égal au spot","indépendant du spot"],"Il annule le gain d'intérêt apparent."],
 [5,"Le carry trade parie que la parité non couverte…",["ne se vérifiera pas","se vérifiera exactement","s'applique au jour le jour","interdit tout gain moyen"],"On encaisse l'écart de taux tant que la devise ne chute pas."],
 [4,"La parité des pouvoirs d'achat est surtout un repère…",["de long terme","à la seconde","valable chaque jour","propre aux actions"],"Les écarts peuvent durer des années."],
 [4,"Une inflation durablement plus forte en X qu'en zone euro tend, selon la PPA, à…",["déprécier la devise X","apprécier la devise X","figer le taux de change","supprimer l'écart de taux"],"La monnaie qui perd du pouvoir d'achat se déprécie."],
],
m_islm:[
 [3,"La propension à consommer augmente. Le multiplicateur…",["augmente","diminue","ne change pas","devient négatif"],"Moins de fuite en épargne à chaque tour."],
 [3,"Dans IS-LM, une hausse des dépenses publiques…",["déplace IS vers la droite","déplace IS vers la gauche","déplace LM vers la droite","déplace LM vers la gauche"],"La demande de biens augmente à taux donné."],
 [3,"Une expansion monétaire, dans ce cadre…",["baisse r et augmente Y","augmente r et baisse Y","augmente r et augmente Y","baisse r et baisse Y"],"LM glisse vers la droite."],
 [4,"L'effet d'éviction passe par…",["un investissement freiné par le taux","une consommation freinée par la monnaie","des exportations freinées par l'impôt","une épargne freinée par les prix"],"La relance fait monter r."],
 [4,"En économie ouverte, le multiplicateur est plus faible parce que…",["une partie de la demande part en importations","les exportations disparaissent pendant la relance","le taux d'intérêt devient toujours négatif","les ménages cessent entièrement d'épargner"],"Chaque tour de dépense fuit un peu à l'étranger."],
],
m_news:[
 [3,"Inflation publiée à 4 %, attendue à 4 %. La réaction la plus probable…",["est faible : c'était intégré","est un krach des obligations","est une envolée de la devise","est une chute des actions"],"Seule la surprise est une information."],
 [4,"Chiffre d'emploi bien plus fort qu'attendu. Les taux courts…",["montent plutôt","baissent plutôt","ne bougent jamais","tombent à zéro"],"Le marché anticipe une banque centrale plus ferme."],
 [4,"Un rendement obligataire monte. Le prix de l'obligation…",["baisse","monte","reste au pair","double"],"Les flux fixes valent moins une fois actualisés."],
 [5,"Une bonne nouvelle d'activité fait baisser les actions. Lecture cohérente…",["la peur de taux plus hauts domine","les profits attendus se sont effondrés","la devise du pays s'est effondrée","le marché ignore totalement le chiffre"],"L'effet d'actualisation l'emporte sur l'effet profits."],
 [5,"Le chiffre est fort mais sous le consensus. Pour le marché, c'est…",["une déception","une bonne surprise","une information nulle","une hausse de taux"],"On compare à l'attendu, pas à l'habitude."],
],
};

export const MACRO_OPEN = [
['fin','m_od',3,"Le prix d'une matière première bondit alors que la production est intacte. Comment l'expliquer avec l'offre et la demande ?",
 "La demande s'est déplacée vers la droite : reprise d'activité, stockage de précaution ou anticipation de pénurie. À court terme l'offre est peu élastique, donc l'ajustement passe surtout par le prix.",
 ["Déplacement de la demande","Une cause plausible","Offre peu élastique à court terme","Le prix absorbe le choc"]],
['fin','m_conc',3,"Pourquoi un marché à deux acteurs peut-il être très concurrentiel, ou pas du tout ?",
 "Tout dépend de ce qu'ils choisissent et de la répétition. En prix avec un produit identique, la concurrence peut ramener au coût marginal. Avec des capacités limitées, des produits différenciés ou une relation répétée qui facilite l'entente tacite, les marges restent élevées.",
 ["Concurrence en prix","Capacités ou différenciation","Entente tacite par répétition","Le nombre seul ne suffit pas"]],
['fin','m_jeux',4,"Une banque peut alléger ses contrôles pour gagner des clients. Modélise la situation avec ses concurrentes.",
 "C'est un dilemme du prisonnier : alléger est tentant quelle que soit la décision des autres, mais si toutes le font, les marges et la sécurité se dégradent. Une règle commune et contrôlée change les gains et rend la prudence stable.",
 ["Gain à dévier seul","Résultat collectif dégradé","Lien avec le dilemme du prisonnier","Rôle d'une règle qui change les gains"]],
['fin','m_pib',3,"Un placement rapporte 4 % alors que l'inflation est de 6 %. Que dis-tu à son détenteur ?",
 "Son capital augmente en euros mais son pouvoir d'achat recule d'environ 2 %. Il faut raisonner en taux réel, et comparer au rendement réel des autres placements de même risque avant d'impôts et frais.",
 ["Taux réel négatif","Perte de pouvoir d'achat","Comparer à risque égal","Impôts et frais aggravent"]],
['fin','m_mon',4,"La banque centrale relève son taux. Par quels canaux l'économie est-elle touchée ?",
 "Le crédit devient plus cher, ce qui freine investissement et logement. Les prix d'actifs reculent et les ménages dépensent moins. La devise tend à s'apprécier, ce qui pèse sur les exportations. Les anticipations d'inflation se calment si la banque est crédible. Tout cela prend des trimestres.",
 ["Crédit et investissement","Prix des actifs","Taux de change","Anticipations et délais"]],
['fin','m_courbe',5,"La courbe est inversée. Un client conclut : « récession certaine ». Que réponds-tu ?",
 "L'inversion dit que le marché attend des taux courts plus bas, souvent parce qu'il redoute un ralentissement. La prime de terme peut aussi comprimer le long sans signal économique. C'est un indice, pas une certitude, et la date reste inconnue.",
 ["Anticipation de baisse des taux","Rôle de la prime de terme","Indice et non certitude","Calendrier inconnu"]],
['fin','m_change',5,"Une devise offre 9 % contre 2 % en euro. Où est le piège ?",
 "Couvert contre le change, l'écart disparaît dans le forward. Non couvert, on encaisse l'écart mais une chute de la devise peut l'effacer en quelques jours. Le taux élevé rémunère souvent inflation, risque politique et risque de chute brutale.",
 ["La couverture annule l'écart","Risque de change non couvert","Inflation ou risque pays","Pertes brutales et asymétriques"]],
['fin','m_islm',4,"Quand une relance budgétaire a-t-elle le plus d'effet sur l'activité ?",
 "Quand l'économie a des capacités inemployées, que la banque centrale ne relève pas son taux, que les ménages dépensent le revenu reçu et que la demande fuit peu en importations. Près du plein emploi, elle alimente surtout les prix et les taux.",
 ["Capacités inemployées","Pas de réaction monétaire","Peu de fuites : épargne et importations","Sinon inflation ou éviction"]],
['fin','m_news',5,"L'inflation sort nettement au-dessus du consensus. Décris la réaction probable à un client, avec tes hypothèses.",
 "Hypothèse : la banque centrale est crédible et va réagir. Les taux courts montent, les obligations baissent, la devise a tendance à s'apprécier et les actions reculent par l'actualisation. Si le marché jugeait la banque trop passive, la devise pourrait au contraire baisser.",
 ["Surprise par rapport au consensus","Taux courts et obligations","Devise et actions","Hypothèse sur la banque centrale"]],
];

/* ---------- Calculs à chiffres neufs ---------- */
const num = (u, d, k, p, q, a, unit, e, tol) => ({ type: 'num', dom: 'fin', u, d, k, p, q, a, unit, e, tol: tol ?? Math.max(.006, Math.abs(a) * .004), id: 'gen' });

export const MACRO_GEN = [
  () => { const P0 = pick([10, 20, 40, 50]), pp = pick([5, 10, 20]), P1 = r(P0 * (1 + pp / 100), 2), Q0 = pick([100, 200, 500, 1000]), qq = pick([2, 4, 5, 8, 10, 15, 30]), Q1 = r(Q0 * (1 - qq / 100), 0), a = -qq / pp;
    return num('m_od', 2, 'm_elast', { P0, P1, Q0, Q1 }, `Le prix passe de **${f(P0)}** à **${f(P1)}** et la quantité vendue de **${Q0}** à **${Q1}**. Élasticité-prix (avec le signe) ?`, a, '', `(ΔQ/Q) / (ΔP/P) = ${f(-qq)} % / ${pp} % = ${f(a)}`, .011); },
  () => { const prix = ri(4, 30), b = ri(1, 5), d = ri(1, 5), c = ri(0, 40, 5), A = c + (b + d) * prix;
    return num('m_od', 2, 'm_equil', { A, b, c, d }, `Demande : Q = **${A} − ${b}·P**. Offre : Q = **${c} + ${d}·P**. Prix d'équilibre ?`, prix, '', `${A} − ${b}P = ${c} + ${d}P, donc P = ${A - c}/${b + d} = ${prix}`); },
  () => { const A = ri(60, 200, 10), c = ri(10, 40, 5), B = pick([.5, 1, 2]), a = (A + c) / 2;
    return num('m_conc', 3, 'm_monop', { A, B, c }, `Monopole : demande **P = ${A} − ${f(B)}·Q**, coût marginal constant **${c}**. Prix choisi ?`, a, '', `A − 2B·Q = c donne Q = ${f((A - c) / (2 * B))}, puis P = ${f(a)}`); },
  () => { const P = pick([20, 40, 50, 80, 100]), Cm = r(P * pick([.2, .4, .5, .6, .75, .9]), 0), a = (P - Cm) / P;
    return num('m_conc', 2, 'm_lerner', { P, Cm }, `Prix de vente **${P}**, coût marginal **${Cm}**. Indice de Lerner ?`, a, '', `(P − Cm)/P = (${P} − ${Cm})/${P} = ${f(a)}`); },
  () => { const s = pick([[40, 30, 20, 10], [50, 20, 20, 10], [25, 25, 25, 25], [60, 20, 10, 10], [35, 35, 20, 10], [70, 10, 10, 10]]), a = s.reduce((t, x) => t + x * x, 0);
    return num('m_conc', 3, 'm_hhi', { s }, `Quatre vendeurs détiennent **${s.join(' %, ')} %** du marché. Indice HHI ?`, a, '', `${s.map(x => `${x}²`).join(' + ')} = ${a}`, .5); },
  () => { const g = ri(2, 9), h = ri(2, 9), a = h / (g + h);
    return num('m_jeux', 4, 'm_mixte', { g, h }, `Chacun joue Pile ou Face. L'adversaire te paie **${g}** sur Face-Face, **${h}** sur Pile-Pile, rien sinon. Avec quelle probabilité doit-il jouer **Face** pour te rendre indifférent (3 décimales) ?`, a, '', `q·${g} = (1 − q)·${h}, donc q = ${h}/${g + h} = ${f(a, 3)}`, .002); },
  () => { const P = ri(0, 4), R = P + ri(2, 6), T = R + ri(1, 6), a = (T - R) / (T - P);
    return num('m_jeux', 5, 'm_repete', { T, R, P }, `Dilemme répété sans fin connue : trahir seul rapporte **${T}**, coopérer **${R}**, trahison mutuelle **${P}**. Après une trahison, plus jamais de coopération. Facteur d'actualisation minimal pour coopérer (3 décimales) ?`, a, '', `(T − R)/(T − P) = (${T} − ${R})/(${T} − ${P}) = ${f(a, 3)}`, .002); },
  () => { const i = ri(2, 12), pi = ri(1, 9), a = ((1 + i / 100) / (1 + pi / 100) - 1) * 100;
    return num('m_pib', 2, 'm_reel', { i, pi }, `Taux nominal **${i} %**, inflation **${pi} %**. Taux réel **exact**, en % (2 décimales) ?`, a, '%', `(1 + ${i} %)/(1 + ${pi} %) − 1 = ${f(a)} %`, .006); },
  () => { const reel = ri(1000, 3000, 100), d = ri(102, 130), nominal = r(reel * d / 100, 0);
    return num('m_pib', 2, 'm_defl', { nominal, reel }, `PIB nominal **${f(nominal)}**, PIB réel **${f(reel)}** (milliards, pays fictif). Déflateur du PIB ?`, d, '', `${f(nominal)} / ${f(reel)} × 100 = ${d}`, .06); },
  () => { const gn = ri(3, 10), pi = ri(1, 8), a = ((1 + gn / 100) / (1 + pi / 100) - 1) * 100;
    return num('m_pib', 3, 'm_croiss', { gn, pi }, `Le PIB nominal croît de **${gn} %** et le déflateur de **${pi} %**. Croissance réelle, en % (2 décimales) ?`, a, '%', `${f(1 + gn / 100)} / ${f(1 + pi / 100)} − 1 = ${f(a)} %`, .006); },
  () => { const re = pick([.5, 1, 1.5, 2]), pi = ri(0, 14) / 2, y = ri(-6, 6) / 2, cible = 2, a = re + pi + .5 * (pi - cible) + .5 * y;
    return num('m_mon', 3, 'm_taylor', { re, pi, cible, y }, `Règle de Taylor : r* = **${f(re)} %**, inflation **${f(pi)} %**, cible **2 %**, écart de production **${f(y)} %**, poids 0,5 et 0,5. Taux conseillé, en % ?`, a, '%', `${f(re)} + ${f(pi)} + 0,5×${f(pi - cible)} + 0,5×${f(y)} = ${f(a)} %`, .006); },
  () => { const phi = pick([.5, 1]), d = pick([.5, 1, 1.5, 2]), a = (1 + phi) * d;
    return num('m_mon', 4, 'm_taylorvar', { phi, d }, `Dans i = r* + π + **${f(phi)}**·(π − π*) + 0,5·écart, l'inflation monte de **${f(d)} point**. De combien de points le taux monte-t-il ?`, a, '', `(1 + ${f(phi)}) × ${f(d)} = ${f(a)}`, .006); },
  () => { const r1 = ri(2, 12) / 2, r2 = r1 + pick([-1, -.5, .5, 1, 1.5]), a = ((1 + r2 / 100) ** 2 / (1 + r1 / 100) - 1) * 100;
    return num('m_courbe', 4, 'm_fwd', { r1, r2 }, `Taux à 1 an **${f(r1)} %**, à 2 ans **${f(r2)} %** (actuariels). Taux **1 an dans 1 an**, en % (2 décimales) ?`, a, '%', `(1 + ${f(r2)} %)² / (1 + ${f(r1)} %) − 1 = ${f(a)} %`, .011); },
  () => { const e = [ri(2, 10) / 2]; e.push(e[0] + pick([-.5, .25, .5])); e.push(e[1] + pick([-.5, .25, .5])); const prime = ri(1, 12) / 10, moy = e.reduce((t, x) => t + x, 0) / 3, R3 = r(moy + prime, 2), a = R3 - moy;
    return num('m_courbe', 4, 'm_prime', { e, R3 }, `Taux courts 1 an attendus : **${e.map(x => f(x)).join(' %, ')} %**. Taux à 3 ans observé : **${f(R3)} %**. Prime de terme approchée, en points (2 décimales) ?`, a, '', `${f(R3)} − moyenne (${f(moy, 3)}) = ${f(a)}`, .011); },
  () => { const S = ri(105, 180, 5) / 100, rx = ri(3, 11), re = pick([1, 2, 3].filter(x => x !== rx)), a = S * (1 + rx / 100) / (1 + re / 100);
    return num('m_change', 4, 'm_pti', { S, rx, re }, `1 € = **${f(S)}** X. Taux à 1 an : **${re} %** en euro, **${rx} %** en X. Forward à 1 an (4 décimales) ?`, a, '', `${f(S)} × ${f(1 + rx / 100)} / ${f(1 + re / 100)} = ${f(a, 4)}`, .0006); },
  () => { const S = ri(105, 180, 5) / 100, rx = ri(4, 12), re = ri(1, 3), a = S * (1 + (rx - re) / 100);
    return num('m_change', 4, 'm_pnc', { S, rx, re }, `1 € = **${f(S)}** X, taux **${re} %** en euro et **${rx} %** en X. Selon la parité non couverte **approchée** (variation ≈ écart de taux), cours attendu dans 1 an (3 décimales) ?`, a, '', `${f(S)} × (1 + ${rx - re} %) = ${f(a, 3)}`, .002); },
  () => { const pe = ri(20, 80, 5), S = ri(11, 18) / 10, px = r(pe * S, 1);
    return num('m_change', 3, 'm_ppa', { pe, px }, `Un même panier coûte **${pe} €** en zone euro et **${f(px, 1)}** X à l'étranger. Taux de change de parité de pouvoir d'achat (X pour 1 €) ?`, px / pe, '', `${f(px, 1)} / ${pe} = ${f(px / pe, 3)}`, .006); },
  () => { const c = pick([.5, .6, .75, .8, .9]), dG = ri(10, 60, 5), a = dG / (1 - c);
    return num('m_islm', 3, 'm_mult', { c, dG }, `Propension à consommer **${f(c)}**, économie fermée, taux d'intérêt inchangé. Dépense publique **+${dG}**. Hausse du revenu ?`, a, '', `${dG} / (1 − ${f(c)}) = ${f(a)}`); },
  () => { const c = pick([.6, .75, .8]), t = pick([.2, .25, .4]), m = pick([.1, .2, .3]), a = 1 / (1 - c * (1 - t) + m);
    return num('m_islm', 4, 'm_multo', { c, t, m }, `c = **${f(c)}**, taux d'imposition **${f(t)}**, propension à importer **${f(m)}**. Multiplicateur (2 décimales) ?`, a, '', `1 / (1 − ${f(c)}×(1 − ${f(t)}) + ${f(m)}) = ${f(a)}`, .006); },
  () => { const taux = ri(2, 10), b = ri(10, 40, 5), d = ri(10, 40, 5), C = ri(200, 800, 50), A = C + (b + d) * taux, a = C + d * taux;
    return num('m_islm', 4, 'm_islm', { A, b, C, d }, `IS : Y = **${A} − ${b}·r**. LM : Y = **${C} + ${d}·r** (r en %). Revenu d'équilibre Y ?`, a, '', `${A} − ${b}r = ${C} + ${d}r, donc r = ${taux} et Y = ${a}`, .5); },
  () => { const attendu = ri(20, 40) / 10, ecart = pick([-4, -3, -2, 2, 3, 4]) / 10, publie = r(attendu + ecart, 1), beta = ri(3, 8), a = ecart * 10 * beta;
    return num('m_news', 3, 'm_surp', { attendu, publie, beta }, `Inflation attendue **${f(attendu)} %**, publiée **${f(publie)} %**. Dans ce scénario, le taux à 2 ans bouge de **${beta} bps** par 0,1 point de surprise. Variation en bps (avec le signe) ?`, a, 'bps', `${f(ecart)} point de surprise × ${beta} bps pour 0,1 = ${f(a)} bps`, .06); },
  () => { const D = ri(18, 90) / 10, bps = pick([-30, -20, -15, -10, 10, 15, 20, 30]), a = -D * bps / 100;
    return num('m_news', 4, 'm_dur', { D, bps }, `Après la publication, le rendement bouge de **${bps > 0 ? '+' : ''}${bps} bps**. Obligation de duration modifiée **${f(D)}**. Variation de prix approchée, en % (avec le signe) ?`, a, '%', `−${f(D)} × ${f(bps / 100)} % = ${f(a, 3)} %`, .006); },
];

/* ---------- Un chiffre sort : la réaction des marchés ---------- */
const PUBLICATIONS = [
  { titre: 'inflation sur un an', unite: ' %', base: () => ri(18, 55) / 10, pas: .2, dec: 1 },
  { titre: 'créations de postes (milliers)', unite: '', base: () => ri(90, 260, 10), pas: 40, dec: 0 },
  { titre: 'croissance du trimestre', unite: ' %', base: () => ri(2, 9) / 10, pas: .3, dec: 1 },
];
const REACTIONS = {
  haut: 'taux courts ↑, actions ↓, devise ↑',
  bas: 'taux courts ↓, actions ↑, devise ↓',
  nul: 'presque rien : c’était attendu',
  mixte: 'taux courts ↑, actions ↑, devise ↓',
};
export const MACRO_SCEN = {
  m_news: () => {
    const pub = pick(PUBLICATIONS), v = pick(['haut', 'bas', 'nul']), k = pick([1, 2]);
    const attendu = r(pub.base(), pub.dec), publie = r(attendu + (v === 'haut' ? k : v === 'bas' ? -k : 0) * pub.pas, pub.dec);
    // le chiffre précédent part parfois dans l'autre sens : c'est la surprise qui compte, pas la tendance
    const precedent = r(attendu + pick([-3, -2, 2, 3]) * pub.pas, pub.dec);
    const ligne = (nom, x) => `${nom.padEnd(11)}${(x.toFixed(pub.dec) + pub.unite).padStart(8)}`;
    const code = [`Pays fictif : ${pub.titre}`, ligne('précédent', precedent), ligne('consensus', attendu), ligne('publié', publie)].join('\n');
    const o = [REACTIONS[v], ...Object.entries(REACTIONS).filter(([x]) => x !== v).map(([, t]) => t)];
    const e = v === 'nul' ? 'Publié = consensus : le marché l’avait déjà intégré, quel que soit le chiffre précédent.'
      : v === 'haut' ? 'Surprise à la hausse : on attend une banque centrale plus ferme. Les taux courts montent, la devise suit, et l’actualisation pèse sur les actions.'
      : 'Surprise à la baisse : on attend une banque centrale plus souple. Les taux courts baissent, la devise recule et les actions respirent.';
    return { type: 'mcq', kind: 'news', sortie: true, dom: 'fin', d: 4, u: 'm_news', k: 's_news', p: { attendu, publie, precedent }, v, code, o, e, id: 'gen',
      q: 'La banque centrale réagit aux surprises et l’effet taux domine. Réaction ?' };
  },
};
