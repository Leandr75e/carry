// Banque étendue, finance de marché. Une ligne : difficulté § question § bonne réponse § leurre § leurre § leurre § explication
export const PLUS_FIN = {
marches: String.raw`
1§Que désigne un ordre « au marché » ?§Exécuter tout de suite au meilleur prix§Attendre un prix fixé à l'avance§N'exécuter qu'à la clôture du jour§Annuler l'ordre après une heure§Il garantit l'exécution, pas le prix.
1§Qui est l'émetteur d'une OAT ?§L'État français§La BCE§Une banque privée§Euronext§Les OAT sont les obligations assimilables du Trésor français.
2§La liquidité d'un titre, c'est sa capacité à…§être échangé vite sans décaler le prix§verser un dividende chaque trimestre§rester stable quoi qu'il arrive§être coté sur plusieurs places§Spread serré et carnet profond sont ses deux signes.
2§Sur un marché de gré à gré (OTC), les contrats sont…§négociés directement entre deux parties§standardisés et fixés par la bourse elle-même§réservés aux particuliers§sans aucun risque de contrepartie§L'OTC permet le sur-mesure, au prix d'un risque de contrepartie à gérer.
2§Le règlement-livraison d'une action européenne a lieu en général à…§J+2§J+0§J+7§J+30§L'Union européenne prévoit de passer à J+1 en 2027.
3§Un ordre « iceberg » sert à…§cacher la taille réelle de l'ordre§geler un cours pendant une heure§acheter seulement à la clôture§payer moins de frais de courtage§Seule une petite tranche est visible dans le carnet ; elle se recharge après exécution.
3§Un « dark pool » est une plateforme où…§le carnet n'est pas affiché avant transaction§seuls les titres non cotés s'échangent§les prix sont fixés chaque matin par un régulateur§les transactions ne sont jamais déclarées§Utile pour les blocs ; les transactions sont publiées après coup.
3§Le prix « mid » d'un titre coté 49,90 / 50,10 est…§50,00§49,90§50,10§0,20§Mid = (bid + ask) / 2.
3§En pratique, un prime broker sert surtout…§les hedge funds§les particuliers§les banques centrales§les agences de notation§Financement, prêt de titres, compensation : le service complet des fonds.
4§Un appel de marge intervient quand…§le collatéral ne couvre plus l'exposition§un titre est retiré de la cote officielle§le dividende annoncé par l'émetteur est supprimé§le spread du titre devient nul§Il faut alors apporter du cash ou des titres, sinon la position est coupée.
4§La « profondeur » d'un carnet d'ordres mesure…§les volumes disponibles à plusieurs prix§le nombre d'années de cotation§l'écart entre ouverture et clôture§la taille de l'entreprise cotée§Un carnet profond absorbe un gros ordre avec peu d'impact.
5§Le « short squeeze », c'est…§des vendeurs à découvert forcés de racheter§une interdiction totale de vendre à découvert§une chute brutale due à une faillite§un spread qui tombe à zéro§Leurs rachats font monter le prix, ce qui force d'autres rachats.
2§La « position longue » sur un actif gagne quand…§son prix monte§son prix baisse fortement§sa volatilité tombe à zéro§le marché ferme§Long = détenteur ; short = vendeur à découvert.
4§Le fixing d'ouverture choisit le prix qui…§maximise la quantité échangée§minimise le nombre d'acheteurs§reprend la clôture de la veille§fait la moyenne des ordres reçus§C'est une enchère : un seul prix pour tous les ordres appariés.
3§ISIN désigne…§un code d'identification d'un titre§un indice boursier américain§un type d'ordre conditionnel§une autorité de marché§Douze caractères, les deux premiers indiquant le pays.
3§L'AMF est…§le régulateur français des marchés§la banque centrale européenne§la chambre de compensation de Paris§l'agence qui note la dette française§Autorité des marchés financiers. La supervision des banques relève de l'ACPR et de la BCE.
`,
taux: String.raw`
1§Avec des intérêts simples, 1 000 € à 5 % pendant 3 ans donnent…§1 150 €§1 157,63 €§1 050 €§1 500 €§Intérêts simples : 1 000 × (1 + 3 × 5 %).
2§Un taux « in fine » sur un prêt signifie que le capital est remboursé…§en une fois à l'échéance§par mensualités égales§dès la première année§jamais§Seuls les intérêts sont payés en cours de vie.
2§Actualiser un flux plus lointain, à taux positif, donne une valeur actuelle…§plus faible§plus forte§identique§négative§Le temps coûte : on divise plus de fois par (1 + r).
3§L'Euribor 3 mois est…§un taux à terme fixe publié chaque jour§un taux directeur voté par la BCE§le rendement d'une OAT à 3 mois§le taux d'un repo sur actions§Il sert de référence à de nombreux prêts et swaps à taux variable.
3§La convention « Actual/360 » signifie…§jours réels divisés par une année de 360§mois de 30 jours et année de 365§jours ouvrés divisés par 252§une année découpée en 360 mois§C'est la convention du marché monétaire en euro.
4§La VAN d'un projet est nulle quand le taux d'actualisation égale…§le TRI§zéro§l'inflation§le taux sans risque§C'est la définition même du TRI.
4§Un taux continu de 5 % correspond à un taux annuel composé…§un peu supérieur à 5 %§un peu inférieur à 5 %§exactement égal à 5 %§égal à 10 %§e^0,05 − 1 ≈ 5,13 %.
4§Une rente croissante perpétuelle de premier flux C vaut…§C / (r − g)§C / (r + g)§C × (r − g)§C × (1 + g) / r§Valable seulement si r > g : c'est la formule de Gordon.
5§Deux projets, TRI de A plus élevé mais VAN de B plus élevée. Au même risque, on préfère en général…§B, qui crée le plus de valeur§A, qui a le meilleur TRI§aucun des deux§celui qui dure le moins§Le TRI ne tient pas compte de la taille ni du calendrier des flux.
2§Passer de 3 % à 3,75 % pour un taux, c'est une hausse de…§75 bps§25 bps§7,5 bps§750 bps§0,75 point = 75 points de base.
3§Le taux de rendement actuariel d'un placement est le taux qui…§égalise valeur actuelle des flux et prix payé§correspond au coupon divisé par le nominal§mesure seulement l'inflation§est imposé par l'émetteur§C'est le TRI du placement.
`,
oblig: String.raw`
1§Le « nominal » d'une obligation est…§le montant remboursé à l'échéance§le prix coté aujourd'hui§le nom de l'émetteur§le dernier coupon payé§Le coupon se calcule dessus.
2§Une obligation cote au-dessus du pair. Son rendement est…§inférieur à son coupon§supérieur à son coupon§égal à son coupon§nul§On paie une prime pour toucher un coupon plus élevé que le marché.
2§Une zéro-coupon…§ne paie rien avant l'échéance§ne rembourse jamais le nominal§a un coupon variable§ne porte aucun risque de taux§Elle s'achète sous le pair ; le gain est la différence.
3§À maturité égale, la duration la plus élevée est celle…§du zéro-coupon§du gros coupon§du coupon moyen§des trois, identique§Sans coupon, tout le flux arrive à la fin : duration = maturité.
3§Quand le coupon augmente, la duration…§diminue§augmente§reste égale§devient nulle§Une plus grande part de la valeur arrive tôt.
3§Le « coupon couru » est…§la part du prochain coupon déjà acquise§le coupon de l'année précédente§une pénalité de remboursement§un impôt sur les intérêts§Prix payé = prix pied de coupon + coupon couru.
4§La convexité d'une obligation classique fait que le prix…§monte plus qu'il ne baisse à choc égal§baisse plus qu'il ne monte à choc égal§réagit de façon strictement linéaire au taux§ne dépend plus du niveau des taux§Elle est favorable au porteur.
4§Une obligation callable, pour l'investisseur, vaut…§moins qu'une obligation identique non callable§plus qu'une obligation identique non callable§exactement la même chose§toujours le nominal§Il a vendu une option d'achat à l'émetteur.
4§La sensibilité (duration modifiée) vaut…§duration de Macaulay / (1 + y)§duration de Macaulay × (1 + y)§maturité / coupon§coupon / prix§Elle donne la variation relative de prix pour 1 point de taux.
5§Le DV01 d'une position obligataire est…§le gain ou la perte pour 1 bp de taux§la durée moyenne de la dette détenue§le coupon encaissé par jour§le spread de crédit en bps§DV01 ≈ sensibilité × prix × 0,0001.
3§Le spread d'une obligation d'entreprise rémunère surtout…§le risque de défaut et la liquidité§l'inflation anticipée uniquement§le risque de change§les frais de la bourse§On le mesure contre un taux de référence sans risque.
4§Une obligation indexée sur l'inflation protège surtout contre…§une inflation plus forte que prévu§le défaut de l'émetteur§la baisse des taux réels§le risque de liquidité§Le nominal ou le coupon suit un indice de prix.
2§« Investment grade » commence à partir de la note…§BBB−§AAA§B+§CCC§En dessous, on parle de high yield.
5§Un « bullet » en gestion obligataire concentre la duration sur…§une seule zone de maturité§les deux extrémités de la courbe§toutes les maturités à parts égales§le jour le jour§Le barbell fait l'inverse : court et long.
`,
courbe: String.raw`
2§Une courbe des taux normale est…§croissante avec la maturité§décroissante avec la maturité§parfaitement plate§en dents de scie§Prêter plus longtemps demande en général une prime.
2§Une courbe inversée signifie que…§les taux courts dépassent les taux longs§les taux longs dépassent les taux courts§tous les taux sont négatifs§les obligations ne cotent plus§Elle est souvent lue comme une anticipation de baisse des taux.
3§La « pentification » de la courbe, c'est…§un écart long moins court qui augmente§un écart long moins court qui diminue§une baisse uniforme de tous les taux§la disparition du 10 ans§Le contraire s'appelle l'aplatissement.
3§Un « bull steepening » désigne…§des taux courts qui baissent plus que les longs§des taux longs qui montent plus que les courts§une hausse parallèle de la courbe§un aplatissement par le haut§Bull : les taux baissent. Steepening : la pente augmente.
4§Le taux forward se déduit…§de deux taux zéro-coupon de maturités différentes§d'un sondage réalisé auprès des économistes§du seul taux au jour le jour§du prix d'une action bancaire§(1+z2)² = (1+z1)(1+f).
4§Le bootstrap sert à…§extraire les taux zéro des prix d'obligations§simuler des trajectoires de cours au hasard§fixer les taux directeurs§noter un émetteur§On résout maturité après maturité, de la plus courte à la plus longue.
4§La théorie des anticipations pures dit que le taux long reflète…§la moyenne des taux courts attendus§uniquement la prime de liquidité exigée par les prêteurs§le dernier taux directeur connu§le niveau de la dette publique rapportée au PIB§Sans prime de terme dans sa version pure.
4§Si la courbe zéro est croissante, les taux forwards sont…§au-dessus des taux zéro§en dessous des taux zéro§égaux aux taux zéro§toujours négatifs§Pour tirer la moyenne vers le haut, le taux marginal doit la dépasser.
5§La prime de terme rémunère…§le risque de détenir un titre long§le risque de défaut d'une entreprise§le coût du règlement-livraison§l'écart bid-ask du jour§C'est la part du taux long non expliquée par les anticipations.
5§Un « butterfly » de taux 2-5-10 ans parie surtout sur…§la courbure de la courbe§son niveau général§la note de l'État§le taux de change§On joue le milieu contre les deux ailes.
3§La courbe de référence « sans risque » en euro est aujourd'hui surtout…§la courbe des swaps €STR§la courbe des actions§la courbe du livret A§la courbe des spreads high yield§Les swaps OIS servent à actualiser les dérivés collatéralisés.
`,
actions: String.raw`
1§Un dividende est…§une part du bénéfice versée aux actionnaires§un intérêt fixe garanti par contrat§un impôt sur les plus-values§le prix d'émission de l'action§Il n'est jamais garanti.
2§La capitalisation boursière vaut…§cours × nombre d'actions§chiffre d'affaires × marge§dette + trésorerie§cours ÷ bénéfice§C'est la valeur de marché des fonds propres.
2§Le PER est…§cours / bénéfice par action§bénéfice / capitaux propres§dividende / cours§dette / EBITDA§Un PER élevé traduit souvent une croissance attendue.
3§La valeur d'entreprise vaut environ…§capitalisation + dette nette§capitalisation − dette nette§capitalisation × 2§total de l'actif comptable§Elle est indépendante de la structure de financement.
3§Le multiple le plus cohérent avec l'EBITDA est…§valeur d'entreprise / EBITDA§cours / EBITDA§capitalisation / EBITDA§dividende / EBITDA§L'EBITDA revient à tous les apporteurs de capitaux : numérateur au même niveau.
3§Le jour du détachement du dividende, le cours…§baisse à peu près du dividende§monte à peu près du dividende§ne bouge jamais§est suspendu une semaine§Le droit au dividende quitte l'action.
3§Une augmentation de capital avec DPS protège l'actionnaire contre…§la dilution§la baisse du marché§le risque de change§la faillite§Il peut souscrire à proportion ou vendre son droit.
4§Le WACC est…§le coût moyen pondéré de la dette et des fonds propres§le rendement du dividende d'un indice entier§le taux directeur de la BCE§la marge nette moyenne§La dette y entre après impôt.
4§Un rachat d'actions augmente mécaniquement, à bénéfice égal,…§le bénéfice par action§la dette des clients§le chiffre d'affaires§le nombre de titres§Le même résultat se partage entre moins de titres.
4§Le modèle de Gordon exige…§un coût des fonds propres supérieur à la croissance§un dividende constant et nul§une entreprise sans aucune dette§une croissance supérieure au taux exigé par les actionnaires§P = D1 / (k − g).
5§Le flux de trésorerie disponible pour la firme (FCFF) se calcule…§avant le service de la dette§après le remboursement de la dette§après les dividendes versés§sans les investissements§Il s'actualise au WACC.
4§Un split d'actions 2 pour 1…§double le nombre de titres et divise le cours par deux§double à la fois la capitalisation et le dividende§crée une dette nouvelle§réduit le nombre de titres de moitié§La richesse de l'actionnaire ne change pas.
2§Le CAC 40 est pondéré par…§la capitalisation flottante§le prix de chaque action§le chiffre d'affaires§un poids identique§Le Dow Jones, lui, est pondéré par les prix.
3§Le « flottant » est la part du capital…§librement échangeable sur le marché§détenue par les fondateurs§en cours d'émission§prêtée à la banque centrale§Il exclut les blocs de contrôle.
5§Selon Modigliani-Miller sans impôts ni frictions, la structure de financement…§ne change pas la valeur de la firme§maximise la valeur avec 100 % de dette§maximise la valeur sans aucune dette§détermine le chiffre d'affaires§Le coût des fonds propres monte juste assez pour compenser.
`,
forward: String.raw`
1§Un contrat à terme ferme oblige…§les deux parties§l'acheteur seul§le vendeur seul§personne§C'est ce qui le distingue d'une option.
2§Le futures se distingue du forward surtout par…§la standardisation et les appels de marge§l'absence de tout sous-jacent identifié§le droit de ne pas livrer§une prime payée au départ§Il est coté et compensé.
3§Le « roll » d'une position futures consiste à…§fermer l'échéance proche et ouvrir la suivante§doubler la taille pour compenser les pertes§livrer physiquement puis racheter§changer de sous-jacent chaque jour§On évite ainsi la livraison.
3§La base d'un futures est…§comptant moins terme§terme plus comptant§la marge initiale§le volume du jour§Elle converge vers zéro à l'échéance.
3§Un marché en contango a des prix à terme…§supérieurs au comptant§inférieurs au comptant§égaux au comptant§négatifs§La backwardation est l'inverse.
4§Sans dividende, un forward trop cher par rapport au comptant s'arbitre en…§empruntant, achetant le titre et vendant à terme§vendant le titre et achetant à terme sans placer§achetant à la fois le titre et le terme§attendant l'échéance sans position§C'est le cash and carry.
4§Le « convenience yield » d'une matière première reflète…§l'avantage de détenir le stock physique§le coût de stockage payé à l'entrepôt§la taxe sur les futures§la marge du courtier§Il peut expliquer la backwardation.
4§Un importateur européen qui paiera en dollars dans six mois se couvre en…§achetant des dollars à terme§vendant des dollars à terme§achetant des euros à terme§ne faisant rien, c'est neutre§Il fige son coût en euros.
5§La valeur d'un forward à sa conclusion est…§nulle au prix d'équilibre§égale au prix à terme§égale au comptant§toujours positive pour l'acheteur§Le prix à terme est choisi pour cela.
5§Le « risque de base » d'une couverture vient…§d'un écart mouvant entre couvert et instrument§du seul défaut de la chambre de compensation§de la marge initiale§du choix de la devise de cotation§Sous-jacent ou échéance différents : la couverture est imparfaite.
`,
options: String.raw`
1§L'acheteur d'un put a le droit de…§vendre le sous-jacent au strike§acheter le sous-jacent au strike§encaisser la prime§livrer quand il veut à tout prix§Put = droit de vendre.
1§La perte maximale de l'acheteur d'une option est…§la prime payée§illimitée§le strike§le double du strike§Il peut toujours ne pas exercer.
2§Un call est « dans la monnaie » quand…§le sous-jacent est au-dessus du strike§le sous-jacent est en dessous du strike§la prime est nulle§l'échéance est passée§Il aurait une valeur s'il était exercé tout de suite.
2§La valeur temps d'une option est…§prime moins valeur intrinsèque§prime plus valeur intrinsèque§strike moins sous-jacent§le nombre de jours restants§Elle fond à l'approche de l'échéance.
3§La différence entre une option américaine et européenne tient…§au moment où l'on peut exercer§au lieu de cotation§à la devise de la prime§au type de sous-jacent§Américaine : à tout moment jusqu'à l'échéance.
3§Quand la volatilité monte, le prix d'un put vanille…§monte§baisse§ne change pas§devient négatif§Plus d'incertitude : l'asymétrie du payoff vaut plus cher.
3§Exercer par anticipation un call américain sans dividende est…§jamais optimal§toujours optimal§optimal à la monnaie§obligatoire à mi-vie§On perdrait la valeur temps et on paierait le strike trop tôt.
4§La parité call-put européenne sans dividende s'écrit…§C − P = S − K·e^(−rT)§C + P = S − K·e^(−rT)§C − P = K − S·e^(−rT)§C × P = S × K§Un call acheté et un put vendu répliquent un forward.
4§Un « covered call » consiste à…§détenir le titre et vendre un call§vendre le titre et acheter un call§acheter un call et un put§vendre deux puts§On encaisse une prime en plafonnant le gain.
4§Un « protective put » consiste à…§détenir le titre et acheter un put§vendre le titre et vendre un put§détenir le titre et vendre un call§acheter un call seul§C'est une assurance contre la baisse.
4§La volatilité implicite est…§celle qui redonne le prix de marché de l'option§celle mesurée sur les rendements passés du sous-jacent§le taux sans risque annualisé§l'écart entre strike et cours§On inverse Black-Scholes.
5§Le « smile » de volatilité montre que…§la volatilité implicite varie avec le strike§le modèle de Black-Scholes est exact partout§les options longues sont gratuites§le delta vaut toujours 0,5§Le marché paie plus cher certains événements extrêmes.
5§Sur les indices actions, le skew typique rend…§les puts bas plus chers en volatilité§les calls hauts plus chers en volatilité§tous les strikes identiques§les puts sans valeur§La demande de protection et les krachs l'expliquent.
3§Vendre un put revient à s'engager à…§acheter au strike si l'acheteur exerce§vendre au strike si l'acheteur exerce§rembourser la prime§livrer des dollars§Le vendeur subit l'exercice.
6§Une option barrière « down-and-out » coûte…§moins cher qu'une vanille équivalente§plus cher qu'une vanille équivalente§exactement pareil§toujours zéro§Elle peut disparaître : on renonce à des scénarios.
6§Une option asiatique porte sur…§une moyenne des cours§le plus haut atteint§un seul cours final§deux devises§La moyenne réduit la volatilité, donc la prime.
`,
greeks: String.raw`
3§Le delta d'un call à la monnaie est proche de…§0,5§1§0§−0,5§Légèrement au-dessus à taux positif.
3§Le gamma mesure…§la variation du delta quand le cours bouge§la sensibilité du prix au passage du temps§la sensibilité au taux§le coût de la prime§C'est la courbure du prix de l'option.
3§Le véga est la sensibilité à…§la volatilité§la date§le taux de change§le dividende§Il est plus fort à la monnaie et pour les longues échéances.
4§Le thêta d'une option achetée est en général…§négatif§positif§nul§égal au delta§Chaque jour qui passe retire de la valeur temps.
4§Être « long gamma » permet de…§gagner sur les grands mouvements une fois couvert§gagner quand le marché reste parfaitement immobile§éliminer le coût du temps§supprimer le véga§La contrepartie est le thêta payé.
4§Un trader long gamma, pour rester delta neutre après une hausse,…§vend du sous-jacent§achète du sous-jacent§ne peut absolument rien faire§vend ses options§Son delta a augmenté. Il vend haut et rachète bas.
5§Le gamma est maximal pour une option…§à la monnaie proche de l'échéance§très en dehors à long terme§très dans la monnaie§à la monnaie à dix ans§Le delta bascule alors de 0 à 1 en quelques points.
5§Le rho d'un call est en général…§positif§négatif§nul§égal au véga§Un taux plus haut réduit la valeur actuelle du strike à payer.
5§Avec couverture en delta, une option vendue gagne si la volatilité réalisée est…§plus faible que l'implicite vendue§plus forte que l'implicite vendue§égale à 100 %§égale au taux§On a vendu cher un mouvement qui n'a pas eu lieu.
4§Le delta d'un portefeuille de positions est…§la somme des deltas pondérés par les quantités§la moyenne simple des deltas de chaque ligne§le plus grand delta détenu§le produit des deltas§Les grecques s'additionnent sur un même sous-jacent.
6§Le vanna mesure la sensibilité…§du delta à la volatilité§du thêta au dividende§du rho au change§du gamma au taux§C'est aussi celle du véga au cours.
6§Le volga (ou vomma) est la sensibilité…§du véga à la volatilité§du delta au temps§du prix au taux§du gamma au cours§Important pour les produits sensibles au smile.
`,
ptf: String.raw`
1§Diversifier, c'est…§répartir pour réduire le risque spécifique§tout placer sur le meilleur titre§supprimer tout risque§emprunter pour investir§Le risque de marché, lui, reste.
2§Le bêta d'un titre mesure…§sa sensibilité aux mouvements du marché§son dividende rapporté au cours§sa part dans l'indice§sa liquidité§Bêta 1,5 : le titre amplifie le marché de moitié en moyenne.
3§Le ratio de Sharpe rapporte le rendement en excès…§à la volatilité§au bêta§à la perte maximale§au capital§Celui de Treynor divise par le bêta.
3§Deux actifs de corrélation +1 : la volatilité d'un mélange long est…§la moyenne pondérée des volatilités§toujours nulle§inférieure à la plus faible des deux§la somme des deux volatilités§Aucun bénéfice de diversification.
3§Le risque qui reste après une diversification parfaite est le risque…§systématique§idiosyncratique§de saisie§de dividende§C'est le seul rémunéré dans le MEDAF.
4§L'alpha d'un fonds est…§le rendement non expliqué par le risque pris§le rendement total brut avant tous les frais§la volatilité annualisée§le poids du premier titre§Alpha = rendement − rendement attendu au vu du bêta.
4§La frontière efficiente regroupe les portefeuilles…§au rendement maximal pour chaque risque§à la volatilité maximale pour chaque rendement§composés d'un seul actif§sans aucune action§Markowitz.
4§Avec un actif sans risque, tous les investisseurs de Markowitz détiennent…§le même portefeuille risqué, en proportions variables§des portefeuilles risqués totalement différents§uniquement l'actif sans risque§un seul titre chacun§C'est le théorème de séparation.
4§Le ratio d'information rapporte l'alpha (ou surperformance)…§à la tracking error§au rendement sans risque§à la capitalisation§au nombre de titres§Il mesure la régularité de la gestion active.
5§La tracking error est…§la volatilité de l'écart avec l'indice de référence§la perte maximale historique du seul portefeuille§le coût des transactions§le bêta moins un§Un fonds indiciel la veut proche de zéro.
5§Le ratio de Sortino ne pénalise que…§la volatilité à la baisse§la volatilité à la hausse§les frais de gestion§la corrélation§Les bonnes surprises ne sont pas un risque.
5§Deux actifs de corrélation −1 permettent…§de construire un portefeuille sans volatilité§de doubler le rendement sans aucun capital§de supprimer le taux sans risque§rien de particulier§Il suffit de poids inversement proportionnels aux volatilités.
3§Un ETF est…§un fonds indiciel coté en continu§une obligation à coupon variable§un compte à terme garanti§un contrat d'assurance§Il se traite comme une action.
`,
risque: String.raw`
2§Une VaR 99 % à 1 jour de 1 M€ signifie…§1 % des jours, la perte dépasse 1 M€§la perte ne dépassera jamais 1 M€ sur la journée§99 % des jours, on perd 1 M€§le gain moyen est de 1 M€§Elle ne dit rien de la taille des pertes au-delà.
3§L'Expected Shortfall est…§la perte moyenne au-delà de la VaR§la perte la plus fréquente du portefeuille§la VaR divisée par deux§le gain manqué§La réglementation de marché (FRTB) l'a adoptée.
3§Sous hypothèse de rendements indépendants, la VaR à 10 jours se déduit de la VaR 1 jour en multipliant par…§√10§10§1/10§100§La variance croît avec le temps, l'écart-type avec sa racine.
3§Un « stress test » consiste à…§évaluer les pertes sous un scénario extrême§moyenner les pertes de l'année§mesurer la vitesse des ordres§calculer le bêta chaque soir§Il complète la VaR là où elle est aveugle.
4§La VaR historique s'obtient à partir…§des pertes passées rejouées sur le portefeuille actuel§d'une loi normale calibrée sur la seule moyenne§de la note de crédit§du volume échangé§Elle ne suppose pas de loi, mais dépend de la fenêtre choisie.
4§Le principal défaut de la VaR face à la somme de portefeuilles est qu'elle…§n'est pas toujours sous-additive§est toujours nulle§ignore les quantités§ne se calcule qu'en dollars§Deux positions réunies peuvent afficher plus de VaR que leur somme.
4§Le risque de modèle est le risque…§qu'un modèle faux mène à de mauvaises décisions§qu'un ordinateur tombe en panne la nuit§qu'une contrepartie fasse défaut§que la devise change§Black-Scholes avec volatilité constante en est un exemple classique.
5§Des queues « épaisses » signifient que les événements extrêmes sont…§plus fréquents que sous la loi normale§impossibles sous toute loi§moins fréquents que sous la loi normale§toujours positifs§Kurtosis supérieure à 3.
5§La CVA est…§l'ajustement de valeur pour risque de contrepartie§la commission de tenue de compte d'un client§la variance d'une action§un type d'option§Elle retire de la valeur à un dérivé face à un tiers risqué.
3§Le risque opérationnel couvre par exemple…§une fraude interne ou une erreur de saisie§la hausse des taux de la banque centrale§la baisse d'un indice§le défaut d'un emprunteur§C'est l'une des trois grandes familles de Bâle avec crédit et marché.
4§Le « backtesting » d'une VaR consiste à…§compter les jours où la perte l'a dépassée§recalculer la VaR avec des données futures§augmenter le niveau de confiance§supprimer les valeurs extrêmes§À 99 %, on attend 2 à 3 dépassements par an.
5§Le ratio LCR de Bâle III porte sur…§la liquidité à 30 jours§la solvabilité à 10 ans§le levier des ménages§la VaR à 1 jour§Actifs liquides de haute qualité / sorties nettes stressées.
4§Le ratio CET1 rapporte les fonds propres durs…§aux actifs pondérés par les risques§au chiffre d'affaires§aux dépôts seuls§à la capitalisation boursière§C'est la mesure centrale de solvabilité bancaire.
`,
micro: String.raw`
2§Le spread effectif mesure le coût par rapport…§au prix mid au moment de l'ordre§au cours de clôture de la veille§au plus haut annuel§au prix d'introduction§Effectif = 2 × |prix − mid|.
3§L'impact de marché est…§le déplacement du prix causé par son propre ordre§l'effet d'une annonce macro sur tous les titres§la commission du courtier§la taxe sur les transactions§Il croît avec la taille relative au volume.
3§Un algorithme TWAP découpe l'ordre…§régulièrement dans le temps§selon les volumes observés§en un seul bloc à l'ouverture§selon le cours de la veille§VWAP suit les volumes, TWAP suit l'horloge.
3§Un teneur de marché qui accumule trop d'achats va…§baisser son bid et son ask§monter son bid et son ask§élargir seulement le bid à l'infini§arrêter de coter pour toujours§Il veut attirer des acheteurs et décourager les vendeurs.
4§Le modèle de Kyle décrit…§un initié qui cache ses ordres dans le flux§la formation de la courbe des taux§le prix des options barrières§le rachat d'actions§Le market maker ajuste le prix à la demande nette observée.
4§La priorité usuelle dans un carnet est…§prix puis temps§temps puis prix§taille puis nom§aléatoire§Meilleur prix d'abord ; à prix égal, premier arrivé.
4§L'« implementation shortfall » compare l'exécution…§au prix au moment de la décision§au prix de clôture du mois§à la moyenne des concurrents§au prix d'ouverture du lendemain§Il inclut l'impact, le délai et le non-exécuté.
5§Un spread plus large s'observe typiquement…§juste avant une annonce importante§au cœur d'une séance calme§sur les titres les plus traités§quand les teneurs sont nombreux§Le risque d'être pris à contre-pied augmente.
5§MiFID II impose notamment aux courtiers…§la meilleure exécution pour leurs clients§un prix unique sur toute l'Europe§l'interdiction du trading algorithmique§un rendement minimal§La directive renforce aussi la transparence.
`,
strategies: String.raw`
2§Un straddle acheté combine…§un call et un put de même strike§deux calls de strikes différents§un put et le titre§deux puts vendus§On parie sur un grand mouvement, peu importe le sens.
2§Un strangle diffère du straddle par…§des strikes différents, hors de la monnaie§des échéances différentes pour chaque option§deux sous-jacents§l'absence de put§Il coûte moins cher et demande un mouvement plus fort.
3§Un bull call spread consiste à…§acheter un call bas et vendre un call haut§vendre un call bas et acheter un call haut§acheter un put et un call§vendre deux calls§Gain et perte bornés, prime réduite.
3§Un butterfly acheté gagne surtout si le cours…§finit près du strike central§s'envole très loin au-dessus des strikes§s'effondre§double§C'est un pari sur le calme à coût limité.
3§Un collar protège un détenteur d'actions en…§achetant un put financé par un call vendu§achetant un call financé par un put vendu§vendant deux puts§achetant deux calls§On renonce à la forte hausse pour limiter la baisse.
4§Un calendar spread classique consiste à…§vendre l'échéance courte et acheter la longue§acheter deux échéances identiques§changer de sous-jacent§vendre la longue sans rien acheter§On profite du temps qui use plus vite l'option courte.
4§Vendre un straddle expose à une perte…§potentiellement illimitée§limitée à la prime§nulle§égale au strike seulement§La hausse n'a pas de plafond.
4§Un risk reversal combine…§un call acheté et un put vendu hors de la monnaie§un call et un put achetés au même strike§deux calls achetés§un titre et un dépôt§Il exprime une vue directionnelle et sur le skew.
5§Un « pair trading » consiste à…§acheter un titre et vendre son voisin corrélé§acheter deux fois le même titre le même jour§couvrir une action avec de l'or§suivre l'indice exactement§Le pari porte sur l'écart, pas sur le marché.
5§Une stratégie de « carry » gagne tant que…§les prix ne bougent pas contre le portage§la volatilité explose brutalement§les taux de financement s'envolent§le marché ferme§On encaisse un différentiel, avec un risque de retournement brutal.
5§Un produit à capital garanti classique se construit avec…§un zéro-coupon et des options§une action et un put vendu§deux swaps de change§un repo et un futures§Le zéro rembourse le capital, le reste achète l'upside.
6§Un autocall, pour l'investisseur, revient notamment à…§vendre un put à barrière§acheter un put vanille§prêter sans aucun risque§acheter deux calls§Les coupons élevés rémunèrent le risque de perte en capital.
6§Un reverse convertible verse un coupon élevé parce que l'investisseur…§vend un put sur le sous-jacent§achète un call sur le sous-jacent§renonce à tout remboursement§emprunte à la banque§La prime du put finance le coupon.
`,
credit: String.raw`
1§Le risque de crédit est le risque que…§l'emprunteur ne rembourse pas§le taux de marché monte§la devise baisse§le marché ferme plus tôt§Défaut ou dégradation de la signature.
2§La perte attendue vaut…§PD × LGD × EAD§PD + LGD + EAD§PD / LGD§EAD − PD§Probabilité de défaut, perte en cas de défaut, exposition.
3§Le taux de recouvrement est lié à la LGD par…§LGD = 1 − recouvrement§LGD = 1 + recouvrement§LGD = recouvrement§LGD = 2 × recouvrement§Une dette senior recouvre en général mieux.
3§Un CDS est…§une assurance contre le défaut d'un émetteur§un dépôt à terme dans une banque§une action à dividende garanti§une option de change§L'acheteur paie une prime périodique.
4§Le triangle du crédit approxime le spread par…§PD annuelle × (1 − recouvrement)§PD annuelle / recouvrement§recouvrement × maturité§PD + taux sans risque§C'est une règle rapide très demandée.
4§La titrisation consiste à…§transformer des créances en titres négociables§racheter ses propres actions pour les annuler§convertir une dette en devises étrangères§fusionner deux banques§Les créances sont cédées à un véhicule qui émet des tranches.
4§Dans une titrisation, la tranche « equity » absorbe les pertes…§en premier§en dernier, après la senior et la mezzanine§jamais§à parts égales avec la senior§Elle est la plus risquée et la mieux rémunérée.
4§Le rôle du SPV dans une titrisation est d'…§isoler les créances du bilan du cédant§garantir un rendement fixe à tous§noter les tranches émises§prêter à la banque centrale§La cession « true sale » rend le véhicule étanche à la faillite du cédant.
5§Dans un waterfall séquentiel, le principal rembourse…§d'abord la tranche la plus senior§d'abord la tranche equity§toutes les tranches au prorata§uniquement les frais§Cela renforce peu à peu la protection de la senior.
5§Une corrélation de défaut plus forte pénalise surtout…§la tranche senior§la tranche equity§aucune tranche§le cash en caisse§Les défauts en grappe peuvent atteindre les tranches protégées.
5§Le « rehaussement de crédit » d'une titrisation peut venir de…§la subordination et le surdimensionnement§la seule hausse du coupon des créances§la baisse de la note§la suppression du SPV§Réserves de liquidité et excess spread en font aussi partie.
5§En titrisation européenne, la rétention de risque minimale du cédant est de…§5 %§0 %§50 %§20 %§Il doit garder une part pour rester intéressé à la qualité des créances.
5§Le label « STS » désigne une titrisation…§simple, transparente et standardisée§sans aucune tranche subordonnée ni réserve§réservée aux États§garantie par la BCE§Il donne droit à un traitement prudentiel allégé.
3§Un « covenant » est…§une clause que l'emprunteur doit respecter§un coupon versé d'avance au prêteur à la signature§un type de garantie d'État§une note d'agence§Par exemple un levier maximal.
`,
change: String.raw`
1§EUR/USD = 1,10 signifie que…§1 euro vaut 1,10 dollar§1 dollar vaut 1,10 euro§l'euro a monté de 10 %§le taux euro est 1,10 %§La première devise est la devise de base.
2§Si EUR/USD monte de 1,08 à 1,12, l'euro…§s'apprécie§se déprécie§reste stable§disparaît§Il faut plus de dollars pour un euro.
3§La parité couverte des taux dit que le change à terme reflète…§l'écart de taux entre les deux devises§l'opinion des économistes sur le futur§le solde commercial§le prix du pétrole§Sinon il y aurait un arbitrage sans risque.
3§La devise au taux le plus élevé cote à terme…§en déport§en report§au même niveau§hors marché§Le terme compense l'avantage de taux.
4§La parité de pouvoir d'achat relie le change…§aux écarts d'inflation§aux écarts de dividendes§aux volumes d'actions§aux notes des banques§C'est un repère de long terme, peu fiable à court terme.
4§Le « carry trade » de change consiste à…§emprunter la devise à bas taux pour placer l'autre§emprunter la devise à haut taux pour placer l'autre§convertir puis reconvertir le même jour§acheter seulement de l'or§Gains réguliers, retournements violents.
4§Un swap de change combine…§un échange comptant et un échange inverse à terme§deux options de change de même échéance§un prêt et une action§deux comptes courants§C'est l'un des instruments les plus traités au monde.
5§Un exportateur qui recevra des dollars peut se protéger avec…§un put sur le dollar§un call sur le dollar§un call sur l'euro vendu§aucune position§Il garantit un prix de vente minimal de ses dollars.
`,
};

