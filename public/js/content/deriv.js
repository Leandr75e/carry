// Dérivés : la colonne vertébrale. Cours, questions de compréhension et problèmes à chiffres régénérés.
// Exercices originaux ; chaque formule numérique est recalculée en Python par tests/check.py.
// Convention de tout le volet : taux en composition continue, sauf mention contraire.

export const DERIV_UNITS = [
{id:"d_forward",nom:"Forwards et futures",d:3,cards:[
 ["Un engagement ferme","Long forward : tu **achèteras** au prix K à l'échéance. Gain à l'échéance : `S_T − K`. Le vendeur gagne `K − S_T`. Rien à payer à la signature."],
 ["Forward ou future","Le forward est négocié de gré à gré, réglé à la fin, avec un risque de contrepartie. Le future est coté, standardisé, et réglé **chaque jour** via une chambre de compensation."],
 ["La valeur en cours de vie","Un long forward signé à K vaut aujourd'hui `S − K·e^(−rT)` (sans revenu). Il vaut zéro à la signature, quand K est le prix forward."]]},
{id:"d_marge",nom:"Appels de marge",d:3,cards:[
 ["Trois seuils","Tu déposes la **marge initiale**. Chaque soir, gains et pertes passent sur le compte (**marge de variation**). Sous la **marge de maintenance**, tu reçois un appel."],
 ["Le piège","L'appel ramène le compte à la marge **initiale**, pas seulement au seuil de maintenance."],
 ["Exemple chiffré","Long 2 contrats blé de 50 t à 220 €. Marge 1 000 € par contrat, maintenance 750 €. Cours 216 : solde 1 600, rien. Cours 213 : solde 1 300 < 1 500, appel de **700 €**."]]},
{id:"d_portage",nom:"Coût de portage",d:4,cards:[
 ["L'arbitrage qui fixe F","Acheter comptant en empruntant, ou acheter à terme : même résultat. Donc `F = S·e^(rT)` pour un actif sans revenu."],
 ["Revenus et coûts","Dividende continu q : `F = S·e^((r−q)T)`. Revenu connu de valeur actuelle I : `(S−I)·e^(rT)`. Stockage de valeur actuelle U : `(S+U)·e^(rT)`."],
 ["Devises","La devise étrangère rapporte son taux : `F = S·e^((r − r_étr)T)`."],
 ["Si le prix s'écarte","F trop cher : emprunte, achète comptant, vends à terme (**cash and carry**). F trop bas : l'inverse, si l'actif s'emprunte."]]},
{id:"d_couv",nom:"Couverture et ratio optimal",d:4,cards:[
 ["Le risque de base","**Base** = spot − future. Une couverture par future ne supprime pas tout : elle remplace le risque de prix par le risque de base."],
 ["Dans quel sens se couvrir","Tu **vendras** l'actif : couverture courte, tu vends des futures. Tu l'**achèteras** : couverture longue. Prix net d'une vente couverte : `F₁ + base finale`."],
 ["Contango, backwardation, roll","**Contango** : futures au-dessus du comptant. **Backwardation** : en dessous. **Rouler** : fermer l'échéance proche et ouvrir la suivante. En contango, le long y perd."],
 ["Ratio de variance minimale","`h* = ρ·σ_S / σ_F`, puis `N* = h*·Q_exposée / Q_contrat`."],
 ["Couvrir des actions","`N = (β − β_cible)·V_portefeuille / V_future`. N positif : on **vend** les contrats."],
 ["Exemple chiffré","σ_S = 3,2 %, σ_F = 4 %, ρ = 0,8 : `h* = 0,64`. Pour 100 000 barils et des contrats de 1 000 : 64 contrats."]]},
{id:"d_zero",nom:"Taux zéro, forwards et conventions",d:4,cards:[
 ["Composition","`R_continu = m·ln(1 + R_m/m)`. 5 % annuel vaut 4,879 % en continu."],
 ["Courbe zéro et forwards","Le taux zéro actualise un flux unique. Forward entre T1 et T2 : `(R2·T2 − R1·T1)/(T2 − T1)`. Zéro 1 an 3 %, 2 ans 4 % : forward 5 %."],
 ["Bootstrap","On part des maturités courtes, puis chaque obligation à coupons livre le taux zéro suivant : c'est le seul inconnu de son prix."],
 ["Décompte des jours","**ACT/360** (monétaire), **ACT/365**, **30/360** (obligataire). Coupon couru = coupon × fraction d'année écoulée."]]},
{id:"d_duration",nom:"Duration et convexité",d:4,cards:[
 ["Macaulay et modifiée","D = moyenne des dates pondérée par les valeurs actuelles. En composition annuelle : `D_mod = D/(1+y)`. En continu, D sert directement."],
 ["L'approximation","`ΔP ≈ −D_mod·P·Δy + ½·C·P·Δy²`. **DV01** : perte pour +1 bp, soit `D_mod·P·0,0001`."],
 ["Couvrir un portefeuille","`N = P·D_P / (V_F·D_F)` contrats à vendre."]]},
{id:"d_swap",nom:"Swaps et avantage comparatif",d:5,cards:[
 ["La mécanique","Fixe contre variable sur un notionnel jamais échangé ; seul le net circule."],
 ["Avantage comparatif","A emprunte à 4 % fixe ou Euribor + 0,1 ; B à 5,2 % ou Euribor + 0,6. L'écart est de 1,2 en fixe, 0,5 en variable : **0,7 % à se partager**."],
 ["Valoriser","Payeur du fixe : `V = B_variable − B_fixe`. Juste après un paiement, la jambe variable vaut le nominal."]]},
{id:"d_options",nom:"Options : bornes et parité",d:4,cards:[
 ["Bornes sans modèle","Sans dividende : `c ≥ max(S − K·e^(−rT), 0)` et `p ≥ max(K·e^(−rT) − S, 0)`."],
 ["Parité","`c + K·e^(−rT) = p + S`. Avec dividendes actualisés D : `c + D + K·e^(−rT) = p + S`."],
 ["Exercice anticipé","Un call américain sans dividende ne s'exerce jamais avant l'échéance : mieux vaut le vendre. Un put américain, parfois si."]]},
{id:"d_strat",nom:"Stratégies et payoffs",d:4,cards:[
 ["Spreads","**Bull spread** : achat call K1, vente call K2. Gain max `K2 − K1 − coût`."],
 ["Butterfly","Call K1, moins deux calls K2, plus call K3 (strikes équidistants) : un pari sur le calme, à perte bornée."],
 ["Box","Bull spread en calls + bear spread en puts : paie `K2 − K1` quoi qu'il arrive. C'est un prêt : il vaut `(K2−K1)·e^(−rT)`."]]},
{id:"d_credit",nom:"Risque de crédit",d:5,cards:[
 ["Intensité de défaut","`λ ≈ spread / (1 − R)`, R étant le taux de recouvrement. Survie à T : `e^(−λT)`."],
 ["Exemple chiffré","Spread 200 bps, recouvrement 40 % : λ = 3,33 %. Probabilité de défaut à 5 ans : `1 − e^(−0,167) = 15,4 %`."],
 ["Contrepartie","**CVA** = somme actualisée de (perte en cas de défaut × exposition attendue × probabilité de défaut de la période)."]]},
{id:"d_arbre",nom:"Arbre binomial",d:5,cards:[
 ["Répliquer","Δ actions et un emprunt reproduisent l'option dans les deux états : `Δ = (f_u − f_d)/(S_u − S_d)`."],
 ["Probabilité risque neutre","`p = (e^(rΔt) − d)/(u − d)` puis `f = e^(−rΔt)·[p·f_u + (1−p)·f_d]`."],
 ["Exemple chiffré","S = 50, puis 55 ou 45, call 52, r = 4 %, 6 mois : p = 0,601, call = 1,77, Δ = 0,3."],
 ["Américaine","À chaque nœud, on garde le maximum entre exercer et attendre, en remontant l'arbre."]]},
{id:"d_bs",nom:"Black-Scholes-Merton",d:6,cards:[
 ["Les hypothèses","Cours lognormal, volatilité et taux constants, pas de frais, couverture continue."],
 ["La formule","`c = S·N(d1) − K·e^(−rT)·N(d2)`, `p = K·e^(−rT)·N(−d2) − S·N(−d1)`, avec `d1 = [ln(S/K) + (r + σ²/2)T]/(σ√T)` et `d2 = d1 − σ√T`."],
 ["Exemple chiffré","S = K = 100, r = 3 %, σ = 20 %, 1 an : d1 = 0,25, d2 = 0,05, call = 9,41, put = 6,46."],
 ["Lire les N","`N(d2)` : probabilité risque neutre d'exercer le call. `N(d1)` : son delta."]]},
{id:"d_greeks",nom:"Les grecques en pratique",d:6,cards:[
 ["Approximation","`Δf ≈ Δ·ΔS + ½·Γ·ΔS² + ν·Δσ + Θ·Δt`."],
 ["Neutraliser","Gamma d'abord, avec une autre option, puis delta avec le sous-jacent (qui n'a pas de gamma)."],
 ["Gamma contre thêta","Pour un portefeuille delta-neutre : `Θ + ½σ²S²Γ = r·Π`. Gagner du gamma, c'est payer du thêta."]]},
];

