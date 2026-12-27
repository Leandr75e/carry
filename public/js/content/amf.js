// Programme de l'examen AMF (annexe 1 de l'instruction DOC-2010-09, version applicable au 1er janvier 2027).
// Numéro de paragraphe, nombre de questions à l'examen, catégorie A ou C. Fiches rédigées pour Carry.
export const AMF_THEMES = [
  { t: 1, nom: 'Cadre institutionnel et réglementaire' },
  { t: 2, nom: 'Déontologie et conformité' },
  { t: 3, nom: 'Sécurité financière' },
  { t: 4, nom: 'Abus de marché' },
  { t: 5, nom: 'Commercialisation et conseil' },
  { t: 6, nom: 'Relations avec les clients' },
  { t: 7, nom: 'Instruments financiers et crypto-actifs' },
  { t: 8, nom: 'Gestion collective et pour compte de tiers' },
  { t: 9, nom: 'Organisation des marchés' },
  { t: 10, nom: 'Post-marché et infrastructures' },
  { t: 11, nom: 'Émissions et opérations sur titres' },
  { t: 12, nom: 'Bases comptables, financières et fiscales' },
];

// [paragraphe, questions à l'examen, catégorie, titre, fiche]
export const AMF_PARAS = [
['1.1', 2, 'C', 'Les autorités françaises', `**AMF** : autorité publique indépendante créée par la loi de sécurité financière du 1er août 2003. Elle protège l'épargne, veille à l'information des investisseurs et au bon fonctionnement des marchés.
L'AMF a un **Collège** (réglementation, décisions individuelles, ouverture des poursuites) et une **Commission des sanctions** distincte, qui juge : on sépare celui qui poursuit de celui qui sanctionne.
**ACPR** : adossée à la Banque de France, elle contrôle banques et assurances (solidité financière et pratiques commerciales).
L'AMF agrée les **sociétés de gestion** ; l'ACPR agrée les entreprises d'investissement et établissements de crédit, avec l'intervention de l'AMF sur le programme d'activité. L'agrément d'une banque est délivré par la **BCE**, sur proposition de l'ACPR.
Le **HCSF**, présidé par le ministre chargé de l'Économie, surveille la stabilité financière. Le **Haut conseil certificateur de place** éclaire l'AMF sur la certification professionnelle.`],
['1.2.1', 2, 'C', "L'Europe financière", `Le **règlement** s'applique directement dans tous les États membres ; la **directive** fixe des objectifs et doit être transposée.
Processus Lamfalussy : niveau 1 (textes du Parlement et du Conseil), niveau 2 (actes délégués et d'exécution), niveau 3 (orientations des autorités européennes), niveau 4 (contrôle de l'application).
Trois autorités de supervision : **ESMA** (marchés, à Paris), **EBA** (banques, à Paris), **EIOPA** (assurances, à Francfort). Le **CERS** suit le risque systémique.
**Union bancaire** : supervision unique par la BCE des banques importantes (MSU), résolution unique (MRU, avec le Conseil de résolution unique à Bruxelles) et garantie des dépôts harmonisée.
**Passeport européen** : un prestataire agréé dans un État peut exercer dans tout l'EEE, en libre prestation de services ou par une succursale.`],
['1.2.2', 1, 'C', 'La coopération internationale', `**OICV (IOSCO)** : réunit les régulateurs de marché ; elle pose des principes, comme son accord multilatéral d'échange d'informations.
**Comité de Bâle** : normes prudentielles bancaires (Bâle III), hébergé par la BRI.
**Conseil de stabilité financière (FSB)** : coordonne pour le G20 la réglementation financière mondiale.
**GAFI** : normes contre le blanchiment et le financement du terrorisme, listes de juridictions à surveiller.
Ces normes ne sont pas directement contraignantes : elles sont reprises dans les droits nationaux ou européen.`],
['1.3', 3, 'C', 'Les intermédiaires', `**ORIAS** : registre unique des intermédiaires en assurance, banque et finance (courtiers, IOBSP, CIF, agents liés, intermédiaires en financement participatif).
**CIF** (conseiller en investissements financiers) : immatriculé à l'ORIAS, adhérent d'une association professionnelle agréée par l'AMF, conditions d'honorabilité et de compétence, assurance de responsabilité civile professionnelle. Il conseille, il ne gère pas de portefeuille.
**Agent lié** : agit pour le compte d'un seul prestataire, qui répond de ses actes.
**Démarcheur** : mandaté pour aller chercher le client ; il porte une carte et ne peut pas recevoir de fonds.
**PSFP** (prestataire de services de financement participatif) : régime européen, agrément de l'AMF.`],
['1.5.1', 2, 'C', 'Politiques économiques et risque systémique', `La **BCE** vise la stabilité des prix : une inflation de **2 %** à moyen terme, objectif symétrique, mesurée par l'indice harmonisé (IPCH).
Instruments : taux directeurs (le taux de la facilité de dépôt sert de référence), opérations de refinancement, achats d'actifs (assouplissement quantitatif) et leur arrêt (resserrement quantitatif).
Repères budgétaires européens : déficit sous **3 %** du PIB, dette sous **60 %** du PIB.
**Indicateurs** : PIB, inflation, chômage, balance courante, indices PMI.
**Risque systémique** : la défaillance d'un acteur se propage à l'ensemble du système (contagion, ventes forcées, gel de la liquidité). La politique macroprudentielle vise à le limiter (coussins de fonds propres, conditions de crédit).`],
['1.5.2', 2, 'C', 'Les marchés internationaux', `Marché **primaire** : émission de titres neufs, l'émetteur reçoit l'argent. Marché **secondaire** : échange entre investisseurs.
Marchés de capitaux, des changes (le plus liquide, de gré à gré), des matières premières et des dérivés.
**Pays émergents** : risques de change, de liquidité, politique, de gouvernance et d'arrêt brutal des entrées de capitaux ; la hausse des taux américains les fragilise souvent.
La libre circulation des capitaux favorise le financement mais transmet les chocs plus vite.`],
['1.8', 2, 'C', 'Services, agréments, responsabilité et sanctions', `**Services d'investissement** : réception-transmission d'ordres, exécution pour compte de tiers, négociation pour compte propre, gestion de portefeuille, conseil, prise ferme, placement garanti ou non, exploitation d'un MTF ou d'un OTF. La tenue de compte-conservation est un service connexe.
Fournir ces services sans agrément est un délit.
Les produits de gestion collective (OPCVM, certains FIA) sont agréés ou déclarés auprès de l'AMF avant commercialisation.
**Sanctions administratives** (Commission des sanctions de l'AMF, ou ACPR) : avertissement, blâme, interdiction d'exercer, retrait d'agrément, amendes. **Sanctions pénales** : tribunaux.
La responsabilité civile peut être engagée pour manquement au devoir d'information, de mise en garde ou de conseil.`],
['2.1', 2, 'A', 'Règles de bonne conduite et conformité', `Principe central : agir d'une manière **honnête, loyale et professionnelle**, au mieux des intérêts des clients et de l'intégrité du marché.
La **fonction de conformité** est permanente, indépendante, avec les moyens et l'accès à l'information nécessaires.
**RCSI** (services d'investissement) et **RCCI** (sociétés de gestion) détiennent une carte professionnelle délivrée par l'AMF.
La responsabilité première de la conformité revient aux **dirigeants** ; la fonction conformité contrôle, conseille et rend compte.
**DORA** (règlement européen applicable depuis le 17 janvier 2025) : gestion du risque informatique, notification des incidents majeurs, tests de résilience, encadrement des prestataires informatiques.`],
['2.2', 2, 'A', 'Conflits d’intérêts, transactions personnelles, alerte', `Les conflits d'intérêts doivent être **identifiés, prévenus et gérés** ; ils sont consignés dans un registre. Informer le client n'est que le **dernier recours**, quand les mesures ne suffisent pas.
**Barrières à l'information** (« murailles de Chine ») entre les métiers.
**Liste de surveillance** : confidentielle, suivie par la conformité. **Liste d'interdiction** : connue des personnes concernées, qui ne peuvent plus traiter ces titres.
**Transactions personnelles** : déclarées ou autorisées ; interdites avec une information privilégiée ou confidentielle.
Cadeaux et avantages : politique, seuils, registre.
**Lanceur d'alerte** : un canal interne doit exister, l'auteur est protégé contre les représailles ; on peut aussi saisir l'AMF.`],
['2.3', 2, 'A', 'Réclamations et médiation', `Une **réclamation** est l'expression d'un mécontentement ; son traitement est gratuit.
Accusé de réception sous **10 jours ouvrables** (sauf réponse dans ce délai) ; réponse au plus tard **2 mois** après l'envoi.
Le **médiateur de l'AMF** : gratuit, confidentiel, pour les litiges entre un épargnant et un professionnel dans le champ de l'AMF. Il faut d'abord avoir réclamé par écrit auprès du professionnel.
Son avis **ne lie pas** les parties, qui restent libres d'aller en justice.
La médiation **suspend la prescription**.`],
['3', 3, 'A', 'Blanchiment, terrorisme, corruption, sanctions', `Blanchiment en trois étapes : **placement**, **empilement** (brouiller la piste), **intégration**. Le financement du terrorisme peut partir de fonds licites.
**Vigilance** avant l'entrée en relation puis pendant toute sa durée : identifier le client et le **bénéficiaire effectif** (plus de 25 % du capital ou des droits de vote, ou contrôle). Vigilance **renforcée** pour les personnes politiquement exposées et les pays à risque.
**Déclaration de soupçon à TRACFIN**, avant l'opération en principe. Il est **interdit d'informer le client** de la déclaration.
Conservation des documents : **5 ans** après la fin de la relation.
**Gel des avoirs** et embargos : obligation de résultat, application immédiate (direction générale du Trésor).
**Sapin 2** : programme anticorruption (entreprises d'au moins 500 salariés et plus de 100 M€ de chiffre d'affaires), contrôlé par l'AFA. **FATCA** et **CRS** : échange d'informations fiscales.
**AMLA** : nouvelle autorité européenne anti-blanchiment, à Francfort.`],
['4', 2, 'A', 'Les abus de marché', `Règlement européen **MAR**. Trois abus : **opération d'initié**, **divulgation illicite** d'information privilégiée, **manipulation de marché**.
**Information privilégiée** : précise, non publique, concernant un émetteur ou un instrument, et susceptible d'influencer sensiblement le cours.
L'émetteur la publie dès que possible ; il peut différer si ses intérêts légitimes le justifient, sans contredire sa dernière communication, en préservant la confidentialité.
**Listes d'initiés** tenues par l'émetteur.
Les professionnels déclarent sans délai à l'AMF les ordres et opérations suspects (**STOR**).
**Dirigeants** : déclaration sous **3 jours ouvrés** au-delà de **50 000 €** par an ; **fenêtre négative de 30 jours** avant la publication des comptes.
Sanctions administratives jusqu'à **100 M€ ou 10 fois** l'avantage retiré ; au pénal, jusqu'à 5 ans de prison et 100 M€.`],
['5.1', 4, 'A', 'Gouvernance produits, démarchage et conseil', `**Gouvernance des produits** (MIF 2) : le producteur définit un **marché cible** et une stratégie de distribution ; le distributeur vérifie que le client en relève.
**Démarchage** : prise de contact non sollicitée pour proposer un produit ou un service. Démarcheur avec carte, qui s'enquiert de la situation du client. Il ne reçoit ni fonds ni titres.
Délai de **rétractation de 14 jours** pour un contrat financier conclu à distance ou par démarchage ; pour les services portant sur des instruments financiers démarchés, un **délai de réflexion de 48 heures** avant de recevoir les ordres ou les fonds.
Communications : **exactes, claires et non trompeuses** ; les risques aussi visibles que les avantages. Les performances passées couvrent en principe **5 ans** (ou depuis le lancement, au moins 12 mois) avec l'avertissement qu'elles ne préjugent pas de l'avenir.
La publicité électronique pour les contrats spéculatifs très risqués est interdite (loi Sapin 2).`],
['5.2', 2, 'C', "Les documents d'information", `**DIC** (document d'informations clés, règlement PRIIPs) : 3 pages A4 au plus ; indicateur de risque de **1 à 7**, scénarios de performance, coûts, durée de détention recommandée. Il remplace le DICI pour les OPCVM depuis 2023.
Il est remis **avant** la souscription.
**Prospectus** : document détaillé visé par l'autorité ; **règlement** et **rapports périodiques** pour les fonds.
Les frais sont présentés en montants et en pourcentage, avec leur effet sur la performance.`],
['6.1.1', 5, 'A', 'Catégorisation et connaissance du client', `Trois catégories : **non professionnel** (protection maximale), **professionnel**, **contrepartie éligible** (protection minimale).
Grande entreprise professionnelle de droit : au moins 2 critères sur 3 parmi total de bilan **20 M€**, chiffre d'affaires net **40 M€**, fonds propres **2 M€**.
Un non-professionnel peut demander à être professionnel s'il remplit **2 critères sur 3** : 10 opérations de taille significative par trimestre sur les 4 derniers trimestres ; portefeuille de plus de **500 000 €** ; un an dans la finance à un poste exigeant ces connaissances. Un professionnel peut demander plus de protection.
**Adéquation** (conseil, gestion) : connaissances et expérience, situation financière et capacité à supporter des pertes, objectifs et tolérance au risque, préférences de durabilité.
**Caractère approprié** (autres services) : connaissances et expérience seulement. **Exécution simple** : sans test, pour des produits non complexes à l'initiative du client.`],
['6.1.2', 2, 'C', 'Confidentialité, données et conservation', `**Secret professionnel** : protège le client ; il n'est pas opposable à l'AMF, à l'ACPR ni au juge pénal.
**RGPD** : finalité, minimisation, durée limitée, sécurité ; droits d'accès, de rectification, d'effacement, d'opposition. Autorité : la **CNIL**. Violation de données : notification sous 72 heures.
**Enregistrement** des conversations et communications relatives aux ordres, le client étant prévenu ; conservation **5 ans** (jusqu'à 7 à la demande de l'autorité).
Le prestataire garde la trace des services, activités et transactions.`],
['6.2', 5, 'A', 'Informer le client', `Le conseil est **indépendant** ou non. L'indépendant examine une gamme assez large et **ne garde aucune rétrocession**.
**Coûts et frais** : information avant (ex ante) puis au moins annuelle (ex post), agrégée, avec l'effet sur le rendement et le détail sur demande.
**Déclaration d'adéquation** remise au client non professionnel avant la transaction conseillée.
**Avis d'exécution** au plus tard le **premier jour ouvré** suivant l'exécution.
**Gestion de portefeuille** : relevé au moins trimestriel ; le client est averti quand la valeur baisse de **10 %**, puis à chaque multiple de 10 %.
Toute information doit être exacte, claire et non trompeuse.`],
['6.3', 3, 'A', "Intérêt du client, avantages et compétences", `Agir **au mieux des intérêts du client**.
**Avantages (inducements)** : admis seulement s'ils **améliorent la qualité** du service, ne nuisent pas à l'intérêt du client et lui sont **communiqués**. Interdits de conservation en gestion de portefeuille et en conseil indépendant (sauf avantages non monétaires mineurs).
La rémunération des salariés ne doit pas les pousser contre l'intérêt du client.
Les personnes qui conseillent ou informent doivent avoir les **connaissances et compétences** requises, vérifiées par le prestataire (certification AMF).
Pour une vente avec arbitrage (changer de placement), comparer coûts et bénéfices.`],
['6.4', 3, 'A', 'La meilleure exécution', `Obtenir le **meilleur résultat possible** pour le client en prenant toutes les mesures suffisantes.
Critères : prix, coûts, rapidité, probabilité d'exécution et de règlement, taille, nature de l'ordre. Pour un non-professionnel, c'est d'abord le **coût total** (prix + frais) qui compte.
**Politique d'exécution** communiquée au client, avec son **accord préalable** ; accord **exprès** pour exécuter hors d'une plateforme de négociation.
Une **instruction spécifique** du client prime, pour ce qu'elle vise.
La politique et les intermédiaires sont revus au moins chaque année et à chaque changement important ; le prestataire doit pouvoir démontrer qu'il l'a suivie.`],
['6.5', 2, 'C', 'La tarification des services', `**Courtage** (par ordre), **droits de garde** (conservation), **droits d'entrée et de sortie** d'un fonds, **frais de gestion** (prélevés sur l'actif, annuels), **commission de surperformance**, frais de tenue de compte et de transfert.
Les droits d'entrée et de sortie peuvent être acquis au fonds (protège les porteurs restants) ou non (rémunèrent le distributeur).
Les frais doivent être connus à l'avance ; en PEA, plusieurs sont plafonnés.
Un frais de gestion se compose : 2 % par an sur 20 ans pèse très lourd sur le capital final.`],
['6.6', 1, 'C', 'Capacité et pouvoirs', `**Mineur non émancipé** et **majeur en tutelle** : un représentant agit pour eux ; en curatelle, le majeur est assisté.
**Compte joint** : chaque cotitulaire peut agir seul. **Compte en indivision** : en principe, l'accord de tous.
**Démembrement d'actions** : l'usufruitier perçoit les dividendes et vote en assemblée ordinaire (dont l'affectation des bénéfices) ; le nu-propriétaire vote en assemblée extraordinaire, sauf statuts contraires.
**Procuration** : mandat révocable ; il cesse au décès du titulaire.
Pour une société, vérifier les pouvoirs du représentant.`],
['6.7', 1, 'C', 'Défaillance du client ou de la banque', `Entreprises : **sauvegarde** (avant cessation des paiements), **redressement**, **liquidation judiciaire**. Les créanciers **déclarent leurs créances** en principe dans les 2 mois de la publication du jugement.
Particuliers : procédure de **surendettement** devant une commission de la Banque de France.
Les **titres conservés** pour le compte des clients leur appartiennent : ils n'entrent pas dans le patrimoine du teneur de compte en faillite.
Les actionnaires passent après tous les créanciers.`],
['6.8', 2, 'C', 'Protection du consommateur et garanties', `**FGDR** : garantie des **dépôts** jusqu'à **100 000 €** par déposant et par établissement, indemnisation en 7 jours ouvrables ; garantie des **titres** jusqu'à **70 000 €** si les titres ont disparu et que l'établissement est défaillant.
La garantie **ne couvre pas** une perte de valeur due au marché.
Certains dépôts exceptionnels (vente d'un logement, héritage) sont couverts au-delà, temporairement.
Livret A, LDDS et LEP : garantie de l'État, avec un plafond distinct de 100 000 €.
Droit de la consommation : information précontractuelle, clauses abusives réputées non écrites, pratiques commerciales trompeuses sanctionnées.`],
['6.9', 1, 'C', 'Les produits spéculatifs', `**Options binaires** : commercialisation interdite aux non-professionnels.
**CFD** pour les non-professionnels : effet de levier plafonné de **30 à 2** selon le sous-jacent (30 devises majeures, 20 indices majeurs et or, 5 actions, 2 crypto), clôture automatique quand la marge tombe à **50 %** de la marge initiale, **protection contre un solde négatif**, avertissement indiquant le pourcentage de comptes perdants.
La publicité électronique pour les contrats très risqués est interdite en France.
L'AMF publie des **listes noires** de sites non autorisés.`],
['7.1', 3, 'C', 'Rendement et risques', `Pas de rendement espéré élevé sans risque plus élevé.
**Risque de marché** (prix), **de crédit ou de défaut**, **de liquidité** (ne pas pouvoir vendre au bon prix), **de taux**, **de change**, **d'inflation**, **de contrepartie**, **opérationnel** (dont **cyber**).
La **diversification** réduit le risque propre à un titre, pas le risque de tout le marché.
La **volatilité** mesure l'ampleur des variations ; elle ne dit rien du sens.
Un horizon long aide à absorber les variations, sans garantir le capital.`],
['7.2', 3, 'C', 'Les actions', `L'action est un **titre de capital** : droit aux dividendes, droit de vote, droit préférentiel de souscription, droit sur le boni de liquidation (après les créanciers).
**Actions de préférence** : droits particuliers. **Droit de vote double** possible après 2 ans d'inscription au nominatif (de droit dans les sociétés cotées, sauf statuts contraires).
**Nominatif pur** (compte chez l'émetteur), **nominatif administré**, **porteur**.
Ratios : **BPA** = bénéfice / nombre d'actions ; **PER** = cours / BPA ; **rendement** = dividende / cours ; **PBR** = cours / actif net par action.
Détachement du dividende : le cours baisse mécaniquement du montant.`],
['7.3', 3, 'C', 'Les obligations', `L'obligation est un **titre de créance** : coupon et remboursement à l'échéance. L'obligataire est créancier, il ne vote pas en assemblée d'actionnaires.
**Taux et prix varient en sens inverse.** La **sensibilité** mesure la variation du prix pour 1 point de taux ; la **duration** est la durée moyenne des flux actualisés.
**Taux de rendement actuariel** : taux qui égalise le prix et les flux futurs.
**Coupon couru** : la cotation est au pied du coupon, l'acheteur paie le coupon couru en plus.
Notation : **investment grade** à partir de BBB−, spéculatif (high yield) en dessous.
**OAT** : obligations de l'État français.`],
['7.4', 2, 'C', 'Le marché monétaire', `Titres à court terme, très liquides et peu risqués (mais pas sans risque).
**NEU CP** : titres de créance négociables d'un an au plus. **NEU MTN** : de plus d'un an. Montant minimal élevé (150 000 €).
**BTF** : bons du Trésor français, un an au plus.
**€STR** : taux au jour le jour sans garantie, calculé par la BCE ; il a remplacé l'Eonia. **Euribor** : taux interbancaire à 1 semaine, 1, 3, 6 et 12 mois.`],
['7.5', 1, 'C', 'Les valeurs mobilières composées', `**Obligation convertible** : obligation avec le droit de la convertir en actions. **OCEANE** : convertible ou échangeable en actions nouvelles ou existantes.
**BSA** : bon donnant droit de souscrire des actions à un prix fixé. **OBSA** : obligation avec bons.
**ORA** : obligation remboursable en actions (pas en espèces).
**Titres subordonnés** : remboursés après les autres créanciers ; certains sont perpétuels. Les **CoCos** bancaires se convertissent ou sont dépréciés si les fonds propres tombent trop bas.`],
['7.6', 2, 'C', 'Autres placements', `**Assurance-vie** : fonds en euros (capital garanti par l'assureur) et **unités de compte** (pas de garantie, l'assureur garantit le nombre d'unités, pas leur valeur). Rachat possible à tout moment ; clause bénéficiaire.
**Compte à terme** : durée et taux fixés ; couvert par la garantie des dépôts.
**Parts sociales** des banques coopératives : non cotées, valeur nominale, remboursement encadré, rémunération plafonnée.
**Titrisation** : des créances sont cédées à un véhicule (FCT) qui émet des parts en tranches de risque.
**Livrets réglementés** : disponibles et garantis.`],
['7.7', 1, 'C', 'Dérivés et produits structurés', `Un **dérivé** tire sa valeur d'un sous-jacent. **Future** (coté, appels de marge) et **forward** (de gré à gré) : engagement ferme. **Option** : droit sans obligation, contre une prime. **Swap** : échange de flux.
L'**effet de levier** amplifie gains et pertes ; le vendeur d'option peut perdre bien plus que la prime.
**Produit structuré** : titre combinant un placement et des dérivés, avec un rendement défini par une formule, souvent une protection conditionnelle du capital et un risque sur l'émetteur.`],
['7.8', 2, 'C', "Valorisation et vie d'un OPC", `**Valeur liquidative** = actif net (actif − dettes) / nombre de parts.
Souscriptions et rachats se font à **cours inconnu** : l'ordre est passé avant de connaître la VL qui sera appliquée, après l'heure limite (cut-off) on passe à la VL suivante.
**Swing pricing** et **droits ajustables** : faire porter les coûts à ceux qui entrent ou sortent. **Gates** : plafonnement temporaire des rachats.
La société de gestion doit valoriser de façon équitable et cohérente.`],
['7.9', 2, 'C', 'Les biens divers', `L'**intermédiation en biens divers** vise des placements dans des biens (vins, manuscrits, forêts, diamants, panneaux…) proposés avec une gestion confiée ou une promesse de revenu ou de reprise.
L'offre doit avoir un **numéro d'enregistrement de l'AMF** avant toute communication ; un document d'information est remis.
La loi **Sapin 2** a élargi le régime aux offres promettant un rendement.
Cet enregistrement n'est **pas une garantie** de l'AMF sur la valeur ou le rendement.`],
['7.10', 2, 'C', 'Crypto-actifs et MiCA', `**MiCA** : règlement européen. Jetons de monnaie électronique (**EMT**, adossés à une seule monnaie officielle) et jetons se référant à un ou des actifs (**ART**) : applicable depuis le 30 juin 2024 ; le reste depuis le 30 décembre 2024.
**PSCA** (prestataire de services sur crypto-actifs) : agrément, délivré en France par l'AMF ; passeport européen. La période transitoire des anciens PSAN français a pris fin le **1er juillet 2026**.
Les offres au public exigent en principe un **livre blanc**.
Un crypto-actif qui est un instrument financier relève de MIF 2, pas de MiCA.
Risques : volatilité, perte totale, cyber, perte des clés ; pas de garantie des dépôts ni des titres.`],
['8.1', 1, 'C', 'Les acteurs de la gestion', `**Société de gestion de portefeuille** : agréée par l'AMF, gère fonds et mandats dans l'intérêt exclusif des porteurs.
**Dépositaire** : conserve les actifs, suit les flux de liquidités et contrôle la **régularité des décisions** de la société de gestion. Il en est indépendant.
**Commissaire aux comptes** : certifie les comptes du fonds. **Commercialisateur**, **valorisateur**, teneur du passif.`],
['8.2.1', 1, 'C', 'Les bases de la gestion pour compte de tiers', `**Gestion collective** (OPC, parts) et **gestion sous mandat** (portefeuille individuel).
Principes : intérêt des porteurs, **égalité de traitement**, **répartition des risques**, liquidité.
Un fonds ouvert doit pouvoir **racheter les parts** à la demande, sauf mécanismes prévus (gates, suspension exceptionnelle).
La société de gestion a des fonds propres minimaux, une politique de rémunération et une gestion des risques.`],
['8.2.2', 2, 'C', 'Mesurer la performance', `**Indice de référence** : point de comparaison annoncé.
**Sharpe** = (rendement − taux sans risque) / volatilité. **Sortino** : seule la volatilité à la baisse. **Treynor** : excès de rendement / bêta.
**Alpha de Jensen** : rendement au-delà de ce que le bêta explique.
**Tracking error** : volatilité de l'écart à l'indice. **Ratio d'information** = surperformance / tracking error.
Comparer sur la même période, nette de frais.`],
['8.4', 2, 'C', 'Les grandes directives et la délégation', `**OPCVM (UCITS)** : fonds grand public, liquides et diversifiés (règle 5/10/40), passeport européen. **Règle 5/10/40** : 10 % au plus par émetteur, et les lignes de plus de 5 % ne dépassent pas 40 % au total.
**AIFM** : encadre les **gestionnaires** de fonds alternatifs (FIA), avec reporting, dépositaire, gestion du levier.
**MMF** : règlement sur les fonds monétaires (liquidité, maturité ; fonds à valeur variable, à faible volatilité, à valeur constante de dette publique).
**Délégation** de gestion : possible sous conditions ; la société délégante reste responsable et ne doit pas devenir une « boîte aux lettres ».`],
['8.5', 3, 'C', 'Les familles de fonds', `**SICAV** : société, le porteur est actionnaire. **FCP** : copropriété d'instruments financiers, sans personnalité morale.
**FIA ouverts au grand public** : FIVG, FCPR, FCPI, FIP, SCPI, OPCI grand public, fonds de fonds alternatifs. **Fonds professionnels** (FPS, FPVG, FPCI) : réservés, règles plus souples.
**FCPE** : épargne salariale.
**ETF** : fonds coté en continu qui réplique un indice, physiquement ou par swap.
**ELTIF** : fonds européen d'investissement de long terme.`],
['8.6', 1, 'C', 'Les styles de gestion', `**Passive** (indicielle) : répliquer un indice à moindre coût. **Active** : chercher à le battre par la sélection ou le timing.
**Alternative** : long/short, arbitrage, global macro, à rendement visé peu corrélé aux marchés.
**Thématique** : un secteur ou une tendance, donc moins diversifiée. **Smart beta** : règles de pondération autres que la capitalisation.
**Value** (titres décotés) et **growth** (croissance).`],
['8.7', 15, 'C', 'La finance durable', `**ESG** : environnement, social, gouvernance. Approches : exclusion, **best-in-class** (meilleurs de chaque secteur), best-in-universe, best-effort, engagement actionnarial, thématique, **impact**.
**SFDR** (depuis mars 2021) : transparence des acteurs. **Article 8** : promeut des caractéristiques environnementales ou sociales ; **article 9** : a un objectif d'investissement durable ; article 6 : les autres. Ce ne sont pas des labels. Incidences négatives (**PAI**).
**Taxonomie** : six objectifs environnementaux ; contribuer à l'un, ne pas nuire significativement aux autres (**DNSH**), garanties sociales minimales, critères techniques.
**CSRD** : reporting de durabilité, **double matérialité** (effets de l'entreprise et sur l'entreprise). Le paquet Omnibus en a réduit le champ.
**Devoir de vigilance** : loi française de 2017, directive CS3D. **EuGB** : standard européen d'obligation verte.
Labels français : **ISR**, **Greenfin**, **Finansol**. **Préférences de durabilité** recueillies dans le test d'adéquation. Risques : **physiques**, **de transition**, **greenwashing**.`],
['9.1', 2, 'C', 'Les lieux d’exécution', `**Marché réglementé** (Euronext Paris), **SMN ou MTF** (Euronext Growth), **OTF** (seulement hors actions, avec une part de discrétion), **internalisateur systématique** (un intermédiaire exécute face à son propre compte de façon organisée et fréquente). Le reste est de gré à gré.
Une entreprise de marché gère le marché réglementé.
**Dérivés sur matières premières** : limites de position et déclarations de positions.`],
['9.2', 2, 'A', 'Les ordres et la séance à Paris', `Ordre **au marché** : exécution prioritaire, prix non garanti. **À cours limité** : prix maximum à l'achat ou minimum à la vente, exécution non garantie. **À la meilleure limite** : devient limité au meilleur prix disponible. **À seuil** ou **à plage de déclenchement** : s'active quand un cours est atteint.
Priorité : **prix, puis heure** d'arrivée.
Cotation en continu : préouverture dès 7 h 15, **fixing d'ouverture à 9 h**, continu jusqu'à **17 h 30**, **fixing de clôture à 17 h 35**, puis négociation au dernier cours jusqu'à 17 h 40.
Au **fixing**, un prix unique maximise les volumes échangés.
Des **réservations** suspendent la cotation quand le cours s'écarte trop.`],
['9.3', 1, 'C', 'La transparence et les identifiants', `**Pré-négociation** : publication des ordres et des prix proposés. **Post-négociation** : publication des transactions, aussi vite que possible. Des dérogations existent (grandes tailles, prix de référence).
**LEI** : identifiant à 20 caractères des personnes morales, obligatoire pour déclarer des transactions.
**ISIN** : identifiant à 12 caractères d'un instrument.
Un **système consolidé de publication** (consolidated tape) doit réunir les données de toute l'Europe.`],
['9.4', 1, 'C', 'Acteurs, déclarations et algorithmes', `**Teneur de marché** : s'engage à afficher des prix à l'achat et à la vente.
**Membres** du marché ; **accès électronique direct** pour des clients, sous la responsabilité du membre.
**Déclaration des transactions** à l'autorité au plus tard le **jour ouvré suivant** (à ne pas confondre avec la publication au marché).
**Trading algorithmique** : systèmes testés, contrôles de risque, possibilité d'arrêt, information de l'autorité. Le **haute fréquence** impose un agrément.`],
['9.5', 1, 'C', 'Les données de marché', `Sources : **plateformes** de négociation, **APA** (publication des transactions de gré à gré), **ARM** (transmission des déclarations aux autorités), fournisseur de système consolidé, diffuseurs commerciaux (agences de données).
Les données doivent être disponibles à des conditions raisonnables, et gratuites après un court délai.
Vérifier la source, l'horodatage et si les cours sont en temps réel ou différés.`],
['10.1', 2, 'C', 'Les infrastructures', `**Chambre de compensation (CCP)** : devient l'acheteur de tout vendeur et le vendeur de tout acheteur ; elle gère le risque par des **dépôts de garantie**, des appels de marge et un fonds de défaillance.
**Dépositaire central** (Euroclear France) : tient le compte d'émission et assure le règlement-livraison.
**Teneur de compte-conservateur** : inscrit les titres des clients et les garde ; il distingue leurs avoirs des siens.
**Teneur de registre** : pour les titres nominatifs de l'émetteur.`],
['10.2', 1, 'C', 'Règlement-livraison et compensation', `**Règlement-livraison** : échange des titres contre les espèces, en **livraison contre paiement**. Aujourd'hui **J+2** pour les actions ; passage à **J+1 le 11 octobre 2027** dans l'UE.
**Compensation** : calcul des positions nettes, ce qui réduit les flux.
**CSDR** : règle les dépositaires centraux et sanctionne les suspens. **T2S** : plateforme européenne de règlement.
**EMIR** : compensation centrale obligatoire pour certains dérivés de gré à gré standardisés, déclaration à un référentiel central, garanties pour les autres.`],
['11.1', 1, 'C', 'Le marché primaire', `Une **offre au public** de titres exige en principe un **prospectus approuvé** par l'AMF, avec un résumé.
Dispenses : offre réservée aux **investisseurs qualifiés**, à **moins de 150 personnes** par État, ticket d'au moins **100 000 €**, ou montant total inférieur à **12 M€** sur 12 mois (depuis le 5 juin 2026).
Introduction en bourse : **livre d'ordres** (bookbuilding), offre à prix ouvert, placement global.
**Financement participatif** : jusqu'à 5 M€ par projet et par an.
L'approbation porte sur l'information, pas sur l'intérêt de l'investissement.`],
['11.2', 1, 'C', 'Les offres publiques et opérations sur titres', `**OPA** (en espèces), **OPE** (en titres), **OPR** (retrait), **retrait obligatoire** au-delà de **90 %** du capital et des droits de vote.
**Offre obligatoire** au franchissement de **30 %** du capital ou des droits de vote, ou si un actionnaire entre 30 % et 50 % augmente de **plus de 1 %** en 12 mois.
**Augmentation de capital** avec **droit préférentiel de souscription** : l'actionnaire peut souscrire au prorata ou vendre son droit.
**Division** ou **regroupement** d'actions : la valeur totale détenue ne change pas.
**Fusion**, **scission**, attribution gratuite, dividende en actions.`],
['12.1', 2, 'C', 'Lire les comptes', `**Bilan** : photo du patrimoine (actif = capitaux propres + dettes). **Compte de résultat** : produits et charges de la période. **Tableau des flux** : trésorerie d'exploitation, d'investissement, de financement.
**EBITDA** : résultat avant intérêts, impôts et amortissements. **BFR** = stocks + créances − dettes d'exploitation.
Ratios : **levier** = dette nette / EBITDA ; **gearing** = dette nette / capitaux propres ; **ROE** = résultat net / capitaux propres ; **liquidité** = actif courant / passif courant.
Les groupes cotés de l'UE publient des comptes consolidés en **IFRS**.`],
['12.2', 1, 'C', 'Informations des sociétés cotées et seuils', `**Rapport annuel** sous 4 mois ; **semestriel** sous 3 mois.
**Franchissements de seuils** : 5, 10, 15, 20, 25, 30 %, 1/3, 50 %, 2/3, 90 et 95 % du capital ou des droits de vote, à la hausse comme à la baisse.
Déclaration à l'émetteur et à l'AMF au plus tard le **4e jour de négociation** suivant.
**Déclaration d'intention** pour les 6 mois à venir aux seuils de 10, 15, 20 et 25 %.
Défaut de déclaration : **privation des droits de vote** au-delà du seuil, jusqu'à 2 ans après la régularisation.`],
['12.3', 2, 'C', 'La fiscalité des particuliers', `**PFU** par défaut sur dividendes, intérêts et plus-values : **31,4 %** depuis 2026 (12,8 % d'impôt + 18,6 % de prélèvements sociaux), ou option globale pour le barème (abattement de 40 % sur les dividendes).
**PEA** : versements plafonnés à 150 000 € (225 000 € avec le PEA-PME) ; après **5 ans**, gains exonérés d'impôt sur le revenu, mais pas de prélèvements sociaux.
**Assurance-vie** après 8 ans : abattement annuel sur les gains de 4 600 € (9 200 € pour un couple) ; prélèvements sociaux restés à **17,2 %**.
**IFI** : patrimoine immobilier net de plus de 1,3 M€.
**Taxe sur les transactions financières** : **0,4 %** sur les achats d'actions françaises de plus de 1 Md€ de capitalisation.
Moins-values mobilières : imputables sur les plus-values, reportables **10 ans**.`],
['12.4', 1, 'C', 'La fiscalité des entreprises', `**Impôt sur les sociétés** : taux normal **25 %** ; un taux réduit existe pour certaines PME.
**Régime mère-fille** : participation d'au moins 5 % conservée 2 ans, dividendes exonérés sauf une **quote-part de 5 %**.
**Titres de participation** détenus au moins 2 ans : plus-value exonérée sauf une quote-part de 12 %.
Les entreprises à l'IS sont en principe imposées **chaque année sur les écarts de valeur liquidative** de leurs OPC, même sans vente (avec des exceptions).`],
];