export const PLUS_QUANT = {
proba: String.raw`
1§Probabilité d'obtenir un 6 avec un dé équilibré ?§1/6§1/2§1/36§5/6§Six faces équiprobables.
1§Deux événements indépendants : P(A et B) vaut…§P(A) × P(B)§P(A) + P(B)§P(A) − P(B)§P(A) / P(B)§C'est la définition de l'indépendance.
2§La probabilité du complémentaire de A est…§1 − P(A)§P(A) − 1§1 / P(A)§−P(A)§Utile pour les « au moins un ».
2§L'espérance d'un dé à six faces est…§3,5§3§4§6§(1+2+3+4+5+6)/6.
2§Deux dés : la somme la plus probable est…§7§6§8§12§Six combinaisons sur 36.
3§Si Var(X) = 4, alors Var(3X + 5) vaut…§36§17§12§41§Var(aX + b) = a² Var(X).
3§La variance d'une somme de variables indépendantes est…§la somme des variances§le produit des variances§la somme des écarts-types§toujours nulle§La covariance est nulle.
3§P(A sachant B) vaut…§P(A et B) / P(B)§P(A et B) / P(A)§P(A) × P(B)§P(B) / P(A)§Définition de la probabilité conditionnelle.
3§Le nombre de façons de choisir 2 objets parmi 5 est…§10§20§25§7§5 × 4 / 2.
3§Une loi binomiale B(n, p) a pour espérance…§n·p§n·p·(1−p)§p/n§n + p§La variance est n·p·(1−p).
4§La loi géométrique de paramètre p (premier succès) a pour espérance…§1/p§p§1 − p§1/p²§Pour un 6 au dé : 6 lancers en moyenne.
4§La loi de Poisson a pour variance…§λ, comme son espérance§λ², le carré de l'espérance§1/λ§zéro§Elle compte des événements rares.
4§L'espérance d'une somme de variables dépendantes est…§la somme des espérances§impossible à calculer§le produit des espérances§nulle§La linéarité n'exige pas l'indépendance.
5§Une martingale est un processus dont…§la valeur future attendue égale la valeur actuelle§la valeur augmente toujours avec le temps qui passe§la variance est nulle§les accroissements sont certains§Le jeu équitable en est le modèle.
5§Une loi uniforme sur [0, 1] a pour variance…§1/12§1/2§1/4§1/3§E[X²] − E[X]² = 1/3 − 1/4.
5§L'espérance du maximum de deux uniformes indépendantes sur [0, 1] vaut…§2/3§1/2§3/4§1§Pour n variables : n/(n+1).
6§Un mouvement brownien B_t a pour variance…§t§t²§√t§1§Son écart-type croît comme √t.
6§La formule d'Itô ajoute au calcul usuel un terme en…§dérivée seconde§dérivée troisième§intégrale double§logarithme§Parce que (dB)² se comporte comme dt.
`,
stats: String.raw`
1§La médiane d'une série est…§la valeur qui la coupe en deux moitiés§la somme divisée par le nombre§la valeur la plus fréquente§le plus grand écart§Elle résiste aux valeurs extrêmes.
2§L'écart-type est…§la racine de la variance§le carré de la variance§la moyenne des valeurs§le maximum moins le minimum§Il s'exprime dans l'unité des données.
2§Une corrélation de −1 traduit…§une relation linéaire décroissante parfaite§l'absence complète de toute relation§une relation croissante parfaite§une erreur de calcul§Elle est toujours comprise entre −1 et 1.
2§Sous la loi normale, environ 95 % des valeurs sont à moins de…§2 écarts-types§1 écart-type§5 écarts-types§0,5 écart-type§68 % à 1, 95 % à 2, 99,7 % à 3.
3§La loi des grands nombres dit que la moyenne observée…§se rapproche de l'espérance§devient toujours nulle§suit une loi uniforme§s'éloigne avec la taille§Elle ne dit pas qu'un tirage « doit » se compenser.
3§Le théorème central limite dit que la moyenne d'un grand échantillon…§est approximativement normale§suit la loi des données§est toujours exacte§a une variance croissante§Sous variance finie et tirages indépendants.
4§Quand la taille d'échantillon est multipliée par 4, l'erreur standard…§est divisée par 2§est divisée par 4§est multipliée par 2§ne change pas§Elle décroît en 1/√n.
4§Une p-value de 0,03 signifie que…§de tels écarts sont rares si H0 est vraie§l'hypothèse H0 a 3 % de chances d'être vraie§l'effet est de grande taille§le test est faux à 3 %§Elle ne mesure ni la probabilité de H0 ni l'importance de l'effet.
4§L'erreur de première espèce est…§rejeter une hypothèse vraie§accepter une hypothèse fausse§mal saisir les données§choisir un petit échantillon§Son risque est le seuil α.
4§La puissance d'un test est la probabilité…§de rejeter H0 quand elle est fausse§de rejeter H0 quand elle est vraie§d'obtenir un échantillon normal§de se tromper deux fois§Elle vaut 1 − β.
5§Un estimateur sans biais est tel que…§son espérance égale la vraie valeur§sa variance est toujours égale à zéro§il ne dépend pas des données§il est exact sur chaque échantillon§Sans biais n'implique pas précis.
5§La variance empirique sans biais divise par…§n − 1§n§n + 1§√n§Un degré de liberté sert à estimer la moyenne.
`,
paris: String.raw`
2§Un jeu « équitable » a une espérance de gain…§nulle§positive§négative§infinie§Ni le joueur ni la banque n'ont d'avantage.
3§Une cote décimale de 4 correspond à une probabilité implicite de…§25 %§4 %§40 %§75 %§1 / cote.
3§Le critère de Kelly maximise…§la croissance du capital à long terme§le gain espéré d'un seul coup§la probabilité de gagner à chaque fois§le montant misé§Miser plus que Kelly réduit la croissance et augmente le risque.
4§Avec une pièce à 60 % et un gain égal à la mise, Kelly conseille de miser…§20 %§60 %§100 %§40 %§f = p − q/b = 0,6 − 0,4.
4§Quand l'espérance d'un pari est négative, Kelly dit de miser…§rien§la moitié§tout§le double§La fraction optimale est nulle.
4§Le « risk neutral » d'un joueur signifie qu'il décide selon…§l'espérance seule§la variance seule§le pire cas uniquement§la couleur des cartes§Un investisseur averse au risque exige une prime.
5§Une utilité concave traduit…§l'aversion au risque§le goût du risque§la neutralité au risque§l'absence de préférence§Perdre 100 pèse plus que gagner 100.
5§La somme des probabilités implicites d'un bookmaker dépasse 100 % à cause de…§sa marge§l'inflation§la loi des grands nombres§une erreur d'arrondi§C'est l'« overround ».
`,
backtest: String.raw`
3§Un backtest sert à…§évaluer une règle sur des données passées§garantir les gains futurs d'une stratégie donnée§fixer le prix d'une option§noter une entreprise§C'est une preuve faible, jamais une garantie.
3§Le biais de survie consiste à…§ne garder que les titres encore existants§oublier de compter les frais de courtage§trop attendre avant de vendre§utiliser une seule devise§Les faillis disparus gonflent artificiellement les résultats.
4§Le « look-ahead bias » consiste à…§utiliser une information pas encore connue§regarder une période trop ancienne§ignorer les dividendes versés§changer de courtier§La décision de la date t ne doit voir que le passé.
4§Le surajustement (overfitting) se repère souvent à…§de bons résultats passés qui s'effondrent ensuite§des résultats faibles sur toutes les périodes§un nombre de paramètres nul§des frais trop bas§La règle a appris le bruit.
4§Oublier les coûts de transaction avantage surtout les stratégies…§à forte rotation§à très long terme§sans aucune transaction§à base de cash§Chaque aller-retour coûte.
5§Tester 1 000 stratégies et garder la meilleure expose à…§un bon résultat dû au seul hasard§une perte certaine dès le lendemain§un Sharpe toujours négatif§aucun biais particulier§C'est le biais de sélection, ou data snooping.
5§Une validation « walk-forward » consiste à…§recalibrer sur le passé puis tester sur la suite§mélanger toutes les dates au hasard avant de tester§tester sur les données d'apprentissage§ne tester qu'un jour§L'ordre du temps est respecté.
5§Le maximum drawdown mesure…§la pire baisse depuis un sommet§la perte moyenne par jour§le gain le plus élevé§la durée du backtest§Il parle à tout gérant de risque.
`,
};
