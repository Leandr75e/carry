// Banque étendue : dérivés, économétrie, macro et micro. Même format que plus_fin.js.
export const PLUS_DERIV = {
d_forward: String.raw`
2§Un forward se règle en principe…§à l'échéance, en une fois§chaque jour par marge§à la signature§jamais§Le règlement quotidien est le propre du futures.
3§Payoff à l'échéance d'un forward acheté à K quand le cours vaut S…§S − K§K − S§max(S − K, 0)§max(K − S, 0)§C'est ferme : la perte est possible.
3§Le prix forward d'une action sans dividende augmente quand…§le taux d'intérêt monte§le taux d'intérêt baisse§la volatilité monte§le bêta baisse§F = S·e^(rT) : la volatilité n'intervient pas.
4§Un dividende attendu avant l'échéance rend le forward…§plus bas§plus haut§inchangé§nul§Le détenteur à terme ne touche pas ce dividende.
4§La valeur d'un forward long en cours de vie, sans revenu, est…§S − K·e^(−rT)§K − S·e^(−rT)§S + K§S − K·e^(rT)§On compare le comptant à la valeur actuelle du prix convenu.
5§Deux forwards identiques, l'un traité OTC sans collatéral, diffèrent surtout par…§le risque de contrepartie§la formule du payoff§le sous-jacent§l'unité de cotation§D'où les ajustements de type CVA.
`,
d_marge: String.raw`
2§Le dépôt de garantie initial est…§rendu si la position se dénoue sans perte§une prime définitivement perdue§le prix du sous-jacent§une commission du courtier§C'est une garantie, pas un coût.
3§Après un appel de marge, le compte doit être ramené en général…§à la marge initiale§à la marge de maintenance§à zéro§au nominal du contrat§La maintenance déclenche, l'initiale est le niveau à reconstituer.
3§Le « mark-to-market » quotidien consiste à…§régler chaque jour le gain ou la perte§recalculer la prime une fois par mois§changer d'échéance§fermer la position chaque soir§Le risque de contrepartie reste limité à un jour.
4§La chambre de compensation se protège aussi avec…§un fonds de défaillance mutualisé§la suppression des appels de marge§des actions de ses membres seules§aucun dispositif§Les membres y cotisent.
4§La procyclicité des marges signifie qu'elles…§montent quand la volatilité monte§baissent quand le marché panique§sont fixées une fois pour toutes§ne concernent que les options§Cela peut forcer des ventes au pire moment.
5§Un taux de marge initial plus faible implique un levier…§plus élevé§plus faible§nul§inchangé§Levier ≈ notionnel / capital déposé.
`,
d_portage: String.raw`
3§Le coût de portage d'une matière première inclut…§financement et stockage§dividende et coupon§seulement le courtage§la volatilité§Moins le convenience yield.
4§Le forward d'une devise étrangère s'écrit…§S·e^((r_d − r_f)·T)§S·e^((r_f − r_d)·T)§S·e^((r_d + r_f)·T)§S / (r_d − r_f)§Le taux étranger joue le rôle d'un dividende.
4§Avec un taux de dividende continu q supérieur au taux r, la courbe à terme est…§décroissante§croissante§plate§indéfinie§F = S·e^((r−q)T).
4§Le reverse cash and carry s'utilise quand le forward est…§trop bon marché§trop cher§juste§indisponible§On vend à découvert le comptant et on achète à terme.
5§Pour un bien de consommation stocké, on a seulement…§F ≤ (S + stockage)·e^(rT)§F ≥ (S + stockage)·e^(rT)§F = S exactement§F = 0§Vendre son stock pour arbitrer n'intéresse pas celui qui en a besoin.
`,
d_couv: String.raw`
3§Un producteur de blé qui craint une baisse se couvre en…§vendant des futures§achetant des futures§achetant le blé§empruntant du blé§Le gain sur la vente compense la baisse du prix.
4§Le ratio de couverture à variance minimale vaut…§ρ·σS / σF§ρ·σF / σS§σS · σF§ρ²§C'est la pente de la régression des variations.
4§La part de variance éliminée par la meilleure couverture est…§ρ²§ρ§1 − ρ§σS/σF§Avec ρ = 0,9, on élimine 81 %.
4§Pour porter le bêta d'un portefeuille actions à zéro, on…§vend des futures sur indice§achète des futures sur indice§vend des obligations§achète des calls§Nombre ≈ β·V / valeur d'un contrat.
5§La couverture « tailing » ajuste le nombre de contrats pour tenir compte…§du règlement quotidien des marges§du choix de la bourse de cotation§des dividendes passés§du coût du courtier§Les flux de marge sont capitalisés.
5§Couvrir avec une échéance différente de l'exposition laisse…§un risque de base§un risque nul§un risque de vol§uniquement du véga§La base à la sortie n'est pas connue.
`,
d_zero: String.raw`
3§Le taux zéro à n ans est le taux…§d'un placement sans coupon intermédiaire§moyen des coupons versés chaque année§à un jour répété n fois§de la banque centrale§Il actualise un flux unique à n ans.
4§Le facteur d'actualisation à 2 ans avec un zéro de 3 % annuel vaut environ…§0,943§1,061§0,970§0,906§1 / 1,03².
4§Le taux au pair est le coupon qui…§donne un prix égal au nominal§annule tous les taux zéro§maximise la duration§égale l'inflation§Il se calcule à partir des facteurs d'actualisation.
5§En capitalisation continue, le forward entre T1 et T2 vaut…§(R2·T2 − R1·T1) / (T2 − T1)§(R1·T1 + R2·T2) / (T1 + T2)§R2 − R1§R2·T1 / T2§Les taux continus s'additionnent dans le temps.
5§Un FRA permet de…§figer aujourd'hui un taux pour une période future§échanger des actions contre des obligations§acheter un taux passé§assurer un défaut§« 3x6 » : départ dans 3 mois, fin dans 6.
`,
d_duration: String.raw`
3§La duration de Macaulay est…§la date moyenne des flux pondérée par leur valeur§la maturité juridique écrite dans le contrat§le nombre de coupons§le temps avant le premier flux§Elle s'exprime en années.
4§Pour un portefeuille, la duration est…§la moyenne des durations pondérée par les valeurs§la somme des durations de toutes les lignes détenues§la plus longue des durations§la moyenne simple des maturités§Valable pour des chocs parallèles.
4§Un gérant qui anticipe une baisse des taux va…§allonger la duration§raccourcir la duration§tout mettre en cash§vendre à découvert le 10 ans§Les prix montent davantage sur les titres sensibles.
5§L'immunisation d'un passif consiste à…§égaliser durations et valeurs actuelles§ne détenir que du très court terme§vendre tout l'actif§égaliser les seuls coupons§La convexité de l'actif doit en plus être suffisante.
5§La variation de prix avec convexité s'approxime par…§−D·Δy + ½·C·Δy²§−D·Δy − ½·C·Δy²§D·Δy + C·Δy§−½·D·Δy²§Le terme de convexité est positif dans les deux sens.
`,
d_swap: String.raw`
3§Dans un swap de taux vanille, on échange…§un taux fixe contre un taux variable§le notionnel à chaque échéance§deux actions§une prime contre un défaut§Le notionnel ne s'échange pas.
4§Payer le fixe dans un swap profite quand les taux…§montent§baissent§ne bougent pas pendant toute la durée§restent parfaitement stables§On reçoit un variable plus élevé pour le même fixe payé.
4§La valeur d'un swap à la signature est en général…§nulle§égale au notionnel du contrat§égale au coupon§toujours positive pour le payeur fixe§Le taux fixe est choisi pour l'équilibre.
5§Le taux de swap d'équilibre est le…§taux au pair de la courbe d'actualisation§taux au jour le jour du matin§coupon moyen des obligations d'État§taux le plus bas de la courbe§Il égalise les deux jambes.
4§Une entreprise endettée à taux variable qui veut figer son coût…§paie le fixe et reçoit le variable§paie le variable et reçoit le fixe§achète des actions§vend un CDS§Le variable reçu compense celui de sa dette.
5§Un swap de devises échange en plus…§les nominaux au début et à la fin§seulement la première prime§uniquement les dividendes§rien d'autre que le courtage§C'est la grande différence avec le swap de taux.
5§L'avantage comparatif suppose que le gain d'un swap vient…§d'écarts de spreads différents selon le taux§d'une baisse certaine des taux variables§de l'absence de tout risque de crédit§d'un impôt commun§Argument classique, à nuancer par le risque de refinancement.
`,
d_options: String.raw`
3§À l'échéance, la valeur d'une option est…§sa valeur intrinsèque§sa seule valeur temps§son strike§sa prime initiale§Il ne reste plus de temps.
4§Borne basse d'un call européen sans dividende…§max(S − K·e^(−rT), 0)§max(K·e^(−rT) − S, 0)§S + K§K·e^(−rT)§Sinon un arbitrage est possible.
4§Un call ne peut jamais valoir plus que…§le sous-jacent§le strike§la prime du put§zéro§Sinon on achète le titre et on vend le call.
5§Un call et un put européens de même strike ont le même prix quand le strike égale…§le prix forward§le comptant§zéro§le double du comptant§Parité : C − P = (F − K)·e^(−rT).
5§Un put synthétique se construit avec…§un call, une vente du titre et du cash placé§deux calls achetés au même prix d'exercice§un titre acheté et un call§un swap et un titre§P = C − S + K·e^(−rT).
`,
d_strat: String.raw`
4§Le coût maximal perdu sur un bull spread en calls est…§la prime nette payée§l'écart entre les strikes§illimité§le strike bas§Le gain maximal est l'écart moins la prime.
4§Un bear spread en puts consiste à…§acheter le put haut et vendre le put bas§vendre le put haut et acheter le put bas§acheter deux calls§vendre un straddle§Il profite d'une baisse modérée.
5§Un box spread vaut aujourd'hui…§la valeur actuelle de l'écart des strikes§zéro quel que soit le niveau des taux§la somme des strikes§le prix du sous-jacent§Son payoff est certain : c'est un prêt déguisé.
5§Un ratio spread 1x2 en calls expose à une perte illimitée parce que…§on vend plus de calls qu'on n'en achète§on achète davantage de calls qu'on n'en vend au total§le strike est négatif§il n'a pas d'échéance§Un call vendu reste à découvert.
4§Pour parier sur une baisse de la volatilité sans vue de direction, on peut…§vendre un straddle§acheter un straddle§acheter un call§acheter un strangle§Gain limité aux primes, risque élevé.
`,
d_credit: String.raw`
3§Dans un CDS, l'acheteur de protection paie…§une prime périodique§le nominal au départ§les coupons de la dette§une marge sur actions§Il reçoit la perte en cas d'événement de crédit.
4§En cas de défaut, avec 40 % de recouvrement, le CDS verse par unité de notionnel…§60 %§40 %§100 %§0 %§1 − R.
5§Acheter un CDS sans détenir la dette s'appelle un CDS…§nu§couvert§senior§garanti§L'Union européenne l'interdit sur les États.
5§La base CDS-obligation compare…§le spread du CDS au spread de l'obligation§le prix de l'action au nominal de la dette§deux notes d'agences§le coupon au dividende§Une base négative peut ouvrir un arbitrage, avec risques de financement.
5§L'indice iTraxx Europe regroupe…§125 CDS d'entreprises notées investment grade§40 actions françaises cotées à la Bourse de Paris§des obligations d'État§des taux à un jour§Le Crossover couvre les noms plus risqués.
`,
d_arbre: String.raw`
4§La probabilité risque-neutre d'un arbre binomial vaut…§(e^(rΔt) − d) / (u − d)§(u − d) / e^(rΔt)§(u + d) / 2§toujours 0,5§Elle fait du sous-jacent actualisé une martingale.
4§La probabilité réelle de hausse, pour valoriser par réplication,…§n'intervient pas§est indispensable§fixe le strike§remplace le taux§Le portefeuille répliquant élimine le risque.
5§Le delta à un nœud d'un arbre vaut…§(f_u − f_d) / (S_u − S_d)§(S_u − S_d) / (f_u − f_d)§f_u + f_d§S_u / S_d§C'est la quantité d'actions du portefeuille répliquant.
5§Pour un put américain, à chaque nœud on retient…§le max entre exercice et continuation§le min entre exercice et continuation§seulement la continuation§seulement l'exercice§L'exercice anticipé peut être optimal.
5§La condition d'absence d'arbitrage dans l'arbre est…§d < e^(rΔt) < u§u < d < 1§e^(rΔt) > u§d > e^(rΔt)§Sinon l'actif risqué domine le placement sûr, ou l'inverse.
6§Choisir u = e^(σ√Δt) et d = 1/u est le paramétrage…§de Cox, Ross et Rubinstein§de Black et Litterman§de Modigliani et Miller§de Fama et French§Il converge vers Black-Scholes.
`,
d_bs: String.raw`
4§Black-Scholes suppose une volatilité…§constante§qui suit le smile§nulle§négative§C'est son hypothèse la plus contestée.
5§Sous Black-Scholes, le prix du sous-jacent suit une loi…§log-normale§normale§uniforme§de Poisson§Ses rendements logarithmiques sont normaux.
5§Dans la formule du call, N(d2) s'interprète comme…§la probabilité risque-neutre d'exercice§le delta exact de l'option sans aucun dividende§la volatilité implicite§le taux actualisé§N(d1) est le delta du call sans dividende.
5§Le rendement espéré de l'action, μ, dans le prix Black-Scholes…§n'apparaît pas§multiplie le strike§remplace σ§est ajouté à la prime§La couverture continue l'élimine.
5§Pour un sous-jacent à dividende continu q, on remplace S par…§S·e^(−qT)§S·e^(qT)§S − q§S / q§C'est l'extension de Merton.
6§L'équation de Black-Scholes relie surtout…§thêta, delta et gamma§véga, rho et dividende§delta et notation§gamma et courtage§Θ + rSΔ + ½σ²S²Γ = rV.
6§Pour les options sur futures, on utilise le modèle de…§Black (1976)§Vasicek§Gordon§Markowitz§Le prix à terme remplace le comptant actualisé.
`,
d_greeks: String.raw`
5§Le delta d'un put européen sans dividende vaut…§N(d1) − 1§N(d1)§N(d2)§1 − N(d2)§Par parité avec le call.
5§Call et put de mêmes caractéristiques ont le même…§gamma et véga§delta et rho§prix§thêta et delta§Ils diffèrent par un forward, qui n'a ni gamma ni véga.
5§Pour rendre un portefeuille gamma neutre, il faut utiliser…§une option§le sous-jacent seul§du cash§un forward seul§Le sous-jacent a un gamma nul.
6§P&L d'une position delta couverte sur un jour, au premier ordre…§½·Γ·ΔS² + Θ·Δt§Δ·ΔS + ρ·Δr§Γ·ΔS + Θ²§ν·ΔS§Gain de convexité contre coût du temps.
6§Le « pin risk » apparaît quand le cours finit…§tout près du strike à l'échéance§très loin au-dessus du strike§à zéro§au plus haut historique§On ne sait pas si l'on sera exercé.
`,
};

