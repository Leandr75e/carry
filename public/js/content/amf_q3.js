// Questions AMF, thèmes 7 et 8. Une par ligne : question§bonne réponse§leurre§leurre§explication
export const AMF_Q3 = {
'7.1': String.raw`
Que relie généralement le couple rendement-risque ?§Un rendement espéré plus élevé à un risque plus élevé§Un rendement garanti à une durée courte§Un rendement garanti à un risque d'autant plus faible que la durée est courte§Le supplément de rendement rémunère la prise de risque.
Qu'est-ce que le risque de liquidité ?§Ne pas pouvoir vendre rapidement à un prix correct§Perdre son argent à cause de l'inflation§Perdre du pouvoir d'achat parce que l'inflation dépasse le rendement§Il est fort pour les titres peu échangés.
Quel risque la diversification ne supprime-t-elle pas ?§Le risque de marché§Le risque propre à une entreprise§Le risque lié à un seul produit§Le mouvement commun à tous les titres subsiste.
Que mesure la volatilité ?§L'ampleur des variations d'un prix§La certitude d'une hausse future§Le montant des frais de gestion§Elle ne dit rien du sens du mouvement.
Un investisseur en euros achète une obligation en dollars. Quel risque s'ajoute ?§Le risque de change§Le risque de démembrement§Le risque de surendettement§Une baisse du dollar réduit la valeur en euros.
Le risque de crédit est celui :§que l'émetteur ne paie pas ce qu'il doit§que les taux d'intérêt montent et fassent baisser le prix de ses titres§que le marché soit fermé§Coupons ou capital peuvent manquer.
Qu'est-ce que le risque opérationnel ?§Une perte due à des défaillances de procédures ou de systèmes§Une baisse du cours due à de mauvais résultats§Une baisse du cours d'une action provoquée par des résultats décevants§Fraude, erreur, panne et attaque informatique en font partie.
L'inflation menace surtout :§le pouvoir d'achat d'un placement à taux fixe§le nombre de titres détenus par l'investisseur dans son compte§le droit de vote de l'actionnaire§Un coupon fixe achète moins quand les prix montent.
`,
'7.2': String.raw`
Que représente une action ?§Une part du capital d'une société§Une créance à échéance fixe§Un droit sur les impôts de l'émetteur§L'actionnaire est associé, avec les risques et droits correspondants.
Le versement d'un dividende est-il garanti à un actionnaire ordinaire ?§Non, il dépend des résultats et de l'assemblée§Oui, chaque année au même montant§Oui, chaque année, pour un montant fixé dans les statuts de la société§L'assemblée générale décide.
Comment calcule-t-on le PER ?§Cours divisé par bénéfice par action§Dividende divisé par cours§Capitalisation divisée par chiffre d'affaires§Il indique combien d'années de bénéfices le cours représente.
Une action à 80 € verse 2,40 € de dividende. Son rendement est de :§3 %§2,4 %§33 %§2,40 / 80 = 3 %.
Une action cote 45 € pour un bénéfice par action de 3 €. Son PER est de :§15§135§0,067§45 / 3 = 15.
Le droit préférentiel de souscription permet :§de souscrire en priorité à une augmentation de capital§de toucher le dividende avant les autres§de percevoir le dividende en priorité sur les autres actionnaires ordinaires§Il protège l'actionnaire contre la dilution.
Au détachement du dividende, toutes choses égales, le cours :§baisse d'environ le montant du dividende§monte du double du dividende§reste forcément inchangé, car il est fixé par l'assemblée§La valeur sort de l'entreprise vers l'actionnaire.
Le droit de vote double peut être acquis après :§2 ans d'inscription au nominatif§1 mois de détention au porteur§10 ans de détention§Dans les sociétés cotées il est de droit sauf statuts contraires.
Au nominatif pur, les titres sont inscrits :§dans les registres tenus pour l'émetteur§chez un courtier sans que l'émetteur vous connaisse§à l'AMF§L'émetteur connaît directement son actionnaire.
En cas de liquidation, l'actionnaire est remboursé :§après tous les créanciers§avant les obligataires§en même temps que les salariés§Il porte le risque en dernier.
`,
'7.3': String.raw`
Quand les taux d'intérêt montent, le prix d'une obligation à taux fixe existante :§baisse§monte§ne bouge jamais§Son coupon devient moins attractif que les nouvelles émissions.
Qu'est-ce que la sensibilité d'une obligation ?§La variation de son prix pour une variation des taux§Sa probabilité de défaut annuelle§La probabilité annuelle que son émetteur fasse défaut sur ses paiements§Une sensibilité de 5 signifie environ −5 % pour +1 point de taux.
Une obligation de sensibilité 6 : les taux montent de 0,5 point. Son prix varie d'environ :§−3 %§+3 %§−12 %§−6 × 0,5 = −3 %.
Que désigne la notation « investment grade » ?§BBB− ou mieux§B ou mieux§AAA uniquement§En dessous, on parle de haut rendement, plus risqué.
Qu'est-ce que le coupon couru ?§La part d'intérêt acquise depuis le dernier coupon§Le coupon non payé par un émetteur en défaut§Une commission du dépositaire§L'acheteur le verse au vendeur.
Qu'est-ce que le taux de rendement actuariel ?§Le taux qui égalise le prix et les flux futurs actualisés§Le coupon divisé par le nominal§Le coupon annuel divisé par le nominal, sans tenir compte du prix payé à l'achat§Il tient compte du prix payé et de la durée restante.
Une obligation émise à 100 avec un coupon de 4 % cote 80. Son rendement courant est de :§5 %§4 %§3,2 %§4 / 80 = 5 %.
L'OAT est une obligation émise par :§l'État français§les entreprises du CAC 40§la Banque centrale européenne§Obligation assimilable du Trésor, gérée par l'Agence France Trésor.
Une obligation zéro-coupon :§ne verse aucun intérêt avant l'échéance§n'est jamais remboursée§verse un coupon chaque trimestre§Elle est émise en dessous de son prix de remboursement.
Par rapport à l'actionnaire, l'obligataire :§est un créancier prioritaire§vote à l'assemblée générale ordinaire§partage les bénéfices sans limite§Son revenu est fixé par le contrat d'émission.
`,
'7.4': String.raw`
Qu'est-ce que l'€STR ?§Le taux au jour le jour de la zone euro, calculé par la BCE§Le taux des obligations d'État à dix ans§Le taux moyen des obligations de l'État français émises à dix ans, fixé par l'AFT§Il a remplacé l'Eonia.
Pour quelles durées l'Euribor est-il publié ?§D'une semaine à douze mois§De deux à trente ans§Au jour le jour uniquement§C'est un taux interbancaire à terme.
Un NEU CP a une durée initiale :§d'un an au plus§d'au moins cinq ans§illimitée§Au-delà d'un an, on parle de NEU MTN.
Les BTF sont :§des bons du Trésor à court terme§des obligations d'entreprise à long terme§des parts de fonds immobiliers§Émis par l'État français pour un an au plus.
Quel est le montant unitaire minimal d'un titre de créance négociable comme le NEU CP ?§150 000 €§100 €§10 millions d'euros§Ces titres visent surtout des investisseurs institutionnels.
Les instruments du marché monétaire sont en général :§peu volatils mais pas sans risque§garantis contre tout défaut§plus risqués que les actions§L'émetteur peut faire défaut et les taux peuvent être négatifs.
À quoi sert principalement le marché monétaire ?§À placer et emprunter à court terme§À lever du capital permanent§À échanger des matières premières§Il gère la trésorerie des banques, entreprises et États.
`,
'7.5': String.raw`
Que permet une obligation convertible à son porteur ?§La convertir en actions de l'émetteur§La transformer en dépôt garanti§Exiger un coupon plus élevé à tout moment§Il profite de la hausse de l'action tout en gardant le plancher obligataire.
Un bon de souscription d'actions donne :§le droit de souscrire à un prix fixé§l'obligation d'acheter au cours du jour§un dividende garanti§C'est une forme d'option sur des actions à émettre.
Une ORA est remboursée :§en actions§en espèces au choix du porteur§en or§Le porteur supporte le risque de l'action à terme.
Un titre subordonné est remboursé :§après les créanciers ordinaires§avant tous les autres créanciers§avant les salariés§Son rendement plus élevé rémunère ce rang.
Que peut-il arriver à un CoCo bancaire si les fonds propres passent sous un seuil ?§Conversion en actions ou dépréciation§Remboursement anticipé garanti§Doublement du coupon§C'est un instrument d'absorption des pertes.
Une OCEANE peut être convertie :§en actions nouvelles ou existantes§en obligations d'État§en obligations assimilables du Trésor§Obligation à option de conversion ou d'échange.
Toutes choses égales, le coupon d'une convertible par rapport à une obligation classique est :§plus faible§plus élevé§identique par obligation légale§Le droit de conversion a une valeur, payée par un coupon réduit.
`,
'7.6': String.raw`
Sur un contrat d'assurance-vie en unités de compte, l'assureur garantit :§le nombre d'unités, pas leur valeur§le capital investi, net des frais sur versement§un rendement annuel§Le risque de perte est supporté par le souscripteur.
Le fonds en euros d'une assurance-vie se caractérise par :§une garantie du capital par l'assureur§une cotation en continu§une exposition entière aux actions§Le rendement varie mais le capital est garanti, frais de gestion déduits selon le contrat.
Un rachat sur un contrat d'assurance-vie est :§possible à tout moment§interdit avant huit ans§réservé au bénéficiaire désigné§La fiscalité dépend de l'ancienneté, pas la disponibilité.
Les parts sociales d'une banque coopérative :§ne sont pas cotées et ont une valeur nominale§se revendent librement en bourse§sont couvertes par la garantie des dépôts§Leur remboursement est encadré et non garanti.
Un compte à terme :§bloque une somme pour une durée à un taux convenu§donne un droit de vote dans la banque§confère un droit de vote aux assemblées générales de la banque§Il entre dans la garantie des dépôts.
Dans une titrisation, la tranche la plus exposée aux premières pertes est :§la tranche equity§la tranche senior§toutes à égalité§Elle offre en contrepartie le rendement le plus élevé.
Le véhicule de titrisation de droit français est notamment :§le fonds commun de titrisation§la société anonyme cotée§le plan d'épargne en actions§Il achète les créances et émet des parts.
La clause bénéficiaire d'une assurance-vie sert à :§désigner qui reçoit le capital au décès§choisir la banque dépositaire§fixer le taux du fonds en euros§Elle doit être tenue à jour.
`,
'7.7': String.raw`
Qu'est-ce qui distingue une option d'un future ?§Elle donne un droit sans obligation à l'acheteur§Elle n'a jamais d'échéance§Elle ne peut porter que sur des actions§L'acheteur paie une prime et peut renoncer.
La perte maximale de l'acheteur d'un call est :§la prime payée§illimitée§égale au strike§Le vendeur, lui, peut perdre bien davantage.
Qu'est-ce qu'un swap de taux ?§Un échange de flux d'intérêts§Un prêt garanti par l'État§Une action à dividende fixe§Typiquement taux fixe contre taux variable.
Un produit structuré à capital protégé sous condition :§peut entraîner une perte si la condition n'est pas remplie§ne peut jamais faire perdre d'argent§ne peut pas faire perdre d'argent tant que l'investisseur le garde à l'échéance§La barrière et l'émetteur doivent être examinés.
Quel risque spécifique porte le détenteur d'un produit structuré émis par une banque ?§La défaillance de l'émetteur§L'obligation de livrer des matières premières§Des appels de marge quotidiens§Le produit est le plus souvent une créance sur l'émetteur.
Un contrat à terme négocié de gré à gré s'appelle :§un forward§un future§un warrant§Il est sur mesure et porte un risque de contrepartie.
L'effet de levier signifie que :§gains et pertes sont amplifiés par rapport à la mise§le capital est toujours garanti§le capital investi est protégé tandis que seuls les gains sont démultipliés§Une faible variation du sous-jacent pèse lourd.
`,
'7.8': String.raw`
Comment calcule-t-on la valeur liquidative d'un fonds ?§Actif net divisé par le nombre de parts§Dernier cours de bourse de la société de gestion§Somme des souscriptions de la journée§L'actif net est l'actif diminué des dettes.
Souscrire à cours inconnu signifie :§passer l'ordre avant de connaître la valeur appliquée§passer un ordre au prix de la veille, connu et garanti au moment de la saisie§acheter au prix de la veille connu§Cela évite de profiter d'informations déjà connues.
Un ordre reçu après l'heure limite est exécuté :§sur la valeur liquidative suivante§sur la valeur de la veille§au choix du client§C'est le principe du cut-off.
Un fonds a 50 M€ d'actifs, 2 M€ de dettes et 400 000 parts. Sa valeur liquidative est de :§120 €§125 €§130 €§(50 − 2) M€ / 400 000 = 120 €.
À quoi sert le swing pricing ?§Faire supporter les coûts de transaction aux entrants ou sortants§Garantir une valeur liquidative constante§Garantir aux porteurs une valeur liquidative constante d'un jour à l'autre§Il protège les porteurs qui restent.
Qu'est-ce qu'une gate ?§Un plafonnement temporaire des rachats§Une commission de souscription§Une garantie de liquidité quotidienne§Elle étale les rachats quand le marché est tendu.
Qui est responsable de la valorisation correcte des actifs d'un fonds ?§La société de gestion§Le porteur de parts§Le commercialisateur§Le dépositaire et le commissaire aux comptes contrôlent.
`,
'7.9': String.raw`
Que doit obtenir une offre d'intermédiation en biens divers avant d'être commercialisée ?§Un numéro d'enregistrement de l'AMF§Un agrément bancaire de la BCE§Une cotation sur Euronext§Sans enregistrement, l'offre est illégale.
L'enregistrement par l'AMF d'une offre en biens divers signifie-t-il que le rendement est garanti ?§Non§Oui, sur cinq ans§Oui, jusqu'à 70 000 €§Il porte sur le respect d'exigences d'information et d'organisation.
Quel exemple peut relever des biens divers ?§Un placement en vins avec gestion et reprise proposées§Une action cotée détenue en PEA§Une action cotée sur Euronext et conservée dans un plan d'épargne en actions§Le bien est tangible mais le montage est un investissement.
Quelle loi a élargi le régime aux offres qui promettent un rendement ?§La loi Sapin 2§La loi Pacte§La loi Lemaire§L'objectif est de couvrir les montages atypiques.
Avant de souscrire une offre en biens divers, l'épargnant doit recevoir :§un document d'information§une carte de démarchage à son nom§un prospectus visé par la BCE§Les risques et conditions y sont décrits.
Un placement atypique promettant 12 % garantis sans risque doit :§éveiller une forte méfiance§être privilégié avant sa fermeture§être considéré comme couvert par le FGDR§Rendement élevé garanti et absence de risque sont incompatibles.
Qui consulter pour vérifier qu'une offre en biens divers est enregistrée ?§La liste publiée par l'AMF§Le registre des brevets§Le site du vendeur seulement§L'AMF publie aussi des mises en garde.
`,
'7.10': String.raw`
Quel règlement européen encadre les marchés de crypto-actifs ?§MiCA§EMIR§SFDR§Markets in Crypto-Assets.
Comment MiCA appelle-t-il un jeton stable adossé à une seule monnaie officielle ?§Jeton de monnaie électronique (EMT)§Jeton utilitaire§Jeton se référant à des actifs (ART)§L'ART se réfère à un panier ou à d'autres actifs.
Qui délivre en France l'agrément de prestataire de services sur crypto-actifs ?§L'AMF§L'ORIAS§La Banque centrale européenne§L'ACPR intervient pour les jetons stables et l'avis sur certains dossiers.
Quel document accompagne en principe une offre au public de crypto-actifs sous MiCA ?§Un livre blanc§Un DICI§Une note de crédit§Il décrit l'émetteur, le projet et les risques.
Les crypto-actifs détenus chez un PSCA sont-ils couverts par la garantie des dépôts ?§Non§Oui, à 100 000 €§Oui, à 70 000 €§Ni garantie des dépôts ni garantie des titres.
Un jeton qui constitue un instrument financier relève :§de la réglementation des marchés d'instruments financiers§uniquement de MiCA§uniquement du règlement MiCA, comme tout jeton inscrit sur une blockchain§La qualification d'instrument financier l'emporte.
Depuis quand la période transitoire des anciens prestataires français (PSAN) est-elle terminée ?§Le 1er juillet 2026§Le 1er janvier 2035§Le 30 juin 2024§Sans agrément MiCA, ils ne peuvent plus servir les clients.
Lequel est un risque propre à la détention directe de crypto-actifs ?§La perte des clés d'accès§La suspension du droit de vote double§Le détachement d'un coupon couru§Sans la clé, les actifs sont en pratique irrécupérables.
`,
'8.1': String.raw`
Quel est le rôle du dépositaire d'un fonds ?§Conserver les actifs et contrôler la régularité des décisions§Choisir les valeurs achetées par le fonds§Choisir les valeurs achetées par le fonds et les revendre au meilleur moment§Il est indépendant de la société de gestion.
Qui certifie les comptes d'un OPC ?§Le commissaire aux comptes§Le dépositaire central§Le distributeur§Il vérifie la sincérité des comptes annuels.
La société de gestion doit agir :§dans l'intérêt exclusif des porteurs§dans l'intérêt de son actionnaire d'abord§selon les consignes du distributeur§C'est son obligation fondamentale.
Qui décide des investissements d'un fonds ?§La société de gestion§Le dépositaire§Le commissaire aux comptes§Dans le cadre du prospectus.
Le centralisateur des ordres d'un fonds :§collecte les souscriptions et rachats§fixe la politique d'investissement§note les obligations§La fonction est souvent assurée par le dépositaire.
Un gérant sous mandat gère :§le portefeuille propre d'un client§un fonds ouvert à tous§les réserves de la banque centrale§Le mandat fixe objectifs et limites.
`,
'8.2.1': String.raw`
Qu'est-ce que la gestion collective ?§Gérer l'argent de plusieurs investisseurs dans un même fonds§Gérer un compte individuel sur instruction du client§Gérer la trésorerie d'une seule entreprise§Chaque porteur détient des parts.
Le principe de répartition des risques impose :§de diversifier les actifs§d'investir dans un seul émetteur fiable§de ne détenir que des liquidités§Des limites par émetteur sont fixées.
Un fonds ouvert doit en principe :§racheter les parts à la demande des porteurs§bloquer les sommes pendant dix ans§bloquer les sommes souscrites pendant une durée minimale de dix ans§Des mécanismes exceptionnels peuvent limiter les rachats.
La gestion sous mandat se caractérise par :§une délégation écrite donnée par le client§des parts de copropriété§des parts de copropriété émises au profit d'un grand nombre d'investisseurs§Le client confie les décisions au gestionnaire.
L'égalité de traitement des porteurs signifie :§qu'aucun porteur n'est avantagé au détriment des autres§que tous paient le même montant total§que tous les porteurs détiennent le même nombre de parts au même moment§Valorisation et rachats s'appliquent de la même façon.
Qu'est-ce que la valeur d'une part détenue dans un fonds ?§La valeur liquidative§Le nominal fixé à la création§Le cours de la société de gestion§Elle évolue avec les actifs du fonds.
`,
'8.2.2': String.raw`
Comment se calcule le ratio de Sharpe ?§Rendement excédentaire divisé par la volatilité§Rendement annuel moyen divisé par le total des frais prélevés par le fonds§Volatilité divisée par le bêta§Il mesure le rendement obtenu par unité de risque total.
Que mesure la tracking error ?§La volatilité de l'écart avec l'indice de référence§La perte maximale subie par le fonds entre un plus haut et un plus bas§Le nombre de titres en portefeuille§Faible pour un fonds indiciel, élevée pour une gestion très active.
Un fonds rend 8 %, le taux sans risque est de 2 %, la volatilité de 12 %. Son ratio de Sharpe est de :§0,5§0,67§4§(8 − 2) / 12 = 0,5.
Que désigne l'alpha d'un fonds ?§Le rendement non expliqué par le risque de marché§La sensibilité aux mouvements de l'indice§Le niveau des frais de gestion§La sensibilité au marché est le bêta.
Un bêta de 1,2 signifie que le fonds :§amplifie en moyenne les mouvements du marché§rapporte 1,2 % de plus chaque année§est moins risqué que l'indice§+1 % pour l'indice donne environ +1,2 %.
À quoi sert un indice de référence ?§À situer la performance du fonds§À garantir un rendement minimal§À fixer l'impôt du porteur§Il est annoncé à l'avance dans la documentation.
Le ratio de Sortino se distingue du Sharpe car il :§ne retient que la volatilité à la baisse§ignore le taux sans risque§ne tient aucun compte du taux sans risque dans son calcul§Les écarts favorables ne sont pas pénalisés.
Pour comparer deux fonds honnêtement, on compare :§la même période et des performances nettes de frais§le meilleur mois de chacun§la performance brute de l'un à la nette de l'autre§Le risque pris doit aussi être regardé.
`,
'8.4': String.raw`
Quelle directive encadre les fonds grand public à passeport européen ?§UCITS (OPCVM)§AIFM§Solvabilité 2§Les OPCVM sont soumis à des règles de diversification et de liquidité.
Que vise la directive AIFM ?§Les gestionnaires de fonds alternatifs§Les seuls fonds monétaires à valeur liquidative constante§Les compagnies d'assurance§Elle encadre levier, reporting et dépositaire.
Selon la règle 5/10/40 d'un OPCVM, quelle est la limite ordinaire par émetteur ?§10 % de l'actif§40 % de l'actif§50 % de l'actif§Et les lignes de plus de 5 % ne dépassent pas 40 % au total.
Quelle est la somme maximale des lignes dépassant 5 % dans un OPCVM ?§40 %§100 %§10 %§D'où le nom de règle 5/10/40.
Une société de gestion qui délègue la gestion financière :§reste responsable envers les porteurs§n'a plus aucune obligation§transfère son agrément au délégataire§Elle choisit et contrôle le délégataire.
La délégation ne doit pas faire de la société de gestion :§une coquille vide§une société cotée§une filiale bancaire§Elle doit conserver des moyens et des compétences suffisants.
Quel texte encadre spécifiquement les fonds monétaires européens ?§Le règlement MMF§Le règlement MAR§La directive Prospectus§Il fixe des règles de liquidité et de maturité.
La directive UCITS impose à un fonds :§un dépositaire unique§une garantie de capital§une cotation en bourse§La fonction de dépositaire est obligatoire.
`,
'8.5': String.raw`
Qu'est-ce qu'un FCP ?§Une copropriété d'instruments sans personnalité morale§Une société anonyme dont on est actionnaire§Une société anonyme à capital variable dont le porteur est actionnaire§La SICAV, elle, est une société.
Le porteur d'une SICAV est :§actionnaire§créancier de la banque§copropriétaire sans droit de vote§Il peut voter en assemblée.
Qu'est-ce qu'un ETF ?§Un fonds coté qui réplique généralement un indice§Un fonds fermé réservé aux professionnels§Une obligation d'État indexée§Il se négocie en séance comme une action.
Une réplication synthétique d'ETF repose sur :§un contrat d'échange avec une contrepartie§l'achat de tous les titres de l'indice§la garantie de l'AMF§Elle ajoute un risque de contrepartie, encadré.
Dans quoi une SCPI investit-elle principalement ?§L'immobilier locatif§Les actions technologiques§Les matières premières§La liquidité des parts n'est pas garantie.
Les fonds professionnels spécialisés sont destinés :§à des investisseurs avertis§à tout épargnant sans condition§aux seuls mineurs§Leurs règles d'investissement sont plus souples.
Un FCPE sert à :§recevoir l'épargne salariale§financer la dette de l'État§couvrir un risque de change§Participation, intéressement et plans d'épargne d'entreprise.
Un FCPI investit notamment dans :§des entreprises innovantes non cotées§des bons du Trésor et des titres d'État européens§des immeubles de bureaux§La durée de blocage est longue et le risque élevé.
Qu'est-ce qu'un ELTIF ?§Un fonds européen d'investissement de long terme§Un indice de taux à court terme§Un indice européen qui suit les taux d'intérêt à long terme des États membres§Il finance des actifs peu liquides, y compris pour des particuliers sous conditions.
`,
'8.6': String.raw`
Quel est le but d'une gestion passive ?§Répliquer un indice à coût réduit§Battre le marché par la sélection de titres§Éviter toute variation de valeur§Elle n'élimine pas le risque de marché.
La gestion active cherche à :§faire mieux que la référence§reproduire exactement l'indice§garantir le capital§Elle suppose des choix et des coûts plus élevés.
Une gestion thématique se caractérise par :§une concentration sur une tendance ou un secteur§une diversification sur tous les actifs§l'absence d'actions§Elle est souvent moins diversifiée et plus volatile.
Un fonds long/short :§prend des positions à l'achat et à la vente§n'achète que des obligations d'État§garantit un rendement fixe§C'est une stratégie de gestion alternative.
Le style « value » privilégie :§les titres jugés décotés§les sociétés à la croissance la plus forte§les titres les plus échangés§Le style « growth » paie la croissance.
Le smart beta consiste à :§pondérer un indice selon d'autres règles que la capitalisation§supprimer tout risque de marché§supprimer le risque de marché en pondérant tous les titres à parts égales§Faible volatilité, valeur ou qualité par exemple.
`,
'8.7': String.raw`
Que désignent les lettres ESG ?§Environnement, social et gouvernance§Épargne, sécurité et garantie§Europe, stabilité et croissance§Ce sont les trois familles de critères extra-financiers.
L'approche « best-in-class » consiste à :§retenir les mieux notés de chaque secteur§exclure tous les secteurs polluants§investir seulement dans les énergies renouvelables§Aucun secteur n'est écarté par principe.
L'approche « best-effort » privilégie les émetteurs :§dont les pratiques progressent le plus§les mieux notés dans l'absolu§les plus capitalisés§Elle récompense la trajectoire.
Qu'est-ce que l'investissement à impact ?§Viser un effet positif mesurable en plus du rendement§Investir sans se soucier du rendement ni de la mesure§Vendre à découvert les titres controversés§L'intention et la mesure de l'impact le distinguent.
Quel règlement impose aux acteurs financiers des publications sur la durabilité de leurs produits ?§SFDR§EMIR§MiCA§Il s'applique depuis mars 2021.
Au sens de SFDR, un fonds « article 9 » :§a un objectif d'investissement durable§ignore tout critère de durabilité§est labellisé par l'AMF§L'article 8 promeut des caractéristiques sans en faire l'objectif.
Un fonds « article 8 » :§promeut des caractéristiques environnementales ou sociales§poursuit exclusivement un objectif durable§poursuit exclusivement un objectif d'investissement durable, comme l'article 9§C'est un régime de transparence, pas un label.
Combien d'objectifs environnementaux compte la Taxonomie européenne ?§Six§Trois§Dix-sept§Atténuation, adaptation, eau, économie circulaire, pollution et biodiversité.
Que signifie le principe DNSH ?§Ne pas causer de préjudice important aux autres objectifs§Ne pas publier de données non vérifiées§Ne pas publier de données environnementales qui n'ont pas été auditées au préalable§« Do No Significant Harm ».
Pour être alignée à la Taxonomie, une activité doit notamment :§contribuer substantiellement à un des objectifs§être exercée par une société cotée§être exercée par une société cotée publiant un rapport de durabilité§Avec le DNSH, les garanties minimales et les critères techniques.
Qu'impose la directive CSRD ?§Un reporting de durabilité normalisé§Une taxe sur les émissions de carbone§Un quota de fonds verts par banque§Les informations suivent les normes européennes ESRS et sont auditées.
La « double matérialité » signifie que l'entreprise décrit :§ses effets sur l'environnement et ceux qu'elle subit§ses résultats en euros et en dollars§ses résultats financiers et sa trésorerie, présentés sur deux exercices§Impacts sur la société d'un côté, risques financiers de l'autre.
Qu'est-ce que le greenwashing ?§Présenter une offre comme plus durable qu'elle ne l'est§Financer la dépollution d'un site industriel§Financer la dépollution d'anciens sites industriels par des obligations§L'AMF y porte une attention particulière.
Qu'appelle-t-on risque de transition ?§Le risque lié au passage à une économie bas carbone§Le risque de dégâts causés par une inondation§Le risque d'un changement de teneur de compte§Réglementation, technologie et demande peuvent dévaloriser des actifs.
Une sécheresse qui détruit la production d'un émetteur illustre :§un risque physique§un risque de transition§un risque de modèle§Les événements climatiques directs sont des risques physiques.
Qui porte le label ISR en France ?§Les pouvoirs publics, avec certification par des organismes§Chaque société de gestion pour elle-même§Chaque société de gestion, qui se l'attribue après un audit de son choix§Son référentiel a été renforcé en 2024.
Que met en avant le label Greenfin ?§La transition écologique, avec exclusion des fossiles§La finance solidaire, par le soutien d'associations et d'entreprises non cotées§Les fonds monétaires en devises§Il cible des activités contribuant à la transition écologique.
Que caractérise le label Finansol ?§L'épargne solidaire§L'épargne carbone§L'épargne garantie par l'État§Il signale des placements finançant des activités à utilité sociale.
Depuis 2022, lors d'un conseil, les préférences de durabilité du client :§sont recueillies dans le test d'adéquation§sont facultatives à demander§remplacent l'analyse de sa situation financière§Elles viennent après les objectifs financiers.
Que sont les obligations vertes ?§Des obligations finançant des projets environnementaux§Des actions émises par des entreprises du secteur agricole ou forestier§Des parts de fonds à capital garanti§Le risque de crédit reste celui de l'émetteur.
Que prévoit le standard européen des obligations vertes (EuGB) ?§Des fonds alignés sur la Taxonomie et un vérificateur enregistré§Une garantie de remboursement par l'Union§Une garantie de remboursement du capital apportée par le budget de l'Union§L'usage du label est volontaire, avec une marge de flexibilité de 15 %.
Qu'est-ce que le devoir de vigilance ?§Prévenir les atteintes graves dans sa chaîne d'activité§Surveiller les cours de ses actions chaque jour§Déclarer les soupçons de blanchiment§Droits humains et environnement, filiales et fournisseurs compris.
Quelle loi française a instauré un devoir de vigilance pour les grandes entreprises ?§La loi du 27 mars 2017§La loi de sécurité financière de 2003§La loi Hamon de 2014§La directive européenne CS3D généralise cette logique.
Que sont les « principales incidences négatives » (PAI) de SFDR ?§Les effets néfastes des investissements sur la durabilité§Les pertes financières maximales qu'un fonds peut subir en scénario de crise§Les sanctions reçues par la société de gestion§Émissions, biodiversité ou droits humains par exemple.
L'exclusion normative consiste à écarter les émetteurs :§qui violent des normes ou conventions internationales§dont la valorisation boursière est jugée excessive au regard de leur secteur§qui ne versent pas de dividende§L'exclusion sectorielle vise, elle, des activités entières.
L'engagement actionnarial consiste à :§dialoguer et voter pour faire évoluer l'entreprise§vendre systématiquement au premier incident§garantir un dividende aux porteurs§Il inclut le dépôt de résolutions.
Quel accord fixe l'objectif de contenir le réchauffement bien en dessous de 2 °C ?§L'accord de Paris§Le protocole de Montréal§L'accord de Bâle§Adopté en 2015, il vise aussi à poursuivre l'effort vers 1,5 °C.
Qu'est-ce qu'un actif échoué ?§Un actif qui perd sa valeur avant la fin de sa durée prévue§Un titre suspendu pour une journée§Un titre dont la cotation est suspendue le temps d'une annonce importante§Typiquement des réserves fossiles devenues inexploitables.
Un fonds solidaire dit « 90/10 » investit :§une petite part dans des entreprises solidaires§90 % dans des associations§10 % seulement en actions cotées et le reste en or§La part solidaire est de l'ordre de 5 à 10 %.
SFDR « article 8 » est-il un label de qualité ?§Non, c'est une catégorie d'obligations de transparence§Oui, attribué par l'ESMA§Oui, c'est un label attribué par l'ESMA et renouvelé tous les trois ans§Le présenter comme un label peut induire en erreur.
Quels sont les « investissements durables » au sens de SFDR ?§Contribuant à un objectif sans nuire aux autres, avec bonne gouvernance§Tous les titres détenus plus de cinq ans§Tous les titres conservés plus de cinq ans par un fonds classé article 6§La définition figure à l'article 2 du règlement.
Que sont les normes ESRS ?§Les standards du reporting de durabilité sous CSRD§Des indices boursiers composés d'entreprises jugées responsables§Des règles de fonds propres bancaires§Elles précisent les informations à publier.
La gouvernance, dans l'analyse ESG, examine par exemple :§l'indépendance du conseil et la rémunération des dirigeants§la consommation d'eau des usines et les émissions de leurs principaux fournisseurs§l'accidentologie sur les chantiers§L'eau relève de l'environnement, les accidents du social.
Lequel est un critère social ?§La santé et la sécurité au travail§Les émissions de gaz à effet de serre§La structure du conseil d'administration§Emploi, droits humains, dialogue social en relèvent aussi.
Les agences de notation ESG dans l'Union :§sont désormais soumises à un cadre supervisé par l'ESMA§sont désormais interdites, seules les notes de crédit restant autorisées§donnent toutes la même note§Un règlement de 2024 les encadre ; les méthodes restent différentes.
Deux agences donnent des notes ESG très différentes à la même société. C'est :§possible, car leurs méthodes diffèrent§impossible selon la loi§la preuve d'une manipulation de marché§Critères, pondérations et données varient.
Quelle loi française impose aux investisseurs de publier leur prise en compte du climat et de la biodiversité ?§L'article 29 de la loi énergie-climat§La loi de sécurité financière§La loi Lagarde§Il complète SFDR au niveau français.
Que doit faire une société de gestion qui emploie « durable » dans le nom d'un fonds ?§Respecter des seuils d'investissement et des exclusions§Obtenir une garantie de rendement de l'ESMA§Obtenir de l'ESMA une autorisation préalable garantissant le rendement§Les orientations de l'ESMA sur les noms de fonds fixent notamment un seuil de 80 %.
La démarche d'intégration ESG consiste à :§inclure ces critères dans l'analyse financière§remplacer l'analyse financière§ne regarder que les controverses passées§Elle ne suppose pas d'exclusion automatique.
`,
};