export const DERIV_MCQ = {
d_forward:[
 [3,"À la signature, la valeur d'un forward au prix du marché est…",["nulle","égale au spot","égale à la prime","égale à K"],"K est choisi pour que personne n'ait à payer."],
 [3,"Différence principale entre un future et un forward ?",["le règlement quotidien des gains et pertes","le future donne un droit et non une obligation","le forward se négocie uniquement en Bourse","le forward exige une marge chaque soir"],"Le future est réglé chaque soir par la chambre de compensation."],
 [4,"Le risque de contrepartie est surtout porté par…",["le forward de gré à gré","le future compensé en chambre","l'action détenue au comptant","l'obligation d'État à un mois"],"Sans chambre ni marge quotidienne, le gain peut ne jamais être payé."],
],
d_marge:[
 [3,"Après un appel de marge, le compte doit revenir…",["à la marge initiale","à la marge de maintenance","à la moitié de l'initiale","à la valeur du contrat"],"Remonter seulement au seuil ne suffit pas."],
 [4,"Qui peut recevoir un appel de marge sur un future ?",["l'acheteur comme le vendeur","uniquement le vendeur","uniquement l'acheteur","la chambre de compensation"],"Chacun peut perdre : les deux déposent une marge."],
 [4,"Une position longue sur future reçoit de la marge quand…",["le cours du future monte","le cours du future baisse","la volatilité s'envole","l'échéance approche"],"Le gain du jour est crédité au long, débité au court."],
],
d_portage:[
 [4,"Un marché à terme très au-dessus du coût de portage permet…",["d'acheter comptant et de vendre à terme","de vendre comptant et d'acheter à terme","d'acheter le future et un put dessus","d'attendre l'échéance sans rien faire"],"Cash and carry : on encaisse l'excès sans risque."],
 [4,"Une hausse du dividende attendu fait le prix forward…",["baisser","monter","rester égal","doubler"],"Le porteur de l'action touche le dividende, pas celui du forward."],
 [5,"Le **convenience yield** fait que le future d'une matière première est…",["inférieur au coût de portage complet","supérieur au coût de portage complet","toujours égal au cours au comptant","indépendant des coûts de stockage"],"Détenir le physique a une valeur que le future ne donne pas."],
],
d_couv:[
 [3,"Une compagnie aérienne qui achètera du kérosène dans 3 mois se couvre en…",["achetant des futures","vendant des futures","vendant des calls","achetant des puts"],"Elle craint une hausse : la position longue compense le surcoût."],
 [4,"Une couverture **courte** profite d'une base (spot − future) qui…",["monte jusqu'au débouclage","baisse jusqu'au débouclage","reste nulle tout du long","change de signe à la fin"],"Prix net de la vente : F₁ + base finale."],
 [4,"Couvrir du kérosène avec des futures sur gazole, c'est…",["une couverture croisée, avec du risque de base","une couverture parfaite, sans risque résiduel","un arbitrage sans risque entre deux produits","une spéculation qui ajoute toujours du risque"],"Les deux prix sont liés sans être identiques : ρ < 1."],
 [3,"Un marché à terme est en **contango** quand les échéances lointaines cotent…",["au-dessus du comptant","en dessous du comptant","exactement au comptant","sans aucune liquidité"],"La courbe des futures monte avec l'échéance."],
 [3,"En **backwardation**, la courbe des futures est…",["décroissante avec l'échéance","croissante avec l'échéance","plate sur toutes les dates","en cloche autour d'un an"],"Souvent le signe d'un convenience yield élevé."],
 [5,"Long en futures, tu **roules** en contango et le spot ne bouge pas. Tu…",["perds : le contrat suivant est plus cher","gagnes : le contrat suivant est moins cher","ne gagnes ni ne perds rien au roulement","paies seulement des frais, sans effet prix"],"Chaque contrat acheté cher redescend vers le spot."],
 [4,"**Rouler** une couverture, c'est…",["clore l'échéance proche et ouvrir la suivante","prendre livraison puis racheter le même contrat","doubler les contrats juste avant l'échéance","remplacer les futures par des options d'achat"],"On prolonge la couverture au-delà du contrat en cours."],
 [4,"À l'échéance, la base d'un future sur le même actif que le spot…",["converge vers zéro","atteint son maximum","vaut le taux sans risque","vaut le coût de stockage"],"Sinon on achèterait le moins cher pour vendre l'autre."],
 [3,"Un producteur de blé qui craint une baisse des prix…",["vend des futures","achète des futures","achète des calls","vend des puts"],"Il gagne sur sa position courte ce qu'il perd sur sa récolte."],
 [4,"Le ratio optimal h* est le plus proche de zéro quand…",["la corrélation spot-future est nulle","la corrélation spot-future vaut un","le future est très liquide","l'échéance est très courte"],"h* = ρ·σ_S/σ_F : sans corrélation, couvrir n'apporte rien."],
 [4,"Le **risque de base** vient de…",["l'écart incertain entre spot et future","la marge initiale demandée au départ","la commission payée à la chambre","la prime de l'option de couverture"],"La base au moment du débouclage n'est pas connue à l'avance."],
],
d_zero:[
 [3,"Pour un même placement, le taux en composition continue est…",["plus bas que le taux annuel","plus haut que le taux annuel","égal au taux annuel","égal au taux mensuel"],"Les intérêts se composent sans arrêt : un taux plus faible suffit."],
 [4,"Avec une courbe zéro croissante, les forwards sont…",["au-dessus des taux zéro","en dessous des taux zéro","égaux aux taux zéro","toujours négatifs"],"Le taux zéro est une moyenne des forwards : pour monter, la marge doit être plus haute."],
 [3,"La convention **ACT/360** compte…",["les jours réels sur une année de 360 jours","des mois de 30 jours sur une année de 360","les jours réels sur une année de 365 jours","360 jours ouvrés par an de cotation"],"D'où un intérêt un peu plus élevé qu'en ACT/365."],
],
d_duration:[
 [3,"À maturité égale, un coupon plus élevé donne une duration…",["plus courte","plus longue","identique","nulle"],"Une plus grande part de la valeur est reçue tôt."],
 [4,"La convexité positive d'une obligation classique…",["profite au détenteur dans les deux sens","pénalise le détenteur dans les deux sens","n'a d'effet que si les taux montent","n'a d'effet que si les taux baissent"],"Le prix baisse moins et monte plus que ne le dit la duration."],
],
d_swap:[
 [4,"Le gain total d'un swap d'avantage comparatif vaut…",["l'écart des écarts fixe et variable","la somme des deux taux fixes","le taux variable de l'emprunteur","la différence des notionnels"],"On compare l'écart en fixe à l'écart en variable."],
 [4,"Payer le fixe et recevoir le variable revient à parier sur…",["une hausse des taux","une baisse des taux","une courbe immobile","un défaut de la banque"],"Ce que tu reçois monte avec les taux, ce que tu paies ne bouge pas."],
 [5,"Un swap payeur fixe équivaut à…",["long taux variable, court taux fixe","long deux obligations à taux fixe","court deux obligations flottantes","long un future sur actions"],"V = B_variable − B_fixe."],
],
d_options:[
 [3,"Un call vaut au plus…",["le prix du sous-jacent","le strike actualisé","le strike moins le spot","la moitié du spot"],"Personne ne paierait plus cher le droit d'acheter que l'actif lui-même."],
 [4,"Quand la volatilité monte, call et put…",["prennent tous deux de la valeur","perdent tous deux de la valeur","évoluent en sens opposés","ne changent pas de valeur"],"La perte est bornée, le gain non : la dispersion profite à l'acheteur."],
 [5,"Un put américain sur action sans dividende peut s'exercer tôt car…",["encaisser le strike tôt rapporte des intérêts","le put perd sa valeur temps au comptant","le dividende va tomber la semaine prochaine","la parité l'impose à chaque date"],"Très dans la monnaie, mieux vaut toucher K et le placer."],
],
d_strat:[
 [3,"Le **butterfly** acheté gagne le plus si le cours finit…",["sur le strike du milieu","très au-dessus de K3","très en dessous de K1","à zéro exactement"],"Son payoff est un pic centré sur K2."],
 [4,"Un **strangle** coûte moins qu'un straddle car ses options sont…",["hors de la monnaie","dans la monnaie","sans échéance","de strike identique"],"Il faut un plus grand mouvement pour gagner."],
],
d_credit:[
 [4,"À spread égal, un recouvrement plus élevé implique une probabilité de défaut…",["plus forte","plus faible","inchangée","nulle"],"λ ≈ spread/(1−R) : on perd moins à chaque défaut, il en faut plus."],
 [5,"Le **CVA** augmente quand…",["l'exposition et le spread de la contrepartie montent","la marge quotidienne devient obligatoire","le collatéral reçu augmente fortement","le contrat est compensé en chambre"],"Plus d'exposition et plus de défaut probable : ajustement plus grand."],
],
d_arbre:[
 [4,"La probabilité risque neutre p dépend…",["de u, d et du taux sans risque","de l'avis des analystes sur la hausse","du rendement attendu de l'action","du strike de l'option évaluée"],"Le rendement espéré réel n'intervient pas."],
 [5,"Dans un arbre, une option américaine vaut à chaque nœud…",["le max entre exercice et continuation","la moyenne des deux nœuds suivants","toujours sa valeur d'exercice","la valeur de l'européenne seule"],"On compare les deux choix en remontant."],
],
d_bs:[
 [4,"Dans Black-Scholes, quelle donnée n'est pas observable ?",["la volatilité future","le cours du jour","le strike du contrat","la date d'échéance"],"D'où la volatilité implicite, déduite des prix de marché."],
 [5,"Le rendement attendu de l'action dans la formule…",["n'apparaît pas","augmente le call","augmente le put","fixe le strike"],"La couverture élimine le risque : seul r compte."],
 [5,"`N(d2)` représente…",["la probabilité risque neutre d'exercice","le delta du call à la monnaie","la probabilité réelle de hausse","le prix actualisé du strike"],"Le delta du call est N(d1)."],
],
d_greeks:[
 [4,"Une position vendeuse d'options a en général…",["gamma négatif et thêta positif","gamma positif et thêta négatif","gamma et thêta tous deux nuls","delta toujours égal à un"],"Elle encaisse le temps qui passe et souffre des grands mouvements."],
 [4,"Le **véga** est maximal pour une option…",["à la monnaie et de longue échéance","très dans la monnaie et courte","très hors de la monnaie et courte","expirée depuis la veille au soir"],"L'incertitude y pèse le plus sur le prix."],
 [5,"Pour annuler le gamma, il faut traiter…",["une autre option","des actions","des forwards","du cash"],"Les actions et forwards ont un gamma nul."],
],
};