export const PLUS_ECONO = {
e_mco: String.raw`
2§Les MCO choisissent les coefficients qui minimisent…§la somme des carrés des résidus§la somme des résidus§le plus grand des résidus§le nombre de variables§Les carrés évitent que les erreurs se compensent.
2§Dans y = a + b·x, le coefficient b se lit comme…§la variation de y quand x augmente d'une unité§la valeur de y quand x est égal à zéro§la corrélation entre x et y§la part expliquée§La constante a, elle, est la valeur à x = 0.
3§La pente MCO d'une régression simple vaut…§Cov(x, y) / Var(x)§Var(x) / Cov(x, y)§Cov(x, y) / Var(y)§Var(y) / Var(x)§C'est aussi la formule du bêta.
3§Avec une constante, la somme des résidus MCO est…§nulle§positive§égale à n§égale au R²§La droite passe par le point moyen.
4§Gauss-Markov garantit que les MCO sont…§les meilleurs estimateurs linéaires sans biais§les seuls estimateurs possibles et toujours exacts§toujours normalement distribués§sans aucune variance§Sous exogénéité, homoscédasticité et absence d'autocorrélation.
4§Dans log(y) = a + b·log(x), b est…§une élasticité§une semi-élasticité§une probabilité§un écart-type§+1 % de x : environ +b % de y.
4§Dans log(y) = a + b·x, +1 unité de x change y d'environ…§100·b %§b unités§b %§log(b) %§Approximation valable pour b petit.
`,
e_r2: String.raw`
2§Un R² de 0,40 signifie que le modèle explique…§40 % de la variance de y§40 observations sur 100§40 % des coefficients§une pente de 0,40§Il ne dit rien sur la causalité.
3§Ajouter une variable inutile fait que le R²…§ne baisse jamais§baisse toujours§devient nul§dépasse 1§D'où le R² ajusté, qui pénalise.
3§Un R² élevé prouve-t-il la causalité ?§Non, seulement l'ajustement§Oui, au-delà de 0,9§Oui, toujours§Oui, sans constante§Deux tendances sans lien donnent souvent un R² énorme.
4§Le R² ajusté peut…§être négatif§dépasser nettement la valeur 1§égaler le nombre de variables§ne jamais changer§Quand le modèle explique moins que ce que coûtent ses paramètres.
4§La somme totale des carrés se décompose en…§expliquée plus résiduelle§résiduelle moins expliquée§expliquée fois résiduelle§deux parts égales§R² = SCE / SCT.
`,
e_test: String.raw`
3§La statistique t d'un coefficient vaut…§coefficient / écart-type§écart-type / coefficient§coefficient × n§R² / (1 − R²)§On teste l'hypothèse « coefficient nul ».
3§Au seuil de 5 % en grand échantillon, on rejette si |t| dépasse environ…§1,96§1,00§5,00§0,05§Environ 2 pour un calcul mental.
4§L'intervalle de confiance à 95 % vaut environ…§b ± 2 écarts-types§b ± 0,05§b ± R²§b × 2§S'il contient 0, le coefficient n'est pas significatif à 5 %.
4§Un coefficient significatif mais minuscule montre que…§significatif ne veut pas dire important§le modèle est forcément faux§la p-value est mal calculée§le R² vaut 1§Avec beaucoup de données, tout finit significatif.
5§La multicolinéarité…§gonfle les écarts-types des coefficients§biaise toujours les coefficients vers zéro§annule le R²§supprime la constante§Les variables portent la même information.
`,
e_fisher: String.raw`
4§Le test de Fisher global teste…§que toutes les pentes sont nulles ensemble§qu'un seul coefficient est positif§la normalité des résidus§l'autocorrélation§H0 : le modèle n'explique rien.
4§Des t tous faibles mais un F très fort suggèrent…§de la multicolinéarité§une absence totale d'effet§une erreur d'unité§un échantillon trop grand§Les variables expliquent ensemble sans qu'on puisse les séparer.
5§Pour tester plusieurs restrictions à la fois, on utilise…§un test F§plusieurs tests t isolés§le R² seul§la moyenne des résidus§Les tests un à un ne contrôlent pas le risque global.
`,
e_hetero: String.raw`
5§En présence d'hétéroscédasticité, les coefficients MCO restent…§sans biais mais moins précis§fortement biaisés et donc inutilisables§parfaitement efficaces§toujours nuls§Les écarts-types usuels, eux, sont faux.
5§Le test de Breusch-Pagan détecte…§l'hétéroscédasticité§la racine unitaire§l'endogénéité§la causalité§Il régresse les résidus au carré sur les variables.
5§Le remède le plus courant est d'utiliser…§des écarts-types robustes§un R² ajusté§moins d'observations§une constante en plus§Écarts-types de White.
`,
e_auto: String.raw`
4§L'autocorrélation des erreurs est typique…§des séries temporelles§des sondages d'un seul jour§des variables muettes§des petits coefficients§L'erreur d'hier renseigne celle d'aujourd'hui.
5§Une statistique de Durbin-Watson proche de 2 indique…§pas d'autocorrélation d'ordre 1§une forte autocorrélation positive§une forte autocorrélation négative§une racine unitaire§DW ≈ 2(1 − ρ).
5§Une DW proche de 0 indique…§une autocorrélation positive forte§une autocorrélation négative forte§l'absence d'autocorrélation§une erreur de calcul§Des résidus qui se suivent de près.
6§Les écarts-types de Newey-West corrigent…§l'autocorrélation et l'hétéroscédasticité§le biais dû à une variable omise du modèle§l'endogénéité§la non-stationnarité§Les coefficients ne changent pas.
`,
e_multi: String.raw`
3§Pour coder 4 trimestres avec une constante, on met…§3 variables muettes§4 variables muettes§1 seule variable de 1 à 4§aucune variable§Sinon colinéarité parfaite avec la constante.
4§Le coefficient d'une muette mesure…§l'écart avec le groupe de référence§la moyenne du groupe entier§le nombre d'individus codés 1§la variance du groupe§Toutes choses égales par ailleurs.
5§Un terme d'interaction x·D permet…§une pente différente selon le groupe§une constante identique partout§d'éliminer le groupe de référence§de réduire l'échantillon§D'où l'effet de x qui dépend de D.
4§« Toutes choses égales par ailleurs » signifie…§à valeurs des autres régresseurs fixées§sans aucune autre variable dans le monde§avec des variables toutes nulles§sur le même individu§Seules les variables incluses sont contrôlées.
`,
e_endo: String.raw`
5§Une variable explicative est endogène quand elle est…§corrélée avec le terme d'erreur§corrélée avec la variable expliquée§mesurée en pourcentage§constante§Les MCO sont alors biaisés.
5§Omettre une variable crée un biais si elle…§agit sur y et est corrélée à x§n'agit sur rien§est constante dans le temps et l'espace§est indépendante de x§Les deux conditions sont nécessaires.
6§La méthode des doubles moindres carrés régresse d'abord…§x sur les instruments§y sur les résidus§les instruments sur y§l'erreur sur x§Puis y sur la valeur prédite de x.
6§La causalité inverse signifie que…§y influence aussi x§x n'influence jamais y§le temps va à rebours§le R² est négatif§Exemple : police et criminalité.
`,
e_statio: String.raw`
4§Une série stationnaire a…§une moyenne et une variance stables§une tendance toujours croissante§des valeurs toutes identiques§une variance qui explose§Au sens faible, l'autocovariance ne dépend que du décalage.
5§Une marche aléatoire est…§non stationnaire§stationnaire§déterministe§bornée§Sa variance croît avec le temps.
5§Le test de Dickey-Fuller teste l'hypothèse nulle…§d'une racine unitaire§de stationnarité§d'homoscédasticité§de normalité§Rejeter conduit à conclure à la stationnarité.
5§Une « régression fallacieuse » survient entre…§deux séries non stationnaires sans lien§deux bruits blancs indépendants§deux variables muettes§une série et une constante§R² élevé, résidus très autocorrélés.
6§Deux séries sont cointégrées quand…§une combinaison linéaire est stationnaire§leurs différences sont égales chaque jour§leur corrélation vaut 1§elles ont la même unité§C'est la base du pair trading statistique.
4§Différencier une marche aléatoire donne…§un bruit stationnaire§une tendance§une constante nulle§la série de départ§Les rendements plutôt que les prix.
`,
e_ar: String.raw`
4§Dans un AR(1) y_t = φ·y_(t−1) + ε, la stationnarité exige…§|φ| < 1§φ > 1§φ = 1§φ = 2§À φ = 1 on retrouve la marche aléatoire.
5§L'autocorrélation d'ordre k d'un AR(1) stationnaire vaut…§φ^k§k·φ§φ/k§1 − φ§Décroissance géométrique.
5§La moyenne de y_t = c + φ·y_(t−1) + ε vaut…§c / (1 − φ)§c·(1 − φ)§c + φ§c§On prend l'espérance des deux côtés.
6§Un modèle GARCH sert à modéliser…§la variance qui change dans le temps§la tendance linéaire des prix§les variables muettes§la courbe des taux§Les périodes agitées se suivent.
6§Pour un MA(1), l'autocorrélation d'ordre 2 est…§nulle§égale à 1§égale à θ²§négative à coup sûr§La mémoire d'un MA(q) s'arrête à q.
`,
};

