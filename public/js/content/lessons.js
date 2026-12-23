import { ECONO_UNITS } from './econo.js';
import { MACRO_UNITS } from './macro.js';
// Parcours : chaque unité = quelques cartes de cours puis un quiz
import { DERIV_UNITS } from './deriv.js';
export const TRACKS = [
// les dérivés d'abord : la cote reste celle de la finance
{id:"deriv",dom:"fin",nom:"Dérivés",units:DERIV_UNITS},
{id:"eco",dom:"quant",nom:"Économétrie",units:ECONO_UNITS},
{id:"macro",dom:"fin",nom:"Macro et micro",units:MACRO_UNITS},
{id:"fin",nom:"Finance de marché",units:[
 {id:"marches",nom:"Marchés et acteurs",d:1,cards:[
  ["Primaire et secondaire","Une entreprise lève de l'argent sur le marché **primaire** (IPO, émission obligataire). Ensuite les titres changent de mains sur le **secondaire** : l'entreprise ne touche plus rien."],
  ["Le carnet d'ordres","**Bid** : meilleur prix acheteur. **Ask** : meilleur prix vendeur. L'écart, le **spread**, est le coût de la liquidité immédiate."],
  ["Qui fait quoi","**Sell-side** (banques) : vend, structure, tient les marchés. **Buy-side** (asset managers, hedge funds, assureurs) : investit. Le **market maker** cote en permanence et se rémunère sur le spread."]]},
 {id:"taux",nom:"Actualisation et taux",d:2,cards:[
  ["L'idée centrale","Un euro aujourd'hui vaut plus qu'un euro demain. Capitaliser : `FV = PV × (1+r)^n`. Actualiser : `PV = FV / (1+r)^n`."],
  ["VAN et TRI","**VAN** = somme des flux actualisés, investissement compris. **TRI** = le taux qui annule la VAN."],
  ["Raccourcis de salle","1 bp = 0,01 %. Règle des 72 : un capital double en ≈ 72/r années. Perpétuité : `C / r`."],
  ["Exemple chiffré","Un projet coûte 100 et rapporte 60 dans 1 an puis 60 dans 2 ans. À 8 % : `−100 + 60/1,08 + 60/1,08² = 7,0`. VAN positive : on investit. Le TRI, lui, vaut environ 13 %."]]},
 {id:"oblig",nom:"Obligations",d:3,cards:[
  ["La mécanique","Tu prêtes le **nominal**, tu reçois des **coupons**, puis le nominal à l'échéance. Le prix = somme des flux actualisés au rendement exigé."],
  ["La bascule","Taux ↑ ⇒ prix ↓. Coupon > rendement : prix au-dessus du pair. Coupon < rendement : sous le pair."],
  ["Duration et convexité","`ΔP/P ≈ −D_mod × Δy + ½ × C × Δy²`. La duration est la pente, la convexité la courbure (amie du détenteur)."],
  ["Exemple chiffré","Nominal 100, coupon 4 %, 3 ans, rendement 5 % : `4/1,05 + 4/1,05² + 104/1,05³ = 97,28`. Sous le pair, car le coupon est inférieur au rendement."],
  ["La duration à la main","Duration de Macaulay : moyenne des dates des flux, pondérée par leur valeur actuelle. Modifiée : `D / (1+y)`. Une duration de 7 perd environ 7 % si les taux prennent 100 bps."]]},
 {id:"courbe",nom:"Courbe des taux et banques centrales",d:4,cards:[
  ["La structure par terme","La courbe donne le taux en fonction de la maturité. Croissante : normale. Inversée : le marché anticipe des baisses de taux."],
  ["Spot et forward","`(1+s2)² = (1+s1) × (1+f)`. Le **forward** f est le taux implicite entre l'année 1 et l'année 2."],
  ["Les banques centrales","La **BCE** pilote les taux courts via le taux de dépôt ; l'**€STR** le suit. QE : achats de titres. QT : réduction du bilan."]]},
 {id:"actions",nom:"Actions et valorisation",d:3,cards:[
  ["Propriétaire résiduel","L'actionnaire touche ce qui reste après les créanciers : plus de risque, plus de potentiel."],
  ["Valoriser","Dividendes actualisés : `P = D1/(r−g)`. Comparables : **PER**, **EV/EBITDA**."],
  ["EV vs capitalisation","`EV = capitalisation + dette nette`. L'EV est le prix de tout l'outil industriel, quelle que soit sa dette."]]},
 {id:"forward",nom:"Forwards, futures et swaps",d:4,cards:[
  ["Engagement ferme","Forward (OTC) et future (coté, marge quotidienne) obligent les deux parties à échanger plus tard à un prix fixé aujourd'hui."],
  ["Pas de magie, du portage","`F = S × (1+r)^T` moins les revenus du sous-jacent. Sinon : arbitrage cash-and-carry."],
  ["Le swap de taux","Échange d'une jambe fixe contre une jambe variable. Payeur fixe = tu gagnes si les taux montent."]]},
 {id:"options",nom:"Options",d:3,cards:[
  ["Un droit, pas une obligation","**Call** : droit d'acheter au strike K. **Put** : droit de vendre. L'acheteur paie une **prime**."],
  ["Les payoffs","Call : `max(S−K, 0)`. Put : `max(K−S, 0)`. Le vendeur a le payoff opposé."],
  ["La parité","`C − P = S − K·e^(−rT)`. Si elle est violée, il y a un arbitrage."],
  ["Exemple chiffré","S = 100, K = 100, prime du call 8. À l'échéance, S = 115 : payoff 15, profit 7. S = 90 : tu ne l'exerces pas, profit −8. Point mort : 108."]]},
 {id:"greeks",nom:"Black-Scholes et grecques",d:5,cards:[
  ["Le tableau de bord","**Δ** (sous-jacent), **Γ** (variation du delta), **ν** véga (volatilité), **Θ** (temps), **ρ** (taux)."],
  ["La formule","`C = S·N(d1) − K·e^(−rT)·N(d2)`, avec `d1 = [ln(S/K) + (r+σ²/2)T] / σ√T` et `d2 = d1 − σ√T`."],
  ["L'intuition","En couvrant le delta en continu, le risque disparaît : on price comme si tout rapportait le taux sans risque."],
  ["Couvrir en delta","Tu vends 1 000 calls de delta 0,5 : achète 500 actions. Si le cours monte, le delta monte aussi (gamma) : il faut racheter des actions, plus cher. C'est le coût d'être vendeur de gamma, payé par le thêta encaissé."]]},
 {id:"ptf",nom:"Portefeuille et MEDAF",d:4,cards:[
  ["Diversifier","La corrélation imparfaite réduit la volatilité sans sacrifier autant de rendement. C'est le seul « repas gratuit »."],
  ["MEDAF","`E[R] = rf + β × (E[Rm] − rf)`. Seul le risque de marché est rémunéré."],
  ["Mesurer","**Sharpe** = (R − rf)/σ. **Alpha** = ce que le bêta n'explique pas."],
  ["Exemple chiffré","Deux actifs de volatilité 20 %, moitié-moitié. Corrélation 1 : 20 %. Corrélation 0 : `√(0,25×0,04 + 0,25×0,04) = 14,1 %`. Corrélation −1 : 0 %."]]},
 {id:"risque",nom:"Gestion des risques",d:4,cards:[
  ["Volatilité","Écart-type des rendements, annualisé par `√252`."],
  ["VaR et Expected Shortfall","**VaR 99 %** : seuil de perte dépassé 1 % du temps. **ES** : la perte moyenne quand on le dépasse."],
  ["Les grandes familles","Marché, crédit, contrepartie, liquidité, opérationnel. Le levier amplifie tout."]]},
 {id:"micro",nom:"Microstructure et exécution",d:4,cards:[
  ["Lire un carnet","Ordres limites empilés par prix. Acheter au marché consomme les vendeurs un niveau après l'autre : plus l'ordre est gros, plus le prix moyen s'éloigne."],
  ["Ce que coûte un ordre","**Spread** (tu traverses), **impact** (tu pousses le prix), **risque de marché** (il bouge pendant que tu attends). Le surcoût se mesure en bps contre le prix d'arrivée."],
  ["Exemple chiffré","Prix d'arrivée 50,00, prix moyen obtenu 50,06 sur 20 000 titres : `0,06 / 50 = 12 bps`, soit 1 200 €."],
  ["Découper","**TWAP** : tranches égales dans le temps. **VWAP** : on suit le volume du marché. **Iceberg** : on cache la taille."]]},
 {id:"strategies",nom:"Stratégies d'options",d:4,cards:[
  ["Assurer","**Protective put** = action + put : un plancher. **Covered call** = action − call : un revenu contre la hausse abandonnée."],
  ["Parier avec un budget","**Bull spread** = call K1 − call K2 : gain et perte bornés. **Collar** = action + put − call."],
  ["Parier sur le mouvement","**Straddle** et **strangle** achetés : on est long volatilité. **Butterfly** et **condor** : on parie sur le calme, avec un risque borné."],
  ["À toi de construire","Le Structureur, dans l'onglet Jeux, te fait assembler ces montages pour de vrais clients."]]},
 {id:"credit",nom:"Crédit et swaps",d:4,cards:[
  ["Le risque de crédit","**PD** (probabilité de défaut), **LGD** (perte si défaut), **EAD** (exposition). Perte attendue = `PD × LGD × EAD`."],
  ["Spread et CDS","Le spread rémunère ce risque. Approximation : `spread ≈ PD × (1 − recouvrement)`. Le CDS est une assurance contre le défaut."],
  ["Le swap de taux","Fixe contre variable sur un notionnel jamais échangé. Exemple : 10 M€, fixe 3 %, variable 3,5 % : le payeur du fixe reçoit 50 000 € sur l'année."]]},
 {id:"change",nom:"Change et matières premières",d:3,cards:[
  ["Lire une paire","`EUR/USD = 1,09` : 1 euro (base) vaut 1,09 dollar (cotation)."],
  ["Le terme","`F = S × (1 + r_cotation) / (1 + r_base)`. Avec S = 1,10, r USD 5 %, r EUR 3 % : F ≈ 1,121."],
  ["Courbes à terme","**Contango** : futures au-dessus du comptant (stockage, financement). **Backwardation** : en dessous, quand détenir le physique a de la valeur."]]},
]},
{id:"quant",nom:"Probas et stats",units:[
 {id:"proba",nom:"Probabilités",d:2,cards:[
  ["Espérance","`E[X] = Σ x·P(x)`. C'est le prix « juste » d'un jeu pour un joueur neutre au risque."],
  ["Bayes","`P(A|B) = P(B|A)·P(A) / P(B)`. Méfie-toi des évènements rares : les faux positifs dominent."],
  ["Variance","`Var(X+Y) = Var X + Var Y + 2 Cov(X,Y)`. Toute la théorie du portefeuille est là."]]},
 {id:"stats",nom:"Statistiques et économétrie",d:3,cards:[
  ["Régression","`y = a + b·x + ε`, `b = Cov(x,y)/Var(x)`. Le bêta d'une action, c'est ça."],
  ["Séries temporelles","Les prix sont rarement stationnaires, les rendements le sont davantage. Attention aux régressions fallacieuses."],
  ["Volatilité changeante","Les jours agités s'enchaînent : **ARCH/GARCH** modélisent cette variance conditionnelle."]]},
 {id:"paris",nom:"Paris et décisions",d:4,cards:[
  ["L'espérance ne suffit pas","Un pari à 60 % qui double la mise est favorable. Tout miser à chaque fois mène pourtant à la ruine : ce qui compte en répétant, c'est la croissance, `E[ln(capital)]`."],
  ["Le critère de Kelly","`f* = p − (1 − p) / b`, où b est le gain par euro misé. p = 0,6, b = 1 : miser 20 %. Au double, la croissance retombe à zéro."],
  ["Savoir s'arrêter","On compare ce qu'on tient à la **valeur de continuation**, calculée à rebours. Dé à 6 faces : un lancer vaut 3,5, deux valent 4,25, trois valent 4,67."]]},
 {id:"backtest",nom:"Backtester sans se mentir",d:5,cards:[
  ["La règle d'or","Le signal de la date t n'utilise que des données connues en t, et s'applique au rendement **suivant**."],
  ["Les trois pièges","**Look-ahead** (tricher avec le futur), **survivant** (oublier les morts), **surapprentissage** (coller au bruit)."],
  ["Mesurer","Sharpe annualisé, drawdown maximal, rotation et frais. Et toujours un jeu de test jamais regardé."],
  ["À toi","L'Arène des algos te fait écrire un robot et le juge sur des marchés qu'il n'a jamais vus."]]},
]},
{id:"py",nom:"Reprise Python",units:[
 {id:"bases",nom:"Variables et types",d:1,cards:[
  ["On reprend au calme","```\nprix = 101.5      # float\nqte = 10          # int\nticker = \"AIR\"    # str\nprint(f\"{ticker} : {prix * qte} €\")\n```"],
  ["Opérateurs","`/` division, `//` division entière, `%` reste, `**` puissance."],
  ["Vibecoder vs coder","La différence : tu sais **prédire** ce qu'une ligne fait avant de l'exécuter. C'est ce qu'on entraîne ici."]]},
 {id:"boucles",nom:"Conditions et boucles",d:2,cards:[
  ["Si, sinon","```\nif r > 0:\n    print(\"hausse\")\nelif r < 0:\n    print(\"baisse\")\nelse:\n    print(\"flat\")\n```"],
  ["Répéter","`for x in liste:` parcourt ; `while condition:` répète tant que c'est vrai. `range(a, b)` exclut b."]]},
 {id:"listes",nom:"Listes et slicing",d:2,cards:[
  ["La liste","`a = [10, 20, 30]` ; `a[0]` premier, `a[-1]` dernier, `a[1:3]` tranche (fin exclue)."],
  ["Références","`b = a` ne copie **pas**. Utilise `a.copy()`. `a.sort()` modifie et renvoie `None`."]]},
 {id:"fonctions",nom:"Fonctions",d:3,cards:[
  ["Définir","```\ndef va(flux, r, t):\n    return flux / (1 + r) ** t\n```"],
  ["return ≠ print","`print` montre à l'humain, `return` rend la valeur au programme."]]},
 {id:"dicts",nom:"Dictionnaires et ensembles",d:3,cards:[
  ["Clé → valeur","`ptf = {\"AIR\": 10}` ; `ptf.get(\"BNP\", 0)` évite la KeyError ; `ptf.items()` pour parcourir."],
  ["set","Ensemble sans doublons, test d'appartenance très rapide."]]},
 {id:"comprehensions",nom:"Compréhensions",d:3,cards:[
  ["Une ligne, lisible","`[p * q for p, q in lignes if q > 0]`. Aussi en dict `{k: v for …}` et en set."],
  ["Filtrer ou transformer","`[x for x in a if x > 0]` filtre. `[x if x > 0 else 0 for x in a]` transforme : le `if … else` passe devant le `for`."]]},
 {id:"objets",nom:"Erreurs et classes",d:4,cards:[
  ["try / except","Attrape l'exception **précise** : `except ValueError:`."],
  ["Classes","Une classe regroupe données (`self.x`) et comportements (méthodes)."]]},
 {id:"numpy",nom:"NumPy",d:5,cards:[
  ["Vectoriser","```\nimport numpy as np\np = np.array([100, 102, 101])\nr = p[1:] / p[:-1] - 1\n```"],
  ["Aléatoire","`rng = np.random.default_rng(0)` puis `rng.standard_normal(n)` : la base de Monte Carlo."]]},
 {id:"pandas",nom:"pandas",d:5,cards:[
  ["Series et DataFrame","Un tableau avec index. `df['close']`, `df.loc[...]`, `df.iloc[...]`."],
  ["Les réflexes finance","`pct_change()`, `rolling(20).mean()`, `shift(1)`, `groupby()`."]]},
]},
];
// Fiches à collectionner (gagnées dans les coffres)
export const COLLECTION = [
["Actualisation","PV = FV / (1+r)^n","Le temps a un prix."],
["Intérêts composés","FV = PV (1+r)^n","La huitième merveille, dit-on."],
["Règle des 72","n ≈ 72 / r%","Doubler de tête."],
["Perpétuité","PV = C / r","L'éternité tient en une fraction."],
["Gordon-Shapiro","P = D₁ / (r − g)","Valable seulement si r > g."],
["Fisher","(1+i) = (1+r)(1+π)","Nominal, réel, inflation."],
["Duration","ΔP/P ≈ −D Δy","La pente prix-taux."],
["Convexité","+ ½ C Δy²","La courbure qui protège."],
["Forward de taux","(1+s₂)² = (1+s₁)(1+f)","La courbe contient le futur implicite."],
["Cash and carry","F = S (1+r)^T","Aucun repas gratuit."],
["Parité de taux","F = S (1+r_d)/(1+r_f)","Le change à terme."],
["Call","max(S − K, 0)","Le droit d'acheter."],
["Put","max(K − S, 0)","L'assurance à la baisse."],
["Parité call-put","C − P = S − Ke^(−rT)","La symétrie des options."],
["Black-Scholes","C = S N(d₁) − Ke^(−rT) N(d₂)","1973, la formule qui a changé la salle."],
["Delta","Δ = ∂V/∂S","La taille de la couverture."],
["Gamma","Γ = ∂²V/∂S²","L'accélération."],
["Véga","∂V/∂σ","Le prix de l'incertitude."],
["Thêta","∂V/∂t","Le temps qui grignote."],
["MEDAF","E[R] = rf + β(Rm − rf)","Seul le risque systématique paie."],
["Sharpe","(R − rf) / σ","Le rendement par unité de risque."],
["Markowitz","min wᵀΣw","La diversification mise en équation."],
["VaR","P(perte > VaR) = 1 − α","Un seuil, pas un maximum."],
["Racine du temps","σ_an = σ_j √252","La variance s'additionne."],
["Espérance","E[X] = Σ x p(x)","Le juste prix d'un jeu."],
["Bayes","P(A|B) = P(B|A)P(A)/P(B)","Mettre à jour ses croyances."],
["Itô","df = f' dX + ½ f'' (dX)²","Le calcul quand ça tremble."],
["Kelly","f* = p − q/b","Miser ni trop, ni trop peu."],
["Loi des grands nombres","moyenne → espérance","Le casino la connaît bien."],
["MCO","β̂ = (XᵀX)⁻¹Xᵀy","La droite qui minimise les carrés."],
["VWAP","Σ PᵢVᵢ / Σ Vᵢ","Le prix moyen du marché."],
["Levier","perf = L × perf actif","Il amplifie dans les deux sens."],
];
