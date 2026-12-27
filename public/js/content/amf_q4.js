// Questions AMF, thèmes 9 à 12. Une par ligne : question§bonne réponse§leurre§leurre§explication
export const AMF_Q4 = {
'9.1': String.raw`
Qu'est-ce qu'Euronext Growth Paris ?§Un système multilatéral de négociation§Un marché réglementé au sens de MIF 2§Une chambre de compensation§Les règles y sont allégées par rapport à Euronext Paris.
Quel lieu d'exécution n'accepte pas les actions ?§L'OTF§Le marché réglementé§Le MTF§L'OTF est réservé aux instruments hors actions.
Qu'est-ce qu'un internalisateur systématique ?§Un prestataire qui exécute face à son propre compte de façon organisée§Un marché réglementé géré par l'État§Un marché réglementé dont l'État fixe lui-même les prix d'achat et de vente affichés§Il affiche des prix et traite hors plateforme.
Qui gère un marché réglementé ?§Une entreprise de marché§Une société de gestion§Le dépositaire central§En France, Euronext Paris, sous le contrôle de l'AMF.
Une transaction conclue directement entre deux banques hors plateforme est :§de gré à gré§exécutée sur un MTF§compensée d'office par Euroclear§On parle aussi d'OTC.
Les limites de position concernent principalement :§les dérivés sur matières premières§les livrets d'épargne§les obligations d'État à court terme§Elles préviennent les positions dominantes.
La différence principale d'un OTF avec un MTF est que son opérateur :§dispose d'une marge de discrétion dans l'exécution§ne publie jamais aucun prix§ne publie jamais aucun prix avant ni après l'exécution des transactions§Le MTF applique des règles non discrétionnaires.
`,
'9.2': String.raw`
Que garantit un ordre à cours limité ?§Un prix maximal à l'achat ou minimal à la vente§Une exécution immédiate et complète§Un cours identique à celui de la veille§L'exécution n'est pas assurée.
Quel est l'inconvénient d'un ordre au marché ?§Le prix d'exécution n'est pas maîtrisé§Il n'est jamais exécuté§Il expire au bout d'une minute§Il est prioritaire mais peut être exécuté loin du dernier cours.
Selon quelle priorité les ordres sont-ils servis ?§Prix d'abord, puis heure d'arrivée§Taille d'abord, puis nom du courtier§Heure d'arrivée seulement§Le carnet classe les meilleures limites en premier.
À quelle heure a lieu le fixing d'ouverture des actions cotées en continu à Paris ?§9 h§8 h§10 h§La préouverture permet d'accumuler les ordres avant.
À quelle heure se termine la séance en continu à Paris ?§17 h 30§16 h§20 h§Le fixing de clôture suit à 17 h 35.
Quand a lieu le fixing de clôture ?§17 h 35§17 h§18 h 30§Puis on peut traiter au dernier cours jusqu'à 17 h 40.
Au fixing, le prix retenu est celui qui :§maximise les quantités échangées§avantage les plus gros ordres§correspond au dernier ordre saisi§Un prix unique s'applique à toutes les transactions.
Un ordre à seuil de déclenchement à la vente sert souvent à :§limiter une perte§garantir un gain certain§bloquer le cours§Une fois le seuil atteint il devient un ordre au marché, au prix non garanti.
L'ordre à plage de déclenchement diffère de l'ordre à seuil car il :§fixe aussi une limite après déclenchement§ne comporte aucun seuil et s'exécute dès sa saisie§est réservé aux obligations§Il protège du prix mais risque de ne pas être exécuté.
Qu'est-ce qu'un ordre à la meilleure limite ?§Il prend comme limite le meilleur prix opposé disponible§Il n'est exécuté qu'au plus haut de l'année§Il fixe une limite cinq pour cent sous le cours§Le solde non servi reste au carnet à ce cours.
Un investisseur place un achat limité à 50 € alors que le titre cote 52 €. Son ordre :§attend au carnet que le prix descende§est exécuté immédiatement au cours de 52 €§est annulé automatiquement§Il ne peut pas payer plus de 50 €.
Que se passe-t-il lors d'une réservation de cours ?§La cotation est interrompue avant une reprise par fixing§Les ordres de tous les clients sont annulés§Tous les ordres en attente sont annulés et la société est retirée de la cote§Elle évite des écarts désordonnés.
Carnet : vendeurs à 20,10 € (100 titres) et 20,20 € (300). Un achat au marché de 200 titres est exécuté :§100 à 20,10 € puis 100 à 20,20 €§200 titres à 20,20 € en une fois§200 à 20,20 €§L'ordre consomme le carnet du meilleur prix vers les suivants.
Un ordre « à validité jour » :§s'éteint à la fin de la séance s'il n'est pas exécuté§reste automatiquement valable pendant une année entière s'il n'est pas exécuté§ne peut être annulé§D'autres validités permettent de le maintenir plus longtemps.
Pendant la préouverture :§les ordres s'accumulent sans être exécutés§les transactions se font en continu§aucun ordre ne peut être saisi§Ils sont confrontés au fixing.
Deux ordres d'achat à 30 € sont au carnet. Le premier servi est :§le plus ancien§le plus gros§celui du client le plus connu§À prix égal, la priorité est chronologique.
`,
'9.3': String.raw`
La transparence pré-négociation porte sur :§les prix et quantités proposés avant transaction§les comptes annuels des émetteurs§les comptes annuels et semestriels publiés par les émetteurs cotés§Elle aide à la formation des prix.
La transparence post-négociation consiste à publier :§le prix, le volume et l'heure des transactions§les intentions des investisseurs§les intentions d'achat et de vente exprimées par les grands investisseurs§Au plus près du temps réel, avec des différés possibles.
Combien de caractères compte un code LEI ?§20§12§9§Il identifie les personnes morales.
Que désigne le code ISIN ?§Un instrument financier§Un établissement bancaire§Un salarié habilité§Douze caractères, dont les deux premiers indiquent le pays.
Sans code LEI, une société cliente :§ne peut pas voir ses transactions déclarées§ne paie pas de frais§est dispensée de frais de courtage sur toutes ses opérations de marché§Le principe est « pas de LEI, pas de transaction ».
Pourquoi des dérogations à la transparence existent-elles pour les ordres de très grande taille ?§Pour éviter de déplacer le marché contre eux§Pour cacher les opérations illégales§Parce qu'ils ne sont pas exécutés§La publication immédiate pénaliserait l'initiateur.
`,
'9.4': String.raw`
À quoi s'engage un teneur de marché ?§À proposer des prix d'achat et de vente§À garantir la hausse d'un titre§À ne traiter qu'en fin de séance§Il apporte de la liquidité.
Quand les transactions sont-elles déclarées à l'autorité compétente ?§Au plus tard le jour ouvré suivant§Une fois par an, avec les comptes certifiés du prestataire§Sous trois mois§La déclaration réglementaire sert à la surveillance des abus de marché.
Qu'impose-t-on à un système de trading algorithmique ?§Des tests, des contrôles de risque et un arrêt possible§Une exécution limitée à un ordre par jour§Une validation manuelle par un responsable de chaque ordre avant son envoi§L'autorité doit aussi être informée.
L'accès électronique direct permet à un client :§d'envoyer des ordres au marché sous le code d'un membre§de devenir actionnaire de l'entreprise de marché et de voter à son assemblée§de consulter le registre des initiés§Le membre reste responsable de son usage.
Qui est « membre » d'un marché réglementé ?§Un acteur admis à y négocier directement§Tout détenteur d'une action cotée§Tout émetteur de la place§Les particuliers passent par un membre ou un intermédiaire.
Le trading à haute fréquence se caractérise par :§des infrastructures réduisant la latence et un grand débit d'ordres§une détention des titres sur plusieurs années§une détention des titres sur plusieurs années et un très faible nombre d'ordres§Il est soumis à des obligations renforcées.
`,
'9.5': String.raw`
Qu'est-ce qu'un APA ?§Un organisme qui publie des transactions hors plateforme§Un organisme qui conserve les titres des clients pour le compte des plateformes§Un type d'ordre à déclenchement§Dispositif de publication agréé.
Quel est le rôle d'un ARM ?§Transmettre les déclarations de transactions à l'autorité§Fixer les cours de clôture et les diffuser aux agences de données de marché§Conserver les titres des clients§Mécanisme de déclaration agréé.
À quoi doit servir un système consolidé de publication (consolidated tape) ?§Réunir les données de plusieurs lieux d'exécution§Fusionner les bourses en une société§Fusionner les bourses européennes au sein d'une société unique cotée§Il donne une vue d'ensemble des transactions.
Un cours affiché en différé de quinze minutes :§ne doit pas servir à passer un ordre comme s'il était actuel§doit être tenu pour faux, car seul le cours en temps réel est publié officiellement§est réservé aux professionnels§L'horodatage doit être vérifié.
Les données de marché d'une plateforme proviennent :§des ordres et transactions qui s'y déroulent§des rapports annuels des émetteurs§des déclarations fiscales§Elles sont diffusées directement ou par des agences.
Après un certain délai, les données de négociation doivent être :§accessibles gratuitement§supprimées§vendues aux seuls membres§La réglementation prévoit la gratuité après un court différé.
`,
'10.1': String.raw`
Quel est le rôle d'une chambre de compensation ?§S'interposer entre acheteur et vendeur§Conseiller les investisseurs§Fixer les taux d'intérêt§Elle supprime le risque de contrepartie bilatéral et le mutualise.
Comment une chambre de compensation se protège-t-elle ?§Dépôts de garantie, appels de marge et fonds de défaillance§Garantie illimitée de l'État§Par la garantie illimitée de l'État, qui rembourse tout membre défaillant§Ces protections se mobilisent dans un ordre défini.
Quel est le dépositaire central français ?§Euroclear France§LCH§Clearstream Banking Luxembourg§Il tient les comptes d'émission.
Que fait un teneur de compte-conservateur ?§Il inscrit et garde les titres des clients§Il choisit les placements à leur place§Il cote les valeurs§Il doit séparer les avoirs des clients des siens.
Les titres des clients chez un conservateur sont :§séparés de ses avoirs propres§mélangés à son patrimoine§prêtés d'office sans accord§L'utilisation des titres exige l'accord du client.
Un appel de marge correspond à :§un versement demandé pour couvrir les pertes latentes§une commission de courtage§une commission de courtage prélevée en fin de mois sur chaque position ouverte§Il limite l'exposition de la chambre.
`,
'10.2': String.raw`
Quel est le délai actuel de règlement-livraison des actions dans l'Union ?§J+2§J+5§J+0§Le passage à J+1 est prévu en octobre 2027.
À quelle date l'Union doit-elle passer au règlement à J+1 ?§Le 11 octobre 2027§Le 1er janvier 2030§Le 30 juin 2025§La modification de CSDR a été adoptée en 2025.
Que signifie « livraison contre paiement » ?§Les titres ne sont livrés que si les espèces le sont§Les titres sont livrés un mois avant le paiement§Le paiement est facultatif§Cela supprime le risque en principal.
À quoi sert la compensation multilatérale ?§Réduire le nombre et le montant des flux à régler§Augmenter les volumes échangés§Augmenter le nombre de transactions réglées en les découpant en petits lots§Chaque participant règle un solde net.
Quel règlement impose la compensation centrale de certains dérivés de gré à gré ?§EMIR§CSDR§MAR§Il impose aussi la déclaration à un référentiel central.
Que vise le règlement CSDR ?§Les dépositaires centraux et la discipline de règlement§Les agences de notation§Les agences de notation de crédit et la publication de leurs méthodes§Il prévoit des pénalités en cas de suspens.
Un « suspens » désigne :§une transaction non dénouée à la date prévue§une cotation interrompue§une cotation interrompue par la plateforme à la suite d'un écart de cours§Faute de titres ou d'espèces.
`,
'11.1': String.raw`
Quel document une offre au public importante de titres exige-t-elle en principe ?§Un prospectus approuvé§Un livre blanc§Un DIC de trois pages seulement§L'AMF approuve l'information, sans juger l'intérêt du placement.
Depuis juin 2026, sous quel montant total sur 12 mois une offre au public est-elle dispensée de prospectus dans l'Union ?§12 millions d'euros§500 millions d'euros§100 000 euros§Le seuil est passé de 8 à 12 M€.
Une offre réservée à des investisseurs qualifiés :§est dispensée de prospectus§exige un référendum des actionnaires§est interdite§Ils sont censés pouvoir évaluer eux-mêmes.
En dessous de combien de personnes par État une offre échappe-t-elle à l'obligation de prospectus ?§150§1 500§15 000§Le décompte s'entend hors investisseurs qualifiés.
Qu'est-ce que le livre d'ordres (bookbuilding) ?§Le recueil des intentions pour fixer le prix d'émission§La liste des actionnaires actuels§La liste à jour des actionnaires actuels et du nombre de titres de chacun§Il sert au placement auprès des investisseurs.
L'approbation d'un prospectus par l'AMF signifie que :§l'information est complète, cohérente et compréhensible§le titre est un bon placement§le titre est un placement jugé opportun par l'AMF pour les particuliers§L'AMF ne se prononce pas sur l'opportunité.
Lors d'une émission sur le marché primaire, les fonds vont :§à l'émetteur§au dernier détenteur§à la bourse§C'est la différence avec la vente d'un titre existant.
`,
'11.2': String.raw`
À partir de quel seuil le dépôt d'une offre publique est-il obligatoire en France ?§30 % du capital ou des droits de vote§5 % du capital ou des droits de vote détenus§90 % des droits de vote§Ou une progression de plus de 1 % en douze mois entre 30 % et 50 %.
Quel seuil permet le retrait obligatoire ?§90 % du capital et des droits de vote§95 % des seuls droits de vote en assemblée§75 % des droits de vote§Les minoritaires sont indemnisés.
Qu'est-ce qu'une OPE ?§Une offre payée en titres§Une offre payée en espèces§Une offre réservée aux salariés§L'OPA, elle, est payée en espèces.
Après une division du nominal par deux, un actionnaire détient :§deux fois plus d'actions de même valeur totale§deux fois moins d'actions, chacune valant exactement le double qu'auparavant§deux fois plus de capital§Le cours est divisé par deux.
Un actionnaire ne souhaite pas suivre une augmentation de capital avec DPS. Il peut :§vendre ses droits§exiger le remboursement de ses actions§bloquer l'opération seul§La vente compense la dilution.
Entre 30 % et 50 %, quelle augmentation sur 12 mois déclenche une offre obligatoire ?§Plus de 1 %§Plus de 10 %§Plus de 25 %§C'est la règle de l'excès de vitesse.
Une attribution gratuite d'actions augmente-t-elle à elle seule la richesse de l'actionnaire ?§Non, le cours s'ajuste§Oui, du montant des actions reçues§Oui, du double§La valeur de l'entreprise se répartit sur plus d'actions.
Qui contrôle la conformité d'une offre publique en France ?§L'AMF§La CNIL§Le Haut conseil certificateur§Elle examine le projet de note d'information.
`,
'12.1': String.raw`
Quelle égalité fonde le bilan ?§Actif = capitaux propres + dettes§Actif = produits − charges§Trésorerie = résultat net§Les emplois égalent les ressources.
Que retrace le compte de résultat ?§Les produits et les charges d'une période§Le patrimoine à une date§Les seuls mouvements de trésorerie§La différence est le résultat net.
Comment calcule-t-on le ratio de levier courant d'un emprunteur ?§Dette nette divisée par l'EBITDA§Dividende divisé par le cours§Capitaux propres divisés par le chiffre d'affaires§Il indique les années d'excédent nécessaires pour rembourser.
Une société a 300 M€ de dette, 50 M€ de trésorerie et 100 M€ d'EBITDA. Son levier est de :§2,5§3§3,5§(300 − 50) / 100 = 2,5.
Que mesure le ROE ?§La rentabilité des capitaux propres§La liquidité à court terme§Le poids des stocks§Résultat net rapporté aux capitaux propres.
Le besoin en fonds de roulement augmente quand :§les créances clients s'allongent§les fournisseurs accordent plus de délai§les stocks diminuent§Il faut financer le décalage d'encaissement.
Sous quelles normes les groupes cotés de l'Union publient-ils leurs comptes consolidés ?§Les IFRS§Les US GAAP§Le plan comptable des associations§Le règlement européen l'impose depuis 2005.
Une charge d'amortissement :§réduit le résultat sans sortie de trésorerie§fait sortir de la trésorerie chaque mois§augmente le chiffre d'affaires§Elle répartit le coût d'un actif sur sa durée d'usage.
`,
'12.2': String.raw`
Dans quel délai une société cotée publie-t-elle son rapport financier annuel ?§4 mois après la clôture§12 mois après la clôture§15 jours après la clôture§Le rapport semestriel suit dans les 3 mois.
Quel est le premier seuil légal de franchissement à déclarer pour une société cotée sur un marché réglementé ?§5 %§1 %§25 %§Les statuts peuvent prévoir des seuils plus fins.
Dans quel délai un franchissement de seuil est-il déclaré à l'AMF ?§Au plus tard le 4e jour de négociation§Au plus tard trois mois après la clôture de l'exercice§À l'assemblée suivante§La déclaration est aussi adressée à l'émetteur.
Quelle sanction frappe les actions non déclarées au-delà d'un seuil ?§La privation des droits de vote pendant deux ans§La confiscation définitive des titres§La confiscation définitive des titres non déclarés par l'État§Elle vise la fraction excédentaire, jusqu'à deux ans après la régularisation.
Lequel de ces niveaux est un seuil de déclaration ?§2/3 du capital ou des droits de vote§40 % du capital ou des droits de vote détenus§75 % du capital§5, 10, 15, 20, 25, 30, 33,33, 50, 66,66, 90 et 95 %.
La déclaration d'intention porte sur les :§6 mois à venir§5 ans à venir§30 jours passés§Poursuite des achats, prise de contrôle, demande de sièges.
Les franchissements de seuils se déclarent :§à la hausse comme à la baisse§uniquement à la hausse§uniquement en cas d'offre publique§Le marché doit connaître l'évolution de l'actionnariat.
`,
'12.3': String.raw`
Quel est depuis 2026 le taux global du prélèvement forfaitaire unique sur les dividendes ?§31,4 %§25 %§45 %§12,8 % d'impôt sur le revenu et 18,6 % de prélèvements sociaux.
Un contribuable peut-il choisir le barème de l'impôt sur le revenu à la place du PFU ?§Oui, par une option globale sur ses revenus de capitaux§Non, le PFU est toujours obligatoire§Non, le prélèvement forfaitaire est définitif pour tous les revenus de capitaux§L'option ouvre droit à l'abattement de 40 % sur les dividendes.
Après combien d'années les gains d'un PEA sont-ils exonérés d'impôt sur le revenu ?§5 ans§2 ans§12 ans§Les prélèvements sociaux restent dus.
Quel est le plafond de versements d'un PEA classique ?§150 000 €§75 000 €§500 000 €§225 000 € en ajoutant le PEA-PME.
Après 8 ans, quel abattement annuel sur les gains d'assurance-vie pour une personne seule ?§4 600 €§1 525 €§30 500 €§9 200 € pour un couple soumis à imposition commune.
Sur quoi porte l'impôt sur la fortune immobilière ?§Le patrimoine immobilier net au-delà de 1,3 M€§L'ensemble du patrimoine, y compris financier, au-delà de 1,3 M€§Les seuls livrets d'épargne§Les actions détenues en direct n'en relèvent pas en principe.
Quel est le taux de la taxe sur les transactions financières française depuis avril 2025 ?§0,4 %§3 %§0,1 %§Elle vise les achats d'actions de grandes sociétés françaises.
Combien de temps les moins-values sur valeurs mobilières sont-elles reportables ?§10 ans§1 an§Indéfiniment§Elles s'imputent sur des plus-values de même nature.
Un épargnant réalise 1 000 € de plus-value en compte-titres sous PFU. L'imposition totale est d'environ :§314 €§128 €§450 €§1 000 € × 31,4 %.
`,
'12.4': String.raw`
Quel est le taux normal de l'impôt sur les sociétés en France ?§25 %§15 %§33 %§Un taux réduit s'applique à certaines PME sur une partie du bénéfice.
Sous le régime mère-fille, quelle quote-part des dividendes reste imposable ?§5 %§50 %§100 %§La participation doit atteindre 5 % et être conservée deux ans.
Quelle participation minimale ouvre le régime mère-fille ?§5 % du capital§50 % du capital§0,1 % du capital§Avec un engagement de conservation de deux ans.
Une entreprise à l'IS détient des parts d'un OPCVM sans les vendre. En principe :§l'écart de valeur liquidative est imposé chaque année§aucun impôt n'est dû avant la vente§aucun impôt n'est dû tant que les parts n'ont pas été vendues ou rachetées§C'est une différence majeure avec un particulier.
Pour les titres de participation détenus au moins deux ans, la plus-value est :§exonérée sauf une quote-part§imposée à 75 %§soumise aux prélèvements sociaux§La quote-part de frais et charges est de 12 % de la plus-value brute.
Le PFU s'applique-t-il à une société soumise à l'IS ?§Non, ses revenus entrent dans son résultat imposable§Oui, au même taux que les particuliers§Oui, au même taux global que celui qui s'applique aux particuliers résidents§Le PFU concerne les personnes physiques.
`,
};