export const PLUS_MACRO = {
m_od: String.raw`
1§Une hausse du prix d'un bien réduit en général…§la quantité demandée§l'offre des producteurs§le revenu nominal§la population§On se déplace le long de la courbe de demande.
2§Deux biens substituts : quand le prix de l'un monte, la demande de l'autre…§augmente§diminue§reste nulle§ne change jamais§Élasticité croisée positive.
2§Deux biens complémentaires ont une élasticité croisée…§négative§positive§nulle§égale à 1§Voiture et carburant.
3§Une demande est inélastique quand l'élasticité, en valeur absolue, est…§inférieure à 1§supérieure à 1§égale à 1§infinie§La recette monte alors avec le prix.
3§Un prix plafond sous l'équilibre provoque…§une pénurie§un excédent§aucun effet sur les quantités§une forte hausse de l'offre§La quantité demandée dépasse la quantité offerte.
4§Le fardeau d'une taxe pèse surtout sur le côté…§le moins élastique§le plus élastique§qui la verse à l'État§qui a le plus de revenus§Il peut moins s'ajuster.
3§Le surplus du consommateur est…§ce qu'il était prêt à payer moins le prix§le prix payé moins le coût de production§son épargne du mois§sa dépense totale§L'aire sous la demande au-dessus du prix.
4§Un bien inférieur a une élasticité-revenu…§négative§positive§nulle§supérieure à 1§On en consomme moins quand on s'enrichit.
`,
m_conc: String.raw`
2§En concurrence parfaite, l'entreprise est…§preneuse de prix§faiseuse de prix§seule sur le marché§protégée par un brevet§Sa demande est horizontale.
3§Une entreprise maximise son profit quand…§recette marginale = coût marginal§recette totale = coût total§le prix = coût fixe§les ventes sont maximales§Vrai pour toute structure de marché.
3§La perte sèche d'un monopole vient…§d'une quantité inférieure à l'optimum§d'un profit qui disparaît du pays§de coûts fixes trop bas§d'un excès de production§Des échanges mutuellement utiles n'ont pas lieu.
4§Dans un oligopole de Cournot, les firmes choisissent…§les quantités§les prix§la publicité seule§le taux d'intérêt§Bertrand : concurrence en prix.
4§Le paradoxe de Bertrand : avec deux firmes identiques en prix,…§le prix tombe au coût marginal§le prix monte au niveau monopole§le marché disparaît§les profits doublent§Chacune a intérêt à sous-coter l'autre.
4§La discrimination par les prix exige notamment…§d'empêcher la revente entre clients§des coûts marginaux nuls§une concurrence parfaite§un prix imposé par l'État§Et un pouvoir de marché.
5§Une externalité négative non corrigée conduit à…§produire trop§produire trop peu§un prix trop élevé§aucune inefficacité§Le coût social dépasse le coût privé.
5§L'aléa moral apparaît quand…§un agent assuré prend plus de risques§un acheteur ignore la qualité du bien avant de l'acheter§deux firmes s'entendent sur les prix pratiqués§les prix sont affichés§L'anti-sélection concerne l'information cachée avant le contrat.
`,
m_jeux: String.raw`
3§Une stratégie dominante est…§la meilleure quoi que fasse l'autre§celle que l'autre préfère§la plus risquée de toutes§une stratégie jouée au hasard§Elle simplifie la prévision.
4§Un jeu à somme nulle est tel que…§le gain de l'un égale la perte de l'autre§personne ne peut jamais rien gagner§les deux gagnent toujours§les gains sont secrets§Le poker entre joueurs, hors commission.
4§La « bataille des sexes » a en stratégies pures…§deux équilibres de Nash§aucun équilibre§un équilibre unique§quatre équilibres§Le problème est la coordination.
5§La répétition indéfinie du dilemme du prisonnier peut…§soutenir la coopération§rendre la trahison obligatoire§supprimer les gains§n'avoir aucun effet§La menace de représailles futures discipline.
5§La « malédiction du vainqueur » touche…§les enchères à valeur commune incertaine§les loteries à prix fixe dont le gain est connu§les marchés sans acheteurs§les monopoles publics§Gagner signifie souvent avoir surestimé.
5§Dans une enchère au second prix, la stratégie dominante est…§miser sa vraie valeur§miser moins que sa valeur§miser le double§ne jamais miser§Le prix payé ne dépend pas de sa propre mise.
`,
m_pib: String.raw`
1§Le PIB mesure…§la valeur ajoutée produite sur le territoire§la richesse accumulée par les ménages§la dette de l'État§les exportations seules§C'est un flux annuel.
2§L'identité du PIB par la dépense s'écrit…§C + I + G + X − M§C + S + T§W + profits − impôts§M × V§Les importations sont retirées.
3§Le PIB réel monte si le nominal croît de 5 % avec 2 % d'inflation, d'environ…§3 %§7 %§5 %§2,5 %§Réel ≈ nominal − déflateur.
3§La désinflation est…§une inflation qui ralentit§une baisse du niveau des prix§une hausse accélérée§une dévaluation§Les prix montent encore, moins vite.
3§Le taux de chômage au sens du BIT rapporte les chômeurs…§à la population active§à la population totale§aux seuls salariés§aux inscrits à l'université§Actifs = en emploi ou au chômage.
4§La courbe de Phillips de court terme relie…§inflation et chômage§taux et change§dette et PIB§épargne et impôts§La relation s'affaiblit quand les anticipations bougent.
4§L'IPCH est…§l'indice des prix harmonisé en zone euro§un indice boursier paneuropéen§le taux de dépôt de la BCE§le PIB par habitant§C'est lui que vise la BCE.
`,
m_mon: String.raw`
2§L'objectif d'inflation de la BCE est…§2 % à moyen terme§0 % chaque mois§5 % par an§l'absence d'objectif§Cible symétrique.
3§Quand la banque centrale relève son taux, le crédit…§se renchérit§devient gratuit§n'est pas concerné§se développe plus vite§La demande ralentit, avec un délai.
3§L'assouplissement quantitatif consiste à…§acheter des titres en créant des réserves§augmenter les impôts sur les banques§vendre tout l'or détenu§fixer le change§Il fait baisser les taux longs.
4§Le resserrement quantitatif (QT)…§réduit le bilan de la banque centrale§accroît les achats d'obligations§supprime les réserves obligatoires§baisse les taux directeurs§Les titres arrivés à échéance ne sont pas remplacés.
4§Le taux de la facilité de dépôt est celui…§rémunérant les réserves placées à la BCE§des prêts immobiliers aux ménages§du livret d'épargne réglementé§des OAT à 10 ans§Il guide aujourd'hui les taux à court terme en zone euro.
4§La « forward guidance » est…§une communication sur les taux futurs§un type de contrat à terme coté§un impôt prévisionnel§un indicateur d'emploi§Elle agit sur les anticipations.
5§La trappe à liquidité désigne une situation où…§baisser les taux ne relance plus§les banques n'ont plus aucun dépôt§l'inflation s'envole§la monnaie disparaît§Les taux sont déjà au plancher.
5§Le FOMC est…§le comité de politique monétaire de la Fed§le comité de supervision de la BCE§une agence de notation américaine§le régulateur des bourses§La SEC est le régulateur des marchés.
`,
m_courbe: String.raw`
3§Une hausse surprise du taux directeur fait en général…§monter les taux courts§baisser les taux courts§monter les actions§baisser la devise§Et souvent s'apprécier la monnaie.
4§Si le marché craint davantage d'inflation future, les taux longs…§montent§baissent§restent fixes§deviennent nuls§Il faut compenser la perte de pouvoir d'achat.
4§Le point mort d'inflation est…§taux nominal moins taux réel indexé§taux court moins taux long§inflation passée sur un an§taux directeur moins 2 %§Il contient aussi une prime de risque.
5§Une fuite vers la qualité fait…§baisser les taux des États jugés sûrs§monter tous les taux d'État ensemble§monter les actions§resserrer les spreads high yield§On achète les titres refuges.
`,
m_change: String.raw`
3§Toutes choses égales, une hausse des taux d'un pays tend à…§apprécier sa monnaie§déprécier sa monnaie§ne rien changer jamais§supprimer son commerce§Les capitaux sont attirés.
3§Une monnaie qui se déprécie rend les exportations…§moins chères à l'étranger§plus chères à l'étranger§interdites§indifférentes§Et les importations plus chères.
4§Le triangle d'incompatibilité exclut de réunir à la fois…§change fixe, capitaux libres, monnaie autonome§inflation, chômage et une croissance positive§dette, impôts et dépenses§épargne, investissement et exportations§Mundell : deux sur trois.
4§La courbe en J décrit une balance commerciale qui après dévaluation…§se dégrade puis s'améliore§s'améliore puis se dégrade§ne bouge pas§double d'un coup§Les volumes s'ajustent avec retard.
5§La condition de Marshall-Lerner porte sur…§la somme des élasticités-prix du commerce§le ratio de la dette publique au PIB§le niveau des réserves de change§le taux de chômage§La somme doit dépasser 1.
`,
m_islm: String.raw`
3§La courbe IS représente l'équilibre sur…§le marché des biens et services§le marché de la monnaie§le marché du travail§le marché des changes§Elle est décroissante en (Y, i).
3§Une relance budgétaire déplace…§IS vers la droite§IS vers la gauche§LM vers la droite§LM vers la gauche§Revenu et taux montent dans le modèle de base.
4§L'effet d'éviction désigne…§l'investissement privé freiné par la hausse des taux§les importations supprimées par les droits de douane§la sortie d'un pays de la zone§la baisse des impôts§Il réduit le multiplicateur.
4§Le multiplicateur keynésien simple vaut…§1 / (1 − c)§c / (1 + c)§1 − c§1 + c²§Avec c = 0,8, il vaut 5.
5§En économie ouverte à change flottant et capitaux mobiles, la politique la plus efficace est…§monétaire§budgétaire§commerciale§aucune§Mundell-Fleming.
`,
m_news: String.raw`
3§Les marchés réagissent surtout à une statistique…§par rapport au consensus attendu§par rapport à la valeur d'il y a dix ans§seulement si elle est positive§uniquement le vendredi§La surprise fait le mouvement.
3§Une inflation bien plus forte qu'attendu fait en général…§monter les taux de marché§baisser les taux de marché§monter les obligations§baisser la devise à coup sûr§On anticipe une banque centrale plus ferme.
3§Un PMI supérieur à 50 indique…§une expansion de l'activité§une récession déclarée§un taux de chômage de 50 %§une inflation nulle§En dessous de 50 : contraction.
4§Le « NFP » désigne…§les créations d'emplois non agricoles aux États-Unis§les prix à la production de la zone euro§un indice boursier japonais§le solde budgétaire français§Publié en général le premier vendredi du mois.
4§Un bon chiffre d'emploi qui fait baisser les actions s'explique souvent par…§la crainte de taux plus élevés§la hausse des bénéfices attendus§une panne de la bourse§la baisse des salaires§« Good news is bad news ».
4§L'inflation « sous-jacente » exclut en zone euro…§énergie et alimentation§les services et les loyers§tous les biens§les impôts sur le revenu§Elle lit mieux la tendance.
`,
};