/* ---------- Problèmes à chiffres régénérés ---------- */
const ri = (a, b, step = 1) => a + step * Math.floor(Math.random() * (Math.floor((b - a) / step + 1e-9) + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
const f = (x, n = 2) => Number(x.toFixed(n)).toLocaleString('fr-FR', { maximumFractionDigits: n });
const ex = Math.exp;
export const Phi = x => { // fonction de répartition normale, précise à 1e-7
  const t = 1 / (1 + .2316419 * Math.abs(x));
  const tail = .3989422804014327 * ex(-x * x / 2) * t * (.319381530 + t * (-.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
  return x >= 0 ? 1 - tail : tail;
};
// k : nom du problème, p : ses données (relues par la vérification Python)
const num = (u, d, k, p, q, a, unit, e, tol) => ({ type: 'num', dom: 'fin', u, d, k, p, q, a, unit, e, tol: tol ?? Math.max(.02, Math.abs(a) * .004), id: 'gen' });
const side = () => pick([1, -1]), word = s => s > 0 ? 'acheteur (long)' : 'vendeur (short)';

// Compte de marge jour par jour : s = 1 (long) ou −1 (short), marges par contrat
export function marginPath({ s, n, Q, F0, IM, MM, closes }) {
  let prev = F0, bal = n * IM;
  return closes.map(c => {
    const gain = Math.round(s * (c - prev) * n * Q * 100) / 100, avant = bal + gain;
    const appel = avant < n * MM ? n * IM - avant : 0;
    prev = c; bal = avant + appel;
    return { c, gain, avant, appel, apres: bal };
  });
}
export function hedge(rho, sS, sF, Qa, Qc) {
  const h = rho * sS / sF;
  return { h, n: h * Qa / Qc, variance: rho * rho };
}
function marginItem(kind) {
  let p, days;
  do {
    const Q = pick([100, 500, 1000]), IM = Q * pick([5, 6]), F0 = ri(60, 120, 5), closes = [];
    for (let i = 0, c = F0; i < 3; i++) closes.push(c = Math.round((c + ri(-12, 8) / 10) * 10) / 10);
    p = { s: side(), n: ri(2, 6), Q, F0, IM, MM: IM * .75, closes };
    days = marginPath(p);
  } while (days.filter(d => d.appel > 0).length !== 1);
  const k = days.findIndex(d => d.appel > 0), call = kind === 'margin_call';
  const e = [`Dépôt : ${p.n} × ${f(p.IM)} = ${f(p.n * p.IM)} € ; seuil de maintenance : ${f(p.n * p.MM)} €.`, ...days.map((d, i) =>
    `Soir ${i + 1} : ${d.gain >= 0 ? '+' : '−'}${f(Math.abs(d.gain))} → ${f(d.avant)} €${d.appel ? `, sous le seuil : appel de ${f(d.appel)} €, retour à ${f(d.apres)} €` : ''}`)].join('\n');
  const q = `Tu es **${word(p.s)}** de **${p.n} contrats** de **${f(p.Q)} unités** à **${f(p.F0)} €**. Par contrat : marge initiale **${f(p.IM)} €**, maintenance **${f(p.MM)} €**. Clôtures : **${p.closes.map(c => f(c)).join(' €, ')} €**. ${call ? `Montant de l'appel de marge le soir ${k + 1}, en € ?` : 'Solde du compte après le 3e soir, appels versés, en € ?'}`;
  return num('d_marge', 4, kind, p, q, call ? days[k].appel : days[2].apres, '€', e, .5);
}
// Forward avec coûts de stockage et revenu, en composition annuelle
function carry() {
  const S = ri(50, 150, 5), r = ri(3, 8), T = pick([.5, 1, 2]), C = ri(1, 6), D = ri(0, 5), tC = T / 2, tD = T / 2;
  const U = C / (1 + r / 100) ** tC, I = D / (1 + r / 100) ** tD, F = (S + U - I) * (1 + r / 100) ** T;
  const enonce = `Actif au comptant : **${S} €**. Stockage : **${C} €** par unité, payé dans **${f(tC)} an**.${D ? ` Revenu : **${D} €** reçu dans **${f(tD)} an**.` : ''} Taux **${r} %** (composition annuelle), échéance **${f(T)} an(s)**.`;
  const etapes = `1. VA des coûts : ${C} / ${f(1 + r / 100)}^${f(tC)} = ${f(U, 3)}\n2. VA des revenus : ${f(I, 3)}\n3. F = (${S} + ${f(U, 3)} − ${f(I, 3)}) × ${f(1 + r / 100)}^${f(T)} = ${f(F)} €`;
  return { p: { S, r, T, C, D, tC, tD }, F, enonce, etapes };
}
export const DERIV_GEN = [
  // Forwards et futures
  () => { const s = side(), K = ri(80, 120, 5), S = K + (ri(-25, 25, 5) || 5), n = ri(100, 1000, 100), a = s * (S - K) * n;
    return num('d_forward', 2, 'fwd_payoff', { s, K, S, n }, `Tu es **${word(s)}** d'un forward sur **${n}** titres au prix **${K} €**. À l'échéance le cours vaut **${S} €**. Gain ou perte, en € (avec le signe) ?`, a, '€', `${s > 0 ? '' : '−'}(${S} − ${K}) × ${n} = ${f(a)} €`, .5); },
  () => { const S = ri(80, 130, 5), K = ri(80, 130, 5), r = ri(2, 6), T = pick([.25, .5, .75, 1]), a = S - K * ex(-r / 100 * T);
    return num('d_forward', 4, 'fwd_value', { S, K, r, T }, `Long forward signé à **${K} €**, sans dividende. Le spot vaut **${S} €**, il reste **${f(T)} an**, r = **${r} %** (continu). Valeur du contrat, en € ?`, a, '€', `S − K·e^(−rT) = ${S} − ${K}·e^(−${f(r / 100 * T, 4)}) = ${f(a)} €`, .05); },
  // Appels de marge
  () => marginItem('margin_call'),
  () => marginItem('margin_bal'),
  // Couverture : chaîne complète h*, contrats, variance éliminée
  () => { const rho = pick([.7, .75, .8, .85, .9]), sF = ri(60, 95) / 100, sS = ri(40, 90) / 100, Qc = pick([1000, 5000, 42000]), Qa = ri(20, 60) * Qc + ri(0, 9) * Qc / 10;
    const h = hedge(rho, sS, sF, Qa, Qc);
    return num('d_couv', 4, 'n_from_stats', { rho, sS, sF, Qa, Qc }, `Tu couvres **${f(Qa)}** unités avec des futures de **${f(Qc)}**. σ_S = **${f(sS)}**, σ_F = **${f(sF)}**, ρ = **${f(rho)}**. Nombre optimal de contrats (arrondi à l'entier) ?`, h.n, 'contrats', `1. h* = ρ·σ_S/σ_F = ${f(rho)} × ${f(sS)} / ${f(sF)} = ${f(h.h, 3)}\n2. N* = h* × ${f(Qa)} / ${f(Qc)} = ${f(h.n, 1)} → ${f(Math.round(h.n), 0)} contrats\n3. Part de variance éliminée : ρ² = ${f(h.variance * 100, 0)} %`, .51); },
  () => { const rho = pick([.5, .6, .7, .75, .8, .85, .9, .95]), sF = ri(60, 95) / 100, sS = ri(40, 90) / 100, a = rho * rho * 100;
    return num('d_couv', 3, 'var_elim', { rho }, `Couverture au ratio optimal : σ_S = **${f(sS)}**, σ_F = **${f(sF)}**, ρ = **${f(rho)}**. Quelle part de la variance élimines-tu, en % ?`, a, '%', `La part éliminée est ρ² = ${f(rho)}² = ${f(a)} %. Les volatilités fixent h*, pas cette part.`, .6); },
  // Coûts de stockage et revenus, composition annuelle
  () => { const c = carry(); return num('d_portage', 4, 'f_carry', c.p, `${c.enonce} Prix à terme théorique, en € ?`, c.F, '€', c.etapes, .06); },
  () => { const c = carry(), ecart = pick([-1, 1]) * ri(2, 8), Fm = Math.round(c.F) + ecart, a = Math.abs(Fm - c.F), cher = Fm > c.F;
    return num('d_portage', 5, 'arb_carry', { ...c.p, Fm }, `${c.enonce} Le marché cote un prix à terme de **${f(Fm)} €**. Monte l'arbitrage : quel profit certain par unité à l'échéance, en € ?`, a, '€', `${c.etapes}\nLe terme est trop ${cher ? 'cher' : 'bas'}. ${cher
      ? 'Aujourd’hui : emprunter, acheter comptant, financer les coûts, vendre à terme (cash and carry).'
      : 'Aujourd’hui : vendre ou prêter l’actif détenu, placer le produit et les coûts économisés, acheter à terme (cash and carry inversé).'}\nProfit : |${f(Fm)} − ${f(c.F)}| = ${f(a)} €`, .06); },
  () => { const F0 = ri(50, 90, 5), Q = pick([100, 500, 1000]), IM = Q * pick([4, 5, 6]), MM = IM * .75, s = side(), a = F0 - s * (IM - MM) / Q;
    return num('d_marge', 4, 'margin_price', { F0, Q, IM, MM, s }, `Tu es **${word(s)}** d'un future portant sur **${f(Q)} unités** à **${F0} €**. Marge initiale **${f(IM)} €**, maintenance **${f(MM)} €**. À partir de quel cours du future es-tu appelé ?`, a, '€', `Perte tolérée ${f(IM - MM)} €, soit ${f((IM - MM) / Q)} € par unité : ${F0} ${s > 0 ? '−' : '+'} ${f((IM - MM) / Q)} = ${f(a)}`, .01); },
  // Coût de portage
  () => { const S = ri(40, 200, 5), r = ri(2, 7), T = pick([.25, .5, 1, 1.5, 2]), a = S * ex(r / 100 * T);
    return num('d_portage', 3, 'f_simple', { S, r, T }, `Actif sans revenu à **${S} €**, r = **${r} %** continu. Prix forward à **${f(T)} an(s)** ?`, a, '€', `${S}·e^(${f(r / 100, 2)}×${f(T)}) = ${f(a)} €`, .05); },
  () => { const S = ri(2000, 6000, 100), r = ri(2, 6), q = ri(1, 4), T = pick([.25, .5, 1]), a = S * ex((r - q) / 100 * T);
    return num('d_portage', 4, 'f_yield', { S, r, q, T }, `Indice à **${f(S)}** points, r = **${r} %**, rendement en dividendes **${q} %** (continus). Future à **${f(T)} an** ?`, a, 'pts', `${S}·e^((${r} % − ${q} %)×${f(T)}) = ${f(a)}`, .6); },
  () => { const S = ri(50, 150, 5), D = ri(1, 4), r = ri(3, 8), I = D * ex(-r / 100 * .5), a = (S - I) * ex(r / 100);
    return num('d_portage', 5, 'f_income', { S, D, r, tD: .5, T: 1 }, `Action à **${S} €** qui versera **${D} €** de dividende dans 6 mois. r = **${r} %** continu. Prix forward à 1 an ?`, a, '€', `I = ${D}·e^(−r/2) = ${f(I, 3)} ; F = (${S} − ${f(I, 3)})·e^(r) = ${f(a)} €`, .06); },
  () => { const S = ri(60, 100, 2), r = ri(2, 6), u = ri(1, 4), T = pick([.5, 1]), U = u * ex(-r / 100 * T), a = (S + U) * ex(r / 100 * T);
    return num('d_portage', 5, 'f_storage', { S, r, u, T }, `Matière première à **${S} €**. Le stockage coûte **${u} €** par unité, payé à l'échéance dans **${f(T)} an**. r = **${r} %** continu. Prix à terme sans convenience yield ?`, a, '€', `(S + U)·e^(rT) avec U = ${u}·e^(−rT) = ${f(U, 3)} : ${f(a)} €`, .06); },
  () => { const S = pick([1.06, 1.09, 1.12, 1.18]), rd = ri(3, 6), rf = ri(1, 3), T = pick([.25, .5, 1]), a = S * ex((rd - rf) / 100 * T);
    return num('d_portage', 4, 'f_fx', { S, rd, rf, T }, `EUR/USD à **${f(S)}** (dollars pour 1 €). Taux USD **${rd} %**, taux EUR **${rf} %** continus. Cours à terme à **${f(T)} an** (4 décimales) ?`, a, '', `${f(S)}·e^((${rd} % − ${rf} %)×${f(T)}) = ${f(a, 4)}`, .0008); },
  // Couverture
  () => { const sS = ri(20, 45) / 10, sF = ri(25, 50) / 10, rho = ri(60, 95, 5) / 100, a = rho * sS / sF;
    return num('d_couv', 3, 'h_star', { sS, sF, rho }, `Volatilité des variations du spot **${f(sS)} %**, du future **${f(sF)} %**, corrélation **${f(rho)}**. Ratio de couverture optimal ?`, a, '', `h* = ρ·σ_S/σ_F = ${f(rho)} × ${f(sS)}/${f(sF)} = ${f(a, 3)}`, .006); },
  () => { const h = ri(60, 95, 5) / 100, Qa = ri(1, 9) * 100000, Qc = pick([1000, 42000, 5000]), a = h * Qa / Qc;
    return num('d_couv', 4, 'n_contracts', { h, Qa, Qc }, `Tu dois couvrir **${f(Qa)}** unités avec des contrats de **${f(Qc)}**, ratio optimal **${f(h)}**. Nombre de contrats (arrondi à l'entier) ?`, a, 'contrats', `${f(h)} × ${f(Qa)} / ${f(Qc)} = ${f(a)} → ${f(Math.round(a), 0)} contrats`, .51); },
  () => { const V = ri(10, 80, 5) * 1e6, beta = ri(8, 16) / 10, cible = pick([0, .5]), F = ri(4000, 6000, 100), m = 10, a = (beta - cible) * V / (F * m);
    return num('d_couv', 5, 'beta_hedge', { V, beta, cible, F, m }, `Portefeuille actions de **${f(V / 1e6)} M€**, bêta **${f(beta)}**. Future sur indice à **${f(F)}** points, 10 € par point. Combien de contrats vendre pour un bêta de **${f(cible)}** ?`, a, 'contrats', `(${f(beta)} − ${f(cible)}) × ${f(V)} / (${f(F)} × 10) = ${f(a)} → ${f(Math.round(a), 0)} contrats`, .51); },
  // Taux zéro et conventions
  () => { const R = ri(3, 12), m = pick([1, 2, 4]), a = m * Math.log(1 + R / 100 / m) * 100;
    return num('d_zero', 3, 'to_cont', { R, m }, `Un taux de **${R} %** composé **${m === 1 ? 'annuellement' : m === 2 ? 'semestriellement' : 'trimestriellement'}** équivaut à quel taux continu, en % (3 décimales) ?`, a, '%', `${m}·ln(1 + ${R} %/${m}) = ${f(a, 3)} %`, .006); },
  () => { const R1 = ri(20, 45) / 10, R2 = R1 + pick([.3, .5, .8, -.4]), T1 = pick([1, 2]), T2 = T1 + pick([1, 2]), a = (R2 * T2 - R1 * T1) / (T2 - T1);
    return num('d_zero', 4, 'fwd_rate', { R1, R2: +R2.toFixed(2), T1, T2 }, `Taux zéro continus : **${f(R1)} %** à **${T1} an(s)**, **${f(R2)} %** à **${T2} ans**. Taux forward entre ${T1} et ${T2} ans, en % ?`, a, '%', `(${f(R2)}×${T2} − ${f(R1)}×${T1}) / ${T2 - T1} = ${f(a, 3)} %`, .01); },
  () => { const r1 = ri(20, 45) / 10, c = ri(3, 7), y2 = r1 + pick([.4, .6, 1]), P = c * ex(-r1 / 100) + (100 + c) * ex(-y2 / 100 * 2), Pr = +P.toFixed(3), a = -Math.log((Pr - c * ex(-r1 / 100)) / (100 + c)) / 2 * 100;
    return num('d_zero', 6, 'bootstrap', { r1, c, P: Pr }, `Taux zéro 1 an **${f(r1)} %** (continu). Une obligation 2 ans, nominal 100, coupon annuel **${c} %**, cote **${f(Pr, 3)}**. Taux zéro 2 ans continu, en % ?`, a, '%', `${f(Pr, 3)} = ${c}·e^(−r1) + ${100 + c}·e^(−2·r2) ⇒ r2 = ${f(a, 3)} %`, .012); },
  () => { const c = ri(3, 8), j = ri(20, 170, 10), a = 100 * c / 100 * j / 360;
    return num('d_zero', 3, 'accrued', { c, j }, `Obligation de nominal 100, coupon annuel **${c} %**, base **30/360**. **${j} jours** se sont écoulés depuis le dernier coupon. Coupon couru ?`, a, '', `${c} × ${j}/360 = ${f(a, 4)}`, .006); },
  () => { const N = ri(5, 50, 5), K = ri(25, 45) / 10, L = K + pick([-.8, -.5, .4, .7, 1.1]), j = pick([90, 91, 92, 180]), t = j / 360, a = N * 1e6 * (L - K) / 100 * t / (1 + L / 100 * t) / 1000;
    return num('d_zero', 6, 'fra', { N, K, L: +L.toFixed(2), j }, `FRA : tu as **acheté** (tu paies le fixe) à **${f(K)} %** sur **${N} M€**, période de **${j} jours** (ACT/360). Le taux de référence sort à **${f(L)} %**. Montant reçu en début de période, en k€ (négatif si tu paies) ?`, a, 'k€', `N × (L − K) × ${j}/360 / (1 + L × ${j}/360) = ${f(a, 2)} k€`, Math.max(.06, Math.abs(a) * .004)); },
  // Duration
  () => { const D = ri(20, 90) / 10, P = ri(5, 60, 5), a = D * P * 1e6 * 1e-4;
    return num('d_duration', 3, 'dv01', { D, P }, `Portefeuille de **${P} M€**, duration modifiée **${f(D)}**. DV01, en € (valeur perdue pour +1 bp) ?`, a, '€', `${f(D)} × ${P} M€ × 0,0001 = ${f(a)} €`, 1); },
  () => { const D = ri(40, 90) / 10, C = ri(30, 90), dy = pick([-150, -100, 100, 150, 200]), a = (-D * dy / 1e4 + .5 * C * (dy / 1e4) ** 2) * 100;
    return num('d_duration', 4, 'dur_conv', { D, C, dy }, `Duration modifiée **${f(D)}**, convexité **${C}**. Les taux bougent de **${dy > 0 ? '+' : ''}${dy} bps**. Variation du prix, en % (2 décimales, avec le signe) ?`, a, '%', `−D·Δy + ½·C·Δy² = ${f(a, 3)} %`, .02); },
  () => { const c = ri(3, 8), y = ri(3, 8), n = 3; let p = 0, tw = 0; for (let t = 1; t <= n; t++) { const v = (t < n ? c : 100 + c) / (1 + y / 100) ** t; p += v; tw += t * v; } const a = tw / p;
    return num('d_duration', 5, 'macaulay', { c, y, n }, `Obligation **3 ans**, coupon annuel **${c} %**, rendement **${y} %**. Duration de Macaulay, en années (3 décimales) ?`, a, 'ans', `Σ t·VA(flux) / prix = ${f(tw, 3)} / ${f(p, 3)} = ${f(a, 3)}`, .006); },
  () => { const P = ri(10, 60, 5) * 1e6, DP = ri(40, 90) / 10, VF = ri(105, 135, 5) * 1000, DF = ri(60, 95) / 10, a = P * DP / (VF * DF);
    return num('d_duration', 5, 'dur_hedge', { P, DP, VF, DF }, `Portefeuille obligataire **${f(P / 1e6)} M€**, duration **${f(DP)}**. Le future vaut **${f(VF)} €** par contrat, duration du sous-jacent **${f(DF)}**. Contrats à vendre pour annuler la duration ?`, a, 'contrats', `${f(P)} × ${f(DP)} / (${f(VF)} × ${f(DF)}) = ${f(a)} → ${f(Math.round(a), 0)} contrats`, .51); },
  // Swaps
  () => { const fa = ri(30, 45) / 10, va = ri(0, 3) / 10, dF = ri(10, 16) / 10, dV = ri(2, 6) / 10, fb = fa + dF, vb = va + dV, a = dF - dV;
    return num('d_swap', 4, 'comp_adv', { fa, va, fb: +fb.toFixed(1), vb: +vb.toFixed(1) }, `A emprunte à **${f(fa)} %** fixe ou **Euribor + ${f(va)} %**. B à **${f(fb)} %** fixe ou **Euribor + ${f(vb)} %**. Gain total à partager grâce à un swap, en % ?`, a, '%', `(${f(fb)} − ${f(fa)}) − (${f(vb)} − ${f(va)}) = ${f(a)} %`, .005); },
  () => { const fa = ri(30, 45) / 10, dF = pick([1.2, 1.4, 1.6]), dV = pick([.4, .6]), bank = pick([0, .1, .2]), fb = fa + dF, a = fb - (dF - dV - bank) / 2;
    return num('d_swap', 5, 'swap_rate_b', { fa, fb: +fb.toFixed(1), dV, bank }, `A : fixe **${f(fa)} %** ou Euribor. B : fixe **${f(fb)} %** ou Euribor + **${f(dV)} %**. B veut du fixe. La banque prend **${f(bank)} %** et le reste du gain est partagé à parts égales. Taux fixe net final de B, en % ?`, a, '%', `Gain ${f(dF)} − ${f(dV)} = ${f(dF - dV)}, moins la banque : ${f(dF - dV - bank)}. B : ${f(fb)} − la moitié = ${f(a, 3)} %`, .006); },
  () => { const N = ri(10, 100, 10), K = ri(20, 45) / 10, L = ri(20, 45) / 10, z1 = ri(20, 40) / 10, t = .5, Bfix = N * (K / 100 * t) * ex(-z1 / 100 * t) + N * (1 + K / 100 * t) * ex(-(z1 + .3) / 100 * 1), Bfl = N * (1 + L / 100 * t) * ex(-z1 / 100 * t), a = (Bfl - Bfix) * 1000;
    return num('d_swap', 6, 'swap_value', { N, K, L, z1, z2: +(z1 + .3).toFixed(1) }, `Swap de **${N} M€**, tu **paies** le fixe **${f(K)} %** semestriel. Il reste 2 paiements (6 mois et 1 an). Variable déjà fixé pour le prochain : **${f(L)} %**. Zéro continus : **${f(z1)} %** (6 mois), **${f(z1 + .3)} %** (1 an). Valeur pour toi, en k€ ?`, a, 'k€', `B_var = N(1 + L/2)·e^(−0,5·z1) ; B_fixe = les coupons actualisés plus le nominal. V = B_var − B_fixe = ${f(a, 1)} k€`, Math.max(2, Math.abs(a) * .005)); },
  // Options : bornes et parité
  () => { const S = ri(40, 120, 2), K = S - ri(2, 10), r = ri(3, 10), T = pick([.5, 1]), a = S - K * ex(-r / 100 * T);
    return num('d_options', 4, 'lb_call', { S, K, r, T }, `Call européen, S = **${S}**, K = **${K}**, r = **${r} %** continu, **${f(T)} an**, sans dividende. Borne inférieure de son prix ?`, a, '€', `S − K·e^(−rT) = ${f(a)} €`, .05); },
  () => { const K = ri(60, 120, 2), S = K - ri(8, 20), r = ri(2, 6), T = pick([.25, .5]), a = K * ex(-r / 100 * T) - S;
    return num('d_options', 4, 'lb_put', { S, K, r, T }, `Put européen, S = **${S}**, K = **${K}**, r = **${r} %** continu, **${f(T)} an**. Borne inférieure de son prix ?`, a, '€', `K·e^(−rT) − S = ${f(a)} €`, .05); },
  () => { const S = ri(80, 120, 5), K = ri(80, 120, 5), r = ri(2, 6), T = pick([.25, .5, 1]), c = +(Math.max(S - K * ex(-r / 100 * T), 0) + ri(3, 9)).toFixed(2), a = c - S + K * ex(-r / 100 * T);
    return num('d_options', 4, 'parity_put', { S, K, r, T, c }, `S = **${S}**, K = **${K}**, r = **${r} %** continu, **${f(T)} an**. Le call vaut **${f(c)} €**. Prix du put européen ?`, a, '€', `p = c − S + K·e^(−rT) = ${f(a)} €`, .05); },
  () => { const S = 100, K = ri(95, 105, 5), r = ri(2, 6), p = ri(5, 9), c0 = p + S - K * ex(-r / 100), ecart = pick([-2.5, -1.5, 1.5, 2.5]), c = +(c0 + ecart).toFixed(2), a = Math.abs(c - c0);
    return num('d_options', 5, 'parity_arb', { S, K, r, c, p }, `S = 100, K = **${K}**, r = **${r} %** continu, 1 an. Le call cote **${f(c)}**, le put **${f(p)}**. Profit d'arbitrage actualisé par unité, en € ?`, a, '€', `c + K·e^(−rT) = ${f(c + K * ex(-r / 100))} contre p + S = ${p + S} : écart ${f(a)} €`, .05); },
  // Stratégies
  () => { const K1 = ri(90, 100, 5), K2 = K1 + pick([10, 15, 20]), cost = ri(3, 8), ST = ri(K1 - 10, K2 + 10, 1), a = Math.min(Math.max(ST - K1, 0), K2 - K1) - cost;
    return num('d_strat', 3, 'bull', { K1, K2, cost, ST }, `Bull spread **${K1}/${K2}** acheté **${cost} €**. Le sous-jacent finit à **${ST}**. Profit à l'échéance (avec le signe) ?`, a, '€', `min(max(${ST} − ${K1}, 0), ${K2 - K1}) − ${cost} = ${a}`, .01); },
  () => { const K = ri(90, 110, 5), c = ri(4, 8), p = ri(3, 7), up = Math.random() < .5, a = up ? K + c + p : K - c - p;
    return num('d_strat', 3, 'straddle', { K, c, p, up: +up }, `Straddle acheté au strike **${K}** : call **${c} €**, put **${p} €**. Point mort **${up ? 'haut' : 'bas'}** ?`, a, '€', `${K} ${up ? '+' : '−'} (${c} + ${p}) = ${a}`, .01); },
  () => { const K = ri(90, 110, 5), w = pick([5, 10]), cost = ri(1, 3), ST = K + ri(-12, 12), a = Math.max(0, w - Math.abs(ST - K)) - cost;
    return num('d_strat', 4, 'butterfly', { K, w, cost, ST }, `Butterfly en calls **${K - w}/${K}/${K + w}** acheté **${cost} €**. Cours final **${ST}**. Profit (avec le signe) ?`, a, '€', `payoff = max(0, ${w} − |${ST} − ${K}|), moins ${cost} : ${a}`, .01); },
  () => { const K1 = ri(80, 100, 5), K2 = K1 + pick([10, 20]), r = ri(3, 8), T = pick([.5, 1, 2]), a = (K2 - K1) * ex(-r / 100 * T);
    return num('d_strat', 4, 'box', { K1, K2, r, T }, `Valeur d'un **box spread** européen **${K1}/${K2}**, échéance **${f(T)} an**, r = **${r} %** continu ?`, a, '€', `(${K2} − ${K1})·e^(−rT) = ${f(a)} €`, .03); },
  // Crédit
  () => { const s = ri(80, 500, 20), R = pick([20, 30, 40, 50]), a = s / 1e4 / (1 - R / 100) * 100;
    return num('d_credit', 3, 'hazard', { s, R }, `Spread de crédit **${s} bps**, recouvrement **${R} %**. Intensité de défaut annuelle approchée, en % ?`, a, '%', `λ ≈ ${s / 100} % / (1 − ${f(R / 100)}) = ${f(a)} %`, .03); },
  () => { const l = ri(1, 6), T = pick([2, 3, 5, 7]), a = (1 - ex(-l / 100 * T)) * 100;
    return num('d_credit', 4, 'cum_pd', { l, T }, `Intensité de défaut constante **${l} %** par an. Probabilité de défaut avant **${T} ans**, en % ?`, a, '%', `1 − e^(−${f(l / 100)}×${T}) = ${f(a)} %`, .05); },
  () => { const r = ri(2, 5), l = ri(2, 6), R = pick([30, 40, 50]), pd = 1 - ex(-l / 100), a = 100 * ex(-r / 100) * (1 - pd * (1 - R / 100));
    return num('d_credit', 5, 'risky_zc', { r, l, R }, `Zéro-coupon risqué 1 an, nominal 100. r = **${r} %** continu, intensité de défaut **${l} %**, recouvrement **${R} %** du nominal à l'échéance. Prix ?`, a, '', `100·e^(−r)·[1 − PD·(1 − R)] avec PD = ${f(pd * 100)} % : ${f(a)}`, .06); },
  // Arbre binomial
  () => { const S = ri(40, 120, 10), u = pick([1.1, 1.2]), d = pick([.9, .8]), r = ri(2, 6), T = pick([.25, .5, 1]), a = (ex(r / 100 * T) - d) / (u - d);
    return num('d_arbre', 4, 'p_rn', { u, d, r, T }, `Un pas de **${f(T)} an** : u = **${f(u)}**, d = **${f(d)}**, r = **${r} %** continu. Probabilité risque neutre de hausse ?`, a, '', `(e^(rΔt) − d)/(u − d) = ${f(a, 4)}`, .004); },
  () => { const S = ri(40, 120, 10), u = pick([1.1, 1.2]), d = pick([.9, .8]), r = ri(2, 6), T = pick([.5, 1]), K = S, call = Math.random() < .5, p = (ex(r / 100 * T) - d) / (u - d), pay = x => Math.max(call ? x - K : K - x, 0), a = ex(-r / 100 * T) * (p * pay(S * u) + (1 - p) * pay(S * d));
    return num('d_arbre', 5, 'tree1', { S, K, u, d, r, T, call: +call }, `Arbre à un pas : S = **${S}**, u = **${f(u)}**, d = **${f(d)}**, r = **${r} %**, **${f(T)} an**. Prix du **${call ? 'call' : 'put'}** européen de strike **${K}** ?`, a, '€', `p = ${f(p, 4)} ; f = e^(−rT)[p·${f(pay(S * u))} + (1−p)·${f(pay(S * d))}] = ${f(a, 3)}`, .03); },
  () => { const S = ri(40, 120, 10), u = pick([1.1, 1.2]), d = pick([.9, .8]), K = S, call = Math.random() < .5, pay = x => Math.max(call ? x - K : K - x, 0), a = (pay(S * u) - pay(S * d)) / (S * u - S * d);
    return num('d_arbre', 4, 'tree_delta', { S, K, u, d, call: +call }, `S = **${S}** monte à **${f(S * u)}** ou descend à **${f(S * d)}**. Delta du **${call ? 'call' : 'put'}** de strike **${K}** (avec le signe) ?`, a, '', `(f_u − f_d)/(S_u − S_d) = ${f(a, 4)}`, .004); },
  () => { const S = ri(40, 100, 10), u = 1.2, d = .8, r = ri(3, 8), K = S + pick([0, 2, 4]), dt = 1, p = (ex(r / 100) - d) / (u - d), disc = ex(-r / 100), pay = x => Math.max(K - x, 0);
    const node = x => { const hold = disc * (p * pay(x * u) + (1 - p) * pay(x * d)); return Math.max(pay(x), hold); };
    const a = Math.max(pay(S), disc * (p * node(S * u) + (1 - p) * node(S * d)));
    return num('d_arbre', 6, 'tree2_am', { S, K, u, d, r, dt }, `Arbre à **deux pas d'un an** : S = **${S}**, u = 1,2, d = 0,8, r = **${r} %** continu. Prix du put **américain** de strike **${K}** ?`, a, '€', `À chaque nœud : max(exercice, continuation). p = ${f(p, 4)} ; prix = ${f(a, 3)}`, .04); },
  // Black-Scholes
  () => { const S = ri(80, 120, 5), K = ri(80, 120, 5), r = ri(1, 5), s = ri(15, 45, 5), T = pick([.25, .5, 1]), d1 = (Math.log(S / K) + (r / 100 + (s / 100) ** 2 / 2) * T) / (s / 100 * Math.sqrt(T)), two = Math.random() < .5, a = two ? d1 - s / 100 * Math.sqrt(T) : d1;
    return num('d_bs', 4, 'bs_d', { S, K, r, s, T, two: +two }, `S = **${S}**, K = **${K}**, r = **${r} %**, σ = **${s} %**, T = **${f(T)} an**. Calcule **${two ? 'd2' : 'd1'}** (3 décimales).`, a, '', `d1 = [ln(S/K) + (r + σ²/2)T]/(σ√T) = ${f(d1, 4)}${two ? ` ; d2 = d1 − σ√T = ${f(a, 4)}` : ''}`, .006); },
  () => { const S = ri(80, 120, 5), K = ri(80, 120, 5), r = ri(1, 5), s = ri(15, 45, 5), T = pick([.25, .5, 1]), d1 = (Math.log(S / K) + (r / 100 + (s / 100) ** 2 / 2) * T) / (s / 100 * Math.sqrt(T)), d2 = d1 - s / 100 * Math.sqrt(T), n1 = +Phi(d1).toFixed(4), n2 = +Phi(d2).toFixed(4), call = Math.random() < .5,
    a = call ? S * n1 - K * ex(-r / 100 * T) * n2 : K * ex(-r / 100 * T) * (1 - n2) - S * (1 - n1);
    return num('d_bs', 5, 'bs_price', { S, K, r, s, T, call: +call }, `S = **${S}**, K = **${K}**, r = **${r} %**, T = **${f(T)} an**. On donne N(d1) = **${f(n1, 4)}** et N(d2) = **${f(n2, 4)}**. Prix du **${call ? 'call' : 'put'}** ?`, a, '€', call ? `S·N(d1) − K·e^(−rT)·N(d2) = ${f(a, 3)}` : `K·e^(−rT)·(1−N(d2)) − S·(1−N(d1)) = ${f(a, 3)}`, .05); },
  () => { const s = pick([.8, 1, 1.2, 1.5, 2, 2.5]), a = s * Math.sqrt(252);
    return num('d_bs', 3, 'vol_ann', { s }, `Écart-type des rendements quotidiens : **${f(s)} %**. Volatilité annuelle pour Black-Scholes (252 jours), en % ?`, a, '%', `${f(s)} × √252 = ${f(a)} %`, a * .012); },
  // Grecques
  () => { const D = ri(30, 70, 5) / 100, G = ri(2, 6) / 100, dS = pick([-3, -2, 2, 3]), a = D * dS + .5 * G * dS * dS;
    return num('d_greeks', 4, 'delta_gamma', { D, G, dS }, `Option : delta **${f(D)}**, gamma **${f(G)}**. Le sous-jacent bouge de **${dS > 0 ? '+' : ''}${dS} €**. Variation approchée du prix de l'option (avec le signe) ?`, a, '€', `Δ·dS + ½·Γ·dS² = ${f(a, 3)}`, .006); },
  () => { const delta = ri(-600, 600, 100) || 300, gamma = -ri(1000, 5000, 1000), gOpt = pick([.5, 1, 2]), dOpt = pick([.4, .5, .6]), nOpt = -gamma / gOpt, a = -(delta + nOpt * dOpt);
    return num('d_greeks', 6, 'dg_neutral', { delta, gamma, gOpt, dOpt }, `Ton book a un delta de **${delta}** et un gamma de **${f(gamma)}**. Une option cotée a un delta **${f(dOpt)}** et un gamma **${f(gOpt)}**. Après avoir annulé le gamma, combien d'actions acheter (négatif pour vendre) ?`, a, 'actions', `Options : ${f(-gamma)}/${f(gOpt)} = ${f(nOpt)}. Delta total ${f(delta + nOpt * dOpt)}, donc ${f(a)} actions.`, .5); },
  () => { const S = ri(50, 150, 10), s = ri(15, 35, 5), G = ri(2, 6) / 100, a = -.5 * (s / 100) ** 2 * S * S * G;
    return num('d_greeks', 5, 'theta', { S, s, G }, `Portefeuille delta-neutre, r = 0. S = **${S}**, σ = **${s} %**, gamma **${f(G)}**. Thêta annuel (avec le signe) ?`, a, '€/an', `Θ = −½σ²S²Γ = ${f(a, 3)}`, Math.max(.05, Math.abs(a) * .004)); },
  () => { const vega = ri(2, 9) * 1000, dv = pick([-3, -2, 1, 2, 4]), a = vega * dv;
    return num('d_greeks', 3, 'vega', { vega, dv }, `Ton book a un véga de **${f(vega)} € par point** de volatilité. La volatilité implicite bouge de **${dv > 0 ? '+' : ''}${dv} point${Math.abs(dv) > 1 ? 's' : ''}**. P&L en € (avec le signe) ?`, a, '€', `${f(vega)} × (${dv}) = ${f(a)} €`, .5); },
];
