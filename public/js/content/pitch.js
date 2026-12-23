// E4 : pitch de marché écrit. Scénarios hypothétiques, sans chiffre d'actualité.
export const TRAME = ['Ta thèse, en une phrase', 'Argument 1', 'Argument 2', 'Argument 3', 'Le principal risque', 'Comment l’exprimer avec un dérivé'];
export const CRITERES = [
  'Ma thèse dit dans quel sens, sur quoi et à quel horizon',
  'J’ai trois arguments distincts, pas trois fois le même',
  'Au moins un argument explique ce que le marché sous-estime',
  'Le risque est précis, avec ce qui me ferait changer d’avis',
  'Le produit correspond à la thèse (sens, horizon, volatilité)',
  'J’ai dit ce que je peux perdre au maximum',
];
export const PITCHS = [
  { id: 'vol', sujet: 'Tu penses que la volatilité implicite d’un indice actions est trop basse à l’approche d’une période chargée en annonces.',
    modele: ['À trois mois, la volatilité implicite de l’indice ne paie pas le risque des annonces à venir : je l’achète.', 'Le calendrier concentre plusieurs décisions qui peuvent déplacer les taux et les bénéfices attendus.', 'La volatilité réalisée récente, très calme, pèse sur le prix des options alors qu’elle renseigne peu sur la suite.', 'Beaucoup d’investisseurs vendent de la volatilité pour encaisser du rendement : un choc les force à racheter.', 'Le calme dure : le thêta grignote la prime chaque jour. Je coupe si les annonces passent sans mouvement.', 'Achat d’un straddle à la monnaie à trois mois, couvert en delta : gain si la volatilité monte ou si l’indice bouge fort, perte limitée à la prime.'] },
  { id: 'defensif', sujet: 'Tu préfères un secteur défensif à un secteur cyclique pour les six prochains mois.',
    modele: ['Sur six mois, le secteur défensif fera mieux que le cyclique : je joue l’écart, pas le marché.', 'Les indicateurs avancés d’activité que je suis se retournent avant les bénéfices des cycliques.', 'Les attentes de bénéfices des cycliques supposent des marges qui tiennent, ce qui laisse peu de droit à l’erreur.', 'La demande du secteur défensif varie peu : son dividende amortit une baisse.', 'Une reprise plus forte que prévu fait repartir les cycliques. Je sors si les commandes rebondissent nettement.', 'Swap de performance : je reçois le défensif, je paie le cyclique, à montants égaux. La perte n’est pas bornée, donc je fixe un seuil de sortie.'] },
  { id: 'courbe', sujet: 'Tu anticipes une pentification de la courbe des taux.',
    modele: ['L’écart entre le taux à dix ans et le taux à deux ans va s’élargir dans l’année.', 'La banque centrale est plus proche d’assouplir que de durcir, ce qui tire le court terme vers le bas.', 'Les besoins d’émission de l’État pèsent surtout sur les maturités longues.', 'La prime de terme reste faible au regard de l’incertitude sur l’inflation.', 'Une inflation qui repart oblige à garder des taux courts élevés : la courbe s’aplatit. C’est mon signal de sortie.', 'Recevoir le fixe sur un swap à deux ans et le payer sur un dix ans, à sensibilité égale, pour ne pas parier sur le niveau des taux.'] },
  { id: 'portage', sujet: 'Tu penses qu’une devise à taux élevé va rester stable et veux profiter du portage.',
    modele: ['Sur trois mois, la devise à taux élevé bougera moins que ne le prévoit le différentiel de taux : le portage paie.', 'La banque centrale locale garde une politique crédible et un taux réel positif.', 'Les réserves de change et la balance courante réduisent le risque de décrochage.', 'La volatilité implicite paraît modérée par rapport au rendement encaissé.', 'Le portage monte par l’escalier et descend par l’ascenseur : une crise d’aversion au risque efface des mois de gains.', 'Achat à terme de la devise, protégé par un put hors de la monnaie : je renonce à une partie du portage pour borner la perte.'] },
  { id: 'stock', sujet: 'Une matière première est en contango avec des stocks élevés. Que proposes-tu ?',
    modele: ['Tant que les stocks restent élevés, le contango persiste : détenir des contrats longs coûte à chaque roulement.', 'Des stocks abondants suppriment le rendement de convenance : le terme intègre stockage et financement.', 'Un investisseur long vend le contrat proche et rachète plus cher le suivant.', 'La production ne s’ajuste que lentement, les stocks ne se résorberont pas vite.', 'Une rupture d’offre fait basculer la courbe en déport et le spread se retourne brutalement.', 'Spread calendaire : vendre l’échéance proche, acheter la lointaine. Gain si le contango se creuse ; perte non bornée, donc stop.'] },
];
export const tirerPitch = (rng = Math.random) => PITCHS[Math.floor(rng() * PITCHS.length)];
export const notePitch = coches => coches / CRITERES.length;
