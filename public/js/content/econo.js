// Économétrie : dix unités, exercices originaux sur des données fictives.
// Chaque nombre (réponses et sorties de régression) est recalculé en Python par tests/check.py.

const ri = (a, b, step = 1) => a + step * Math.floor(Math.random() * (Math.floor((b - a) / step) + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
const f = (x, n = 2) => Number(x.toFixed(n)).toLocaleString('fr-FR', { maximumFractionDigits: n });
const r = (x, n) => +x.toFixed(n);

// Lois usuelles : fonction bêta incomplète régularisée (fraction continue)
const lnGamma = x => {
  const g = [676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
  let a = .99999999999980993; const t = x + 6.5;
  g.forEach((c, i) => a += c / (x + i));
  return .5 * Math.log(2 * Math.PI) + (x - .5) * Math.log(t) - t + Math.log(a);
};
function fraction(a, b, x) {
  let c = 1, d = 1 - (a + b) * x / (a + 1);
  d = 1 / (Math.abs(d) < 1e-30 ? 1e-30 : d);
  let h = d;
  for (let m = 1; m <= 200; m++) {
    for (const n of [m * (b - m) * x / ((a + 2 * m - 1) * (a + 2 * m)), -(a + m) * (a + b + m) * x / ((a + 2 * m) * (a + 2 * m + 1))]) {
      d = 1 + n * d; d = 1 / (Math.abs(d) < 1e-30 ? 1e-30 : d);
      c = 1 + n / c; if (Math.abs(c) < 1e-30) c = 1e-30;
      h *= d * c;
    }
    if (Math.abs(d * c - 1) < 1e-12) break;
  }
  return h;
}
const beta = (x, a, b) => {
  if (x <= 0) return 0;
  if (x >= 1) return 1;
  const bt = Math.exp(lnGamma(a + b) - lnGamma(a) - lnGamma(b) + a * Math.log(x) + b * Math.log(1 - x));
  return x < (a + 1) / (a + b + 2) ? bt * fraction(a, b, x) / a : 1 - bt * fraction(b, a, 1 - x) / b;
};
export const tPval = (t, df) => beta(df / (df + t * t), df / 2, .5); // bilatérale
export const fPval = (F, d1, d2) => beta(d2 / (d2 + d1 * F), d2 / 2, d1 / 2);
export const tCrit = (df, alpha = .05) => { let lo = 0, hi = 50; for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (tPval(m, df) > alpha) lo = m; else hi = m; } return (lo + hi) / 2; };

export const ECONO_UNITS = [
{id:"e_mco",nom:"Moindres carrés et coefficients",d:3,cards:[
 ["La droite des moindres carrés","On choisit a et b qui minimisent la somme des carrés des résidus. En régression simple : `b = cov(x,y) / var(x)` et `a = ȳ − b·x̄`."],
 ["Lire un coefficient","`y = 120 + 14·surface` : un m² de plus va avec **14 € de plus en moyenne**, les autres variables du modèle inchangées."],
 ["Ce que ça ne dit pas","Une pente décrit une association. Parler de cause demande que rien d'omis ne bouge avec x."]]},
{id:"e_r2",nom:"R² et R² ajusté",d:3,cards:[
 ["La part expliquée","`R² = 1 − SCR/SCT` : part de la variance de y reproduite par le modèle."],
 ["Le piège","Ajouter une variable, même absurde, ne fait **jamais baisser** le R²."],
 ["R² ajusté","`R²aj = 1 − (1 − R²)·(n − 1)/(n − k − 1)` pénalise chaque variable ajoutée. Il peut baisser, et même être négatif."]]},
{id:"e_test",nom:"Test t, p-valeur, intervalle",d:4,cards:[
 ["La statistique t","`t = (estimation − valeur testée) / écart-type`. Par défaut, on teste β = 0."],
 ["La p-valeur","Probabilité d'un écart au moins aussi grand **si H₀ est vraie**. Sous 5 %, on rejette H₀ au seuil de 5 %."],
 ["L'intervalle de confiance","`b ± t_crit · écart-type`. S'il ne contient pas 0, le coefficient est significatif au même seuil."]]},
{id:"e_fisher",nom:"Test de Fisher",d:4,cards:[
 ["Tester plusieurs coefficients","H₀ : tous les coefficients hors constante sont nuls. `F = (R²/k) / ((1 − R²)/(n − k − 1))`."],
 ["Contraintes","Pour q contraintes : `F = ((SCR_c − SCR_nc)/q) / (SCR_nc/(n − k − 1))`."],
 ["F et t","Un F significatif avec aucun t significatif arrive souvent quand les variables sont très corrélées."]]},
{id:"e_hetero",nom:"Hypothèses et hétéroscédasticité",d:5,cards:[
 ["Les hypothèses utiles","Modèle linéaire, erreurs d'espérance nulle sachant x, variance constante, pas de corrélation entre erreurs, pas de colinéarité parfaite."],
 ["Variance non constante","Les coefficients restent sans biais, mais les écarts-types usuels sont **faux** : les tests aussi."],
 ["Détecter et corriger","Breusch-Pagan : régresser les résidus au carré sur les x, `LM = n·R²` suit un χ². Remèdes : écarts-types robustes, ou moindres carrés pondérés."]]},
{id:"e_auto",nom:"Autocorrélation et Durbin-Watson",d:5,cards:[
 ["Des erreurs qui se suivent","Fréquent en séries temporelles : une erreur positive en annonce une autre."],
 ["Durbin-Watson","`d = Σ(eₜ − eₜ₋₁)² / Σeₜ²`, entre 0 et 4. Près de 2 : rien. Et `d ≈ 2(1 − ρ)`."],
 ["Limites","DW ne voit que l'ordre 1 et n'est pas valable si y retardé figure parmi les x : utiliser Breusch-Godfrey."]]},
{id:"e_multi",nom:"Multicolinéarité",d:4,cards:[
 ["Des x redondants","Quand deux variables bougent ensemble, le modèle ne sait pas à laquelle attribuer l'effet."],
 ["Le VIF","`VIF_j = 1/(1 − R²_j)`, R²_j venant de la régression de x_j sur les autres x. L'écart-type est multiplié par √VIF."],
 ["Que faire","Au-delà de 10, repère courant : retirer ou combiner des variables. Les coefficients restent sans biais."]]},
{id:"e_endo",nom:"Variables omises et endogénéité",d:5,cards:[
 ["Endogénéité","x est corrélé avec l'erreur : variable omise, causalité inverse ou erreur de mesure. L'estimateur est alors biaisé."],
 ["Sens du biais","Si z est omise : `biais = β_z · cov(x,z)/var(x)`. Positif si les deux signes concordent."],
 ["Variables instrumentales","Un instrument w est corrélé à x et sans lien avec l'erreur : `β = cov(w,y)/cov(w,x)`."]]},
{id:"e_statio",nom:"Stationnarité et racine unitaire",d:6,cards:[
 ["Stationnaire","Moyenne, variance et autocovariances stables dans le temps. Un choc finit par s'éteindre."],
 ["Marche aléatoire","`yₜ = yₜ₋₁ + εₜ` : les chocs restent, la variance vaut `t·σ²`. On différencie."],
 ["Dickey-Fuller","On régresse `Δyₜ` sur `yₜ₋₁`. H₀ : racine unitaire. Valeur critique à 5 % avec constante : **−2,86**, pas −1,96."],
 ["Régression fallacieuse","Deux marches aléatoires sans lien donnent souvent un R² élevé et des t énormes."]]},
{id:"e_ar",nom:"AR(1) et prévision",d:5,cards:[
 ["Le modèle","`yₜ = c + φ·yₜ₋₁ + εₜ`, stationnaire si |φ| < 1."],
 ["Long terme","Moyenne `μ = c/(1 − φ)`, variance `σ²/(1 − φ²)`."],
 ["Prévoir à h pas","`ŷ = μ + φʰ·(y_T − μ)` : la prévision revient vers la moyenne, d'autant plus vite que φ est petit."]]},
];

export const ECONO_MCQ = {
e_mco:[
 [3,"Les moindres carrés ordinaires minimisent…",["la somme des carrés des résidus","la somme des résidus en valeur","la somme des carrés des valeurs de x","l'écart entre les moyennes de x et y"],"Le carré pénalise les grands écarts et donne une solution explicite."],
 [3,"Avec une constante dans le modèle, la moyenne des résidus MCO vaut…",["zéro, par construction","un, par normalisation","la moyenne de la variable y","la pente fois la moyenne de x"],"La condition du premier ordre sur la constante impose Σe = 0."],
 [3,"Dans `salaire = 2 000 + 90·années`, le coefficient 90 se lit…",["90 € de plus en moyenne par année","90 % de plus en moyenne par année","90 années de plus pour chaque euro","90 € de salaire pour un débutant"],"La constante, 2 000, est le salaire prédit à zéro année."],
 [4,"La droite de régression passe toujours par le point…",["des moyennes de x et de y","de coordonnées zéro et zéro","des médianes de x et de y","des valeurs maximales de x et y"],"Car a = ȳ − b·x̄."],
 [4,"Si x est exprimé en milliers au lieu d'unités, la pente est…",["multipliée par mille","divisée par mille","laissée identique","élevée au carré"],"x est mille fois plus petit : chaque unité de x vaut mille fois plus."],
],
e_r2:[
 [3,"Un R² de 0,30 signifie que le modèle…",["reproduit 30 % de la variance de y","se trompe dans 30 % des observations","a 30 % de chances d'être le bon modèle","explique 30 % de la variance des x"],"Le R² mesure une part de variance, pas une probabilité."],
 [3,"Quand on ajoute une variable inutile, le R²…",["monte un peu ou reste égal","baisse un peu ou reste égal","reste exactement le même","devient toujours négatif"],"MCO peut toujours donner un coefficient nul à la nouvelle variable."],
 [4,"Le R² ajusté sert surtout à…",["comparer des modèles de tailles différentes","prouver que la relation est bien causale","mesurer la corrélation entre les variables x","tester la normalité des résidus du modèle"],"Il fait payer chaque degré de liberté consommé."],
 [4,"Un R² ajusté négatif indique un modèle qui…",["fait moins bien que la simple moyenne","a des coefficients tous négatifs","contient une erreur de calcul certaine","explique exactement la moitié de y"],"La pénalité dépasse le peu de variance expliquée."],
 [4,"Peut-on comparer le R² d'un modèle de y et d'un modèle de ln y ?",["non, la variable expliquée diffère","oui, le R² est toujours comparable","oui, si les deux ont le même n","non, sauf avec une seule variable x"],"La variance à expliquer n'est pas la même."],
],
e_test:[
 [3,"Une p-valeur de 0,02 sur un coefficient permet de…",["rejeter la nullité au seuil de 5 %","rejeter la nullité au seuil de 1 %","dire que l'effet est économiquement fort","dire que H₀ a 2 % de chances d'être vraie"],"0,02 est sous 0,05 mais au-dessus de 0,01."],
 [3,"Quand l'écart-type d'un coefficient augmente, sa statistique t…",["se rapproche de zéro","s'éloigne de zéro","reste inchangée","change de signe"],"t est le rapport de l'estimation à son écart-type."],
 [4,"Un intervalle de confiance à 95 % qui contient zéro indique…",["un coefficient non significatif à 5 %","un coefficient égal à zéro avec certitude","un coefficient significatif au seuil de 1 %","une erreur dans le calcul de l'écart-type"],"Ne pas rejeter H₀ ne prouve pas que β vaut zéro."],
 [4,"Avec un très grand échantillon, un effet minuscule…",["peut devenir très significatif","ne peut jamais être significatif","devient forcément important","rend le R² égal à un"],"Significatif ne veut pas dire important."],
 [4,"Une erreur de première espèce consiste à…",["rejeter H₀ alors qu'elle est vraie","garder H₀ alors qu'elle est fausse","estimer un coefficient avec du biais","choisir un seuil de test trop bas"],"Son risque est le seuil α choisi."],
],
e_fisher:[
 [4,"Le test de Fisher global a pour hypothèse nulle…",["tous les coefficients de pente sont nuls","au moins un coefficient de pente est nul","tous les coefficients sont égaux à un","la constante du modèle est égale à zéro"],"L'alternative : au moins une pente non nulle."],
 [4,"Une statistique F ne peut pas être…",["négative","supérieure à dix","inférieure à un","égale à quatre"],"C'est un rapport de deux quantités positives."],
 [4,"Imposer une contrainte fausse à un modèle…",["augmente nettement la somme des carrés","diminue nettement la somme des carrés","augmente nettement le R² du modèle","ne change rien à l'ajustement du modèle"],"F mesure justement cette dégradation."],
 [5,"En régression simple, la statistique F est égale à…",["le carré de la statistique t","la racine de la statistique t","le double de la statistique t","l'inverse de la statistique t"],"Les deux tests sont alors identiques."],
 [5,"F significatif mais aucun t significatif : cause classique ?",["des variables très corrélées entre elles","un échantillon beaucoup trop grand","une constante oubliée dans le modèle","des résidus de moyenne exactement nulle"],"Ensemble elles expliquent y, séparément on ne les distingue pas."],
],
e_hetero:[
 [4,"Il y a hétéroscédasticité quand la variance des erreurs…",["dépend des variables explicatives","est la même pour toute observation","est nulle sur tout l'échantillon","dépend de l'unité choisie pour y"],"Exemple : dispersion des dépenses croissante avec le revenu."],
 [5,"Sous hétéroscédasticité seule, les coefficients MCO sont…",["sans biais mais pas les plus précis","biaisés et aussi beaucoup moins précis","biaisés mais toujours les plus précis","impossibles à calculer avec la formule"],"C'est l'inférence usuelle qui devient fausse."],
 [5,"Les écarts-types robustes de White modifient…",["les écarts-types, pas les coefficients","les coefficients, pas les écarts-types","le R² ainsi que la somme des résidus","la liste des variables significatives seule"],"Même estimation, incertitude mieux mesurée."],
 [5,"Le test de Breusch-Pagan régresse…",["les résidus au carré sur les x","les résidus sur la variable y","les x au carré sur les résidus","y au carré sur les résidus retardés"],"Si les x expliquent la taille des erreurs, la variance n'est pas constante."],
 [4,"La normalité des erreurs est nécessaire surtout pour…",["l'inférence exacte en petit échantillon","que les coefficients soient sans biais","que la somme des résidus soit nulle","pouvoir calculer les moindres carrés"],"En grand échantillon, le théorème central limite prend le relais."],
],
e_auto:[
 [5,"Un Durbin-Watson proche de 0,5 signale…",["une autocorrélation positive","une autocorrélation négative","une absence d'autocorrélation","une variance non constante"],"d ≈ 2(1 − ρ), donc ρ proche de 0,75."],
 [4,"La statistique de Durbin-Watson est comprise entre…",["0 et 4","−1 et 1","0 et 1","−2 et 2"],"d ≈ 2(1 − ρ) avec ρ entre −1 et 1."],
 [5,"Quand y retardé est une variable explicative, on préfère…",["le test de Breusch-Godfrey","le test de Durbin-Watson","le test de Breusch-Pagan","le test de Fisher global"],"DW est alors biaisé vers 2."],
 [5,"Avec des erreurs positivement autocorrélées, les t usuels sont souvent…",["trop flatteurs","trop sévères","exactement justes","toujours négatifs"],"L'information est répétée : l'écart-type est sous-estimé."],
 [5,"Pour des écarts-types valables sous autocorrélation, on utilise…",["la correction de Newey-West","la transformation logarithmique","le facteur d'inflation de variance","la méthode de Monte-Carlo seule"],"Elle traite à la fois autocorrélation et hétéroscédasticité."],
],
e_multi:[
 [4,"La multicolinéarité forte a pour effet principal de…",["gonfler les écarts-types des coefficients","biaiser les coefficients vers zéro","faire chuter le R² de la régression","rendre les résidus autocorrélés"],"On estime mal chaque effet séparément."],
 [4,"Un VIF égal à 1 signifie que la variable…",["n'est pas liée aux autres explicatives","est parfaitement liée aux autres variables","n'a aucun effet sur la variable expliquée","explique à elle seule toute la variance"],"R²_j = 0 donne VIF = 1."],
 [4,"La colinéarité parfaite entre deux variables…",["empêche d'estimer séparément les deux","donne simplement des écarts-types nuls","améliore la précision des deux effets","ne pose aucun problème de calcul"],"La matrice XᵀX n'est plus inversible."],
 [5,"Pour la prévision de y, la multicolinéarité est…",["souvent peu gênante","toujours désastreuse","une source de biais","nulle dans tous les cas"],"Le mélange des variables reste bien estimé si les corrélations persistent."],
 [4,"Inclure des indicatrices pour les quatre trimestres et une constante crée…",["une colinéarité parfaite","une hétéroscédasticité","une autocorrélation forte","une variable omise de plus"],"Les quatre indicatrices somment à la constante : on en retire une."],
],
e_endo:[
 [5,"Omettre une variable biaise le coefficient de x si elle…",["agit sur y et est corrélée avec x","agit sur y mais sans lien avec x","est liée à x mais n'agit pas sur y","a une variance plus grande que x"],"Les deux conditions sont nécessaires."],
 [5,"Un bon instrument est…",["lié à x, sans lien avec l'erreur","lié à l'erreur, sans lien avec x","lié à x et fortement lié à l'erreur","sans lien avec x ni avec y"],"Pertinence et exogénéité."],
 [5,"Un instrument **faible** est un instrument…",["très peu corrélé avec la variable x","très corrélé avec le terme d'erreur","mesuré sur un petit nombre de points","dont la variance est proche de zéro seulement"],"L'estimateur devient imprécis et biaisé."],
 [5,"La police est plus nombreuse là où le crime est élevé. Régresser le crime sur la police souffre de…",["causalité inverse","multicolinéarité","hétéroscédasticité seule","racine unitaire"],"Le crime agit aussi sur la police."],
 [6,"Une erreur de mesure purement aléatoire sur x tire la pente…",["vers zéro","vers l'infini","vers son signe opposé","vers la constante"],"C'est le biais d'atténuation."],
],
e_statio:[
 [5,"Dans une marche aléatoire, l'effet d'un choc…",["reste indéfiniment","s'éteint vite","s'inverse au pas suivant","double à chaque pas"],"φ = 1 : rien n'amortit."],
 [6,"Dans le test de Dickey-Fuller, l'hypothèse nulle est…",["la série a une racine unitaire","la série est bien stationnaire","la série a une moyenne nulle","les résidus sont autocorrélés"],"Rejeter H₀ conclut à la stationnarité."],
 [5,"On rend une marche aléatoire stationnaire en…",["prenant ses différences","prenant son carré","ajoutant une constante","la divisant par le temps"],"Δyₜ = εₜ."],
 [6,"Deux séries I(1) dont une combinaison est stationnaire sont…",["cointégrées","colinéaires","indépendantes","hétéroscédastiques"],"Elles ne s'éloignent pas durablement l'une de l'autre."],
 [5,"En finance, on modélise les rendements plutôt que les prix car les prix sont…",["proches d'une marche aléatoire","toujours strictement croissants","mesurés avec trop de décimales","stationnaires autour d'une moyenne"],"Les rendements sont bien plus stables."],
],
e_ar:[
 [5,"Un AR(1) est stationnaire quand…",["φ est entre −1 et 1","φ est plus grand que 1","c est égal à zéro","φ est exactement égal à 1"],"Les chocs passés sont alors amortis."],
 [5,"À horizon très lointain, la prévision d'un AR(1) stationnaire tend vers…",["la moyenne de long terme","la dernière valeur observée","la constante c du modèle","zéro dans tous les cas"],"φʰ tend vers zéro."],
 [5,"Plus φ est proche de 1, plus le retour à la moyenne est…",["lent","rapide","oscillant","inexistant"],"La demi-vie vaut ln 0,5 / ln φ."],
 [6,"L'autocorrélation d'ordre 2 d'un AR(1) vaut…",["φ au carré","deux fois φ","φ sur deux","un moins φ"],"ρₕ = φʰ."],
 [5,"L'incertitude de prévision d'un AR(1), quand l'horizon s'allonge…",["augmente puis plafonne","diminue jusqu'à zéro","augmente sans aucune limite","reste celle d'un seul pas"],"Elle tend vers la variance de la série."],
],
};

export const ECONO_OPEN = [
['quant','e_mco',3,"Un collègue annonce : « la pente est positive, donc x fait monter y ». Que lui réponds-tu ?",
 "La pente mesure une association moyenne dans l'échantillon. Pour parler de cause, il faut qu'aucune variable omise ne bouge avec x et que y n'agisse pas sur x. Une expérience, un instrument ou un choc extérieur aident à trancher.",
 ["Association n'est pas causalité","Variable omise","Causalité inverse","Une piste pour identifier l'effet"]],
['quant','e_r2',3,"Un modèle de rendements affiche un R² de 0,95. Pourquoi est-ce suspect ?",
 "Les rendements sont très peu prévisibles : un tel R² évoque une fuite d'information du futur, une variable qui contient y, une régression sur des niveaux non stationnaires ou un surajustement avec trop de variables.",
 ["Rendements peu prévisibles","Fuite de données ou variable qui contient y","Surajustement ou niveaux non stationnaires","Vérifier hors échantillon"]],
['quant','e_test',4,"Explique une p-valeur à quelqu'un qui n'a jamais fait de statistiques.",
 "Suppose qu'il n'y ait aucun effet. La p-valeur est la chance d'observer quand même un résultat au moins aussi marqué, par pur hasard. Si elle est petite, l'absence d'effet devient peu crédible. Elle ne donne ni la taille de l'effet ni la probabilité que l'hypothèse soit vraie.",
 ["Calculée en supposant aucun effet","Résultat au moins aussi extrême","Petite valeur : doute sur l'absence d'effet","Ce n'est pas la probabilité de H₀"]],
['quant','e_fisher',4,"À quoi sert le test de Fisher si chaque coefficient a déjà son test t ?",
 "Le test de Fisher juge plusieurs coefficients à la fois avec un seul risque d'erreur. Multiplier les t gonfle le risque de faux positif, et des variables corrélées peuvent avoir des t faibles alors qu'ensemble elles expliquent y.",
 ["Hypothèse jointe","Un seul seuil de risque","Tests multiples","Variables corrélées"]],
['quant','e_hetero',5,"Tu détectes de l'hétéroscédasticité. Qu'est-ce qui reste valable, et que changes-tu ?",
 "Les coefficients restent sans biais si l'exogénéité tient. Les écarts-types usuels, donc les t et les intervalles, ne sont plus valables. On utilise des écarts-types robustes, ou des moindres carrés pondérés si la forme de la variance est connue.",
 ["Coefficients sans biais","Écarts-types et tests faux","Écarts-types robustes","Moindres carrés pondérés"]],
['quant','e_auto',5,"Pourquoi l'autocorrélation des résidus doit-elle inquiéter dans un backtest ?",
 "Elle signale une dynamique que le modèle n'a pas captée. Les écarts-types usuels sont souvent trop petits, donc la performance paraît plus significative qu'elle ne l'est. On corrige par Newey-West ou en modélisant la dynamique.",
 ["Dynamique oubliée","Significativité surestimée","Correction de Newey-West","Ajouter des retards"]],
['quant','e_multi',4,"Deux facteurs de ton modèle sont corrélés à 0,95. Que constates-tu et que fais-tu ?",
 "Les coefficients deviennent instables et leurs écarts-types grands, parfois avec des signes surprenants. On peut retirer un facteur, construire leur différence ou leur moyenne, ou accepter la colinéarité si seule la prévision compte.",
 ["Coefficients instables","Écarts-types gonflés","Retirer ou combiner","Moins grave pour la prévision"]],
['quant','e_endo',5,"Donne un exemple de variable omise en finance et dis dans quel sens elle biaise.",
 "Expliquer le rendement d'un titre par une nouvelle du secteur en oubliant le marché : si le marché monte en même temps et fait monter le titre, le coefficient de la nouvelle absorbe cet effet et est surestimé.",
 ["Un exemple concret","Elle agit sur y","Elle est corrélée à x","Sens du biais justifié"]],
['quant','e_statio',6,"Qu'est-ce qu'une régression fallacieuse et comment l'éviter ?",
 "Deux séries non stationnaires sans lien peuvent donner un R² élevé, des t énormes et un Durbin-Watson très bas. On teste la stationnarité, on différencie, ou on vérifie la cointégration avant d'interpréter des niveaux.",
 ["Séries non stationnaires","R² et t trompeurs, DW bas","Différencier","Tester la cointégration"]],
['quant','e_ar',5,"Comment un AR(1) te sert-il à juger un spread avant de parier sur son retour à la moyenne ?",
 "On estime φ. S'il est nettement sous 1, le spread revient vers sa moyenne avec une demi-vie de ln 0,5 / ln φ, à comparer à l'horizon de la position. S'il est proche de 1, rien n'assure un retour. Il faut aussi vérifier la stabilité hors échantillon et les coûts.",
 ["Estimer φ et tester la racine unitaire","Demi-vie","Comparer à l'horizon","Stabilité et coûts"]],
];

const num = (u, d, k, p, q, a, unit, e, tol) => ({ type: 'num', dom: 'quant', u, d, k, p, q, a, unit, e, tol: tol ?? Math.max(.006, Math.abs(a) * .004), id: 'gen' });

export const ECONO_GEN = [
  () => { const vx = ri(4, 25), b = pick([-1, 1]) * ri(2, 40) / 10, cov = r(b * vx, 1);
    return num('e_mco', 3, 'e_pente', { cov, vx }, `Sur ton échantillon : cov(x, y) = **${f(cov, 1)}** et var(x) = **${vx}**. Pente MCO de y sur x ?`, cov / vx, '', `b = cov(x,y)/var(x) = ${f(cov, 1)} / ${vx} = ${f(cov / vx, 3)}`); },
  () => { const b = ri(2, 30) / 10, mx = ri(10, 60), my = ri(80, 300), x0 = mx + pick([-8, -5, 4, 6, 10]), a = my - b * mx + b * x0;
    return num('e_mco', 3, 'e_prevision', { b, mx, my, x0 }, `Pente estimée **${f(b)}**, moyennes x̄ = **${mx}** et ȳ = **${my}**. Valeur prédite de y pour x = **${x0}** ?`, a, '', `a = ȳ − b·x̄ = ${f(my - b * mx)} ; ŷ = a + b·${x0} = ${f(a)}`, .05); },
  () => { const sct = ri(200, 900, 10), scr = Math.round(sct * ri(15, 85) / 100);
    return num('e_r2', 2, 'e_r2', { sct, scr }, `Somme des carrés totale **${sct}**, somme des carrés des résidus **${scr}**. R² (3 décimales) ?`, 1 - scr / sct, '', `1 − ${scr}/${sct} = ${f(1 - scr / sct, 3)}`, .002); },
  () => { const R2 = ri(20, 90) / 100, n = pick([25, 30, 40, 50, 60]), k = ri(2, 6), a = 1 - (1 - R2) * (n - 1) / (n - k - 1);
    return num('e_r2', 4, 'e_r2aj', { R2, n, k }, `R² = **${f(R2)}**, **${n}** observations, **${k}** variables explicatives (plus la constante). R² ajusté (3 décimales) ?`, a, '', `1 − (1 − ${f(R2)})×${n - 1}/${n - k - 1} = ${f(a, 3)}`, .002); },
  () => { const b = ri(105, 180) / 100, se = ri(8, 35) / 100, b0 = 1;
    return num('e_test', 3, 'e_tstat', { b, se, b0 }, `Bêta estimé **${f(b)}**, écart-type **${f(se)}**. Statistique t pour tester **β = 1** (2 décimales) ?`, (b - b0) / se, '', `t = (${f(b)} − 1)/${f(se)} = ${f((b - b0) / se)}`, .011); },
  () => { const n = pick([22, 27, 32, 42, 62]), k = 1, b = ri(20, 90) / 10, se = ri(5, 25) / 10, t = r(tCrit(n - k - 1), 3), haut = Math.random() < .5, a = haut ? b + t * se : b - t * se;
    return num('e_test', 4, 'e_ic', { n, b, se, haut: +haut, t }, `Coefficient **${f(b)}**, écart-type **${f(se)}**, valeur critique de Student à 95 % : **${f(t, 3)}** (${n - 2} degrés de liberté). Borne **${haut ? 'haute' : 'basse'}** de l'intervalle de confiance ?`, a, '', `${f(b)} ${haut ? '+' : '−'} ${f(t, 3)} × ${f(se)} = ${f(a, 3)}`, .011); },
  () => { const R2 = ri(10, 70) / 100, n = pick([30, 45, 60, 100]), k = ri(2, 5), a = (R2 / k) / ((1 - R2) / (n - k - 1));
    return num('e_fisher', 4, 'e_f', { R2, n, k }, `R² = **${f(R2)}**, n = **${n}**, **${k}** variables explicatives. Statistique F globale (2 décimales) ?`, a, '', `(${f(R2)}/${k}) / ((1 − ${f(R2)})/${n - k - 1}) = ${f(a)}`); },
  () => { const nc = ri(100, 400, 10), sc = nc + ri(10, 80, 5), q = ri(2, 3), n = pick([44, 54, 64, 104]), k = 3, a = ((sc - nc) / q) / (nc / (n - k - 1));
    return num('e_fisher', 5, 'e_fres', { nc, sc, q, n, k }, `Modèle complet (**${k}** variables, n = **${n}**) : SCR = **${nc}**. Avec **${q} contraintes** : SCR = **${sc}**. Statistique F des contraintes (2 décimales) ?`, a, '', `((${sc} − ${nc})/${q}) / (${nc}/${n - k - 1}) = ${f(a)}`); },
  () => { const n = pick([80, 120, 200, 250, 500]), R2 = ri(2, 12) / 100;
    return num('e_hetero', 4, 'e_bp', { n, R2 }, `Breusch-Pagan : la régression des résidus au carré sur les x donne R² = **${f(R2)}** avec **${n}** observations. Statistique LM ?`, n * R2, '', `LM = n·R² = ${n} × ${f(R2)} = ${f(n * R2)}`); },
  () => { const b = ri(20, 80) / 10, se = ri(8, 20) / 10, m = pick([1.25, 1.5, 2]), a = b / (se * m);
    return num('e_hetero', 4, 'e_trob', { b, se, m }, `Coefficient **${f(b)}**, écart-type usuel **${f(se)}**. L'écart-type robuste est **${f(m)} fois** plus grand. Statistique t robuste (2 décimales) ?`, a, '', `${f(b)} / (${f(se)} × ${f(m)}) = ${f(a)}`, .011); },
  () => { let e; do { e = Array.from({ length: 6 }, () => ri(-4, 4)); } while (e.filter(x => x !== 0).length < 4);
    const haut = e.slice(1).reduce((s, x, i) => s + (x - e[i]) ** 2, 0), bas = e.reduce((s, x) => s + x * x, 0);
    return num('e_auto', 5, 'e_dw', { e }, `Résidus dans l'ordre du temps : **${e.join(' ; ')}**. Statistique de Durbin-Watson (2 décimales) ?`, haut / bas, '', `Σ(Δe)² = ${haut}, Σe² = ${bas}, d = ${f(haut / bas)}`, .011); },
  () => { const d = ri(4, 36) / 10;
    return num('e_auto', 4, 'e_rho', { d }, `Durbin-Watson **d = ${f(d)}**. Autocorrélation d'ordre 1 approchée des résidus ?`, 1 - d / 2, '', `ρ ≈ 1 − d/2 = ${f(1 - d / 2)}`, .011); },
  () => { const R2 = pick([.5, .75, .8, .9, .95, .96]);
    return num('e_multi', 3, 'e_vif', { R2 }, `La régression de x₁ sur les autres explicatives donne R² = **${f(R2)}**. VIF de x₁ ?`, 1 / (1 - R2), '', `1/(1 − ${f(R2)}) = ${f(1 / (1 - R2))}`); },
  () => { const s0 = ri(10, 60) / 100, R2 = pick([.5, .64, .75, .84, .91]), a = s0 / Math.sqrt(1 - R2);
    return num('e_multi', 4, 'e_sevif', { s0, R2 }, `Sans corrélation avec les autres x, l'écart-type du coefficient serait **${f(s0)}**. En réalité R²ⱼ = **${f(R2)}**. Écart-type obtenu (3 décimales) ?`, a, '', `${f(s0)} × √VIF = ${f(s0)} / √${f(1 - R2)} = ${f(a, 3)}`); },
  () => { const bz = pick([-1, 1]) * ri(5, 40) / 10, cov = pick([-1, 1]) * ri(2, 12), vx = pick([4, 8, 10, 16, 20, 25]), a = bz * cov / vx;
    return num('e_endo', 5, 'e_biais', { bz, cov, vx }, `Une variable z de coefficient **${f(bz)}** est omise. cov(x, z) = **${cov}**, var(x) = **${vx}**. Biais sur le coefficient de x (avec le signe) ?`, a, '', `β_z·cov(x,z)/var(x) = ${f(bz)} × ${cov}/${vx} = ${f(a, 3)}`); },
  () => { const cx = pick([2, 4, 5, 8]), cy = r(cx * pick([-1, 1]) * ri(3, 30) / 10, 1);
    return num('e_endo', 4, 'e_iv', { cx, cy }, `Instrument w : cov(w, y) = **${f(cy, 1)}**, cov(w, x) = **${cx}**. Estimateur à variable instrumentale de la pente ?`, cy / cx, '', `cov(w,y)/cov(w,x) = ${f(cy, 1)}/${cx} = ${f(cy / cx, 3)}`); },
  () => { const g = -ri(2, 40) / 100, se = ri(2, 9) / 100;
    return num('e_statio', 4, 'e_adf', { g, se }, `Dickey-Fuller : Δyₜ = c + γ·yₜ₋₁, avec γ = **${f(g)}** et écart-type **${f(se)}**. Statistique de test (2 décimales, avec le signe) ?`, g / se, '', `γ/écart-type = ${f(g)}/${f(se)} = ${f(g / se)} (à comparer à −2,86)`, .011); },
  () => { const s = ri(1, 6) / 2, t = pick([4, 9, 16, 25, 36, 100]);
    return num('e_statio', 5, 'e_rw', { s, t }, `Marche aléatoire partant de 0, chocs d'écart-type **${f(s)}**. Écart-type de y après **${t}** pas ?`, s * Math.sqrt(t), '', `√(t·σ²) = ${f(s)} × √${t} = ${f(s * Math.sqrt(t))}`); },
  () => { const c = ri(1, 12) / 2, phi = pick([.2, .5, .6, .75, .8, .9]);
    return num('e_ar', 4, 'e_moyenne', { c, phi }, `AR(1) : yₜ = **${f(c)}** + **${f(phi)}**·yₜ₋₁ + εₜ. Moyenne de long terme ?`, c / (1 - phi), '', `c/(1 − φ) = ${f(c)}/${f(1 - phi)} = ${f(c / (1 - phi), 3)}`); },
  () => { const c = ri(1, 10), phi = pick([.4, .5, .6, .8]), y = ri(5, 40), h = ri(2, 3); let a = y; for (let i = 0; i < h; i++) a = c + phi * a;
    return num('e_ar', 5, 'e_prevision_ar', { c, phi, y, h }, `AR(1) : yₜ = **${c}** + **${f(phi)}**·yₜ₋₁ + εₜ. Dernière valeur **${y}**. Prévision à **${h} pas** (2 décimales) ?`, a, '', `On applique ${h} fois c + φ·y : ${f(a, 3)}`, .011); },
];

/* ---------- Lire une sortie de régression ---------- */
const g = x => Math.abs(x) >= 100 ? x.toFixed(1) : Math.abs(x) >= 10 ? x.toFixed(2) : x.toFixed(3);
const pv = p => p < .001 ? '<0.001' : p.toFixed(3);
const egal = p => p < .001 ? '< 0.001' : `= ${p.toFixed(3)}`;
const col = (s, n) => String(s).padStart(n);
const ligne = (nom, b, se, df) => `${nom.padEnd(9)}${col(g(b), 8)}${col(g(se), 9)}${col((b / se).toFixed(2), 7)}${col(pv(tPval(b / se, df)), 7)}`;
const ENTETE = `${''.padEnd(9)}${col('coef', 8)}${col('éc.-type', 9)}${col('t', 7)}${col('p', 7)}`;
// jeux de données fictifs : y, deux explicatives. Le signe de chaque effet est celui qu'on attend en économie.
const CAS = [
  { y: 'loyer', x: 'surface', z: 'etage', c: 180, b: 14, b2: 6 },
  { y: 'ventes', x: 'pub', z: 'prix', c: 90, b: 3.2, b2: -2.1 },
  { y: 'spread', x: 'levier', z: 'taille', c: 45, b: 18, b2: -7 },
  { y: 'salaire', x: 'etudes', z: 'exper', c: 1400, b: 110, b2: 45 },
  { y: 'conso', x: 'revenu', z: 'taux', c: 12, b: .7, b2: -.25 },
];
// régressions simples à effet négatif, pour que « baisse » soit parfois la bonne réponse
const CAS_BAISSE = [
  { y: 'loyer', x: 'distance', c: 900, b: -18 },
  { y: 'ventes', x: 'prix', c: 300, b: -4.5 },
  { y: 'conso', x: 'taux', c: 90, b: -1.6 },
];
const alea = (lo, hi) => lo + Math.random() * (hi - lo);
const fort = () => alea(2.8, 6), faible = () => alea(.15, 1.2);
// l'écart-type est tiré du coefficient obtenu, pour que t = coef / écart-type ait bien l'ordre voulu
const coef = (b, t) => { const v = +g(b * alea(.7, 1.3)); return { b: v, se: +g(Math.abs(v) / t) }; };
const mco = (cas, n, R2, lignes, extra = '') => `MCO : ${cas.y} ~ ${lignes.slice(1).map(l => l[0]).join(' + ')}\nn = ${n}      R² = ${R2.toFixed(3)}\n${extra}${ENTETE}\n${lignes.map(l => ligne(l[0], l[1].b, l[1].se, n - lignes.length)).join('\n')}`;
const sortie = (u, d, k, p, v, q, code, bonne, autres, e) => ({ type: 'mcq', kind: 'sortie', sortie: true, dom: 'quant', u, d, k, p, v, q, code, o: [bonne, ...autres], e, id: 'gen' });
// le choix correct en tête, les autres après
const parmiV = (textes, v) => [textes[v], Object.entries(textes).filter(([k]) => k !== v).map(([, t]) => t)];
// R² compatible avec les t affichés
const r2Min = (ts, df) => Math.max(...ts.map(t => t * t / (t * t + df)));

export const ECONO_SORTIE = {
  e_mco: () => {
    const cas = pick(Math.random() < .5 ? CAS : CAS_BAISSE), s = Math.sign(cas.b), n = pick([40, 60, 120]), t = fort(), x = coef(cas.b, t), c = coef(cas.c, fort());
    const R2 = +r2Min([x.b / x.se], n - 2).toFixed(3), v = s > 0 ? 'hausse' : 'baisse', m = f(Math.abs(x.b), 3);
    const dit = (sens, pc = '') => `${cas.x} +1${pc} : ${cas.y} ${sens} de ${m}${pc ? ' %' : ''}`;
    return sortie('e_mco', 3, 's_mco', { n, x, c }, v, `Que dit le coefficient de \`${cas.x}\` ?`,
      mco(cas, n, R2, [['const', c], [cas.x, x]]), dit(s > 0 ? 'monte' : 'baisse'),
      [dit(s > 0 ? 'baisse' : 'monte'), dit(s > 0 ? 'monte' : 'baisse', ' %'), `${cas.y} +1 : ${cas.x} ${s > 0 ? 'monte' : 'baisse'} de ${m}`],
      `En moyenne, une unité de ${cas.x} en plus va avec ${m} de ${cas.y} en ${s > 0 ? 'plus' : 'moins'}. C'est une variation en unités, pas en %.`);
  },
  e_r2: () => {
    const n = pick([30, 40, 50]), kA = 2, kB = pick([5, 6]), v = pick(['A', 'B']);
    const aj = (R2, k) => 1 - (1 - R2) * (n - 1) / (n - k - 1);
    let RA, RB;
    do { RA = +alea(.3, .7).toFixed(3); RB = +(RA + alea(.005, .2)).toFixed(3); } while (v === 'A' ? !(aj(RB, kB) < aj(RA, kA) - .01) : !(aj(RB, kB) > aj(RA, kA) + .01));
    const rang = (nom, a, b) => `${nom.padEnd(12)}${col(a, 10)}${col(b, 11)}`;
    const code = [rang('', 'modèle A', 'modèle B'), rang('variables', kA, kB), rang('n', n, n), rang('R²', RA.toFixed(3), RB.toFixed(3)), rang('R² ajusté', aj(RA, kA).toFixed(3), aj(RB, kB).toFixed(3))].join('\n');
    const [bonne, autres] = parmiV({ A: 'A : son R² ajusté est le plus élevé', B: 'B : son R² ajusté est le plus élevé', r2: 'B : son R² brut est le plus élevé', peu: 'A : son R² brut est le plus faible' }, v);
    return sortie('e_r2', 3, 's_r2', { n, kA, kB, RA, RB }, v, 'Quel modèle garder, et pour quelle raison ?', code, bonne, autres,
      'À nombres de variables différents, on compare le R² ajusté : le R² brut monte toujours quand on ajoute des variables.');
  },
  e_test: () => {
    const cas = pick(CAS), n = pick([60, 90, 150]), v = pick(['x', 'z', 'deux', 'aucune']);
    const tx = v === 'x' || v === 'deux' ? fort() : faible(), tz = v === 'z' || v === 'deux' ? fort() : faible();
    const c = coef(cas.c, fort()), x = coef(cas.b, tx), z = coef(cas.b2, tz);
    const R2 = +Math.min(.95, r2Min([tx, tz], n - 3) + alea(.01, .15)).toFixed(3);
    const [bonne, autres] = parmiV({ x: `${cas.x} seulement`, z: `${cas.z} seulement`, deux: 'les deux', aucune: 'aucune des deux' }, v);
    return sortie('e_test', 4, 's_test', { n, c, x, z }, v, 'Hors constante, quelles variables sont significatives à 5 % ?',
      mco(cas, n, R2, [['const', c], [cas.x, x], [cas.z, z]]), bonne, autres, 'On lit la colonne p : significatif à 5 % quand p < 0,05, soit ici un |t| proche de 2 ou plus.');
  },
  e_fisher: () => {
    const cas = pick(CAS), n = pick([40, 60, 80]), k = 2, v = pick(['utile', 'rien']), F = v === 'utile' ? alea(6, 20) : alea(.2, 1.4);
    const R2 = +(k * F / (k * F + n - k - 1)).toFixed(3), Fa = (R2 / k) / ((1 - R2) / (n - k - 1)), df = n - 3;
    const borne = Math.sqrt(R2 / (1 - R2) * df), t = () => borne * alea(.25, .7);
    const c = coef(cas.c, fort()), x = coef(cas.b, t()), z = coef(cas.b2, t());
    const extra = `F(${k}, ${n - k - 1}) = ${Fa.toFixed(2)}   Prob(F) ${egal(fPval(Fa, k, n - k - 1))}\n`;
    const [bonne, autres] = parmiV({ utile: 'au moins une pente n’est pas nulle', rien: 'rien ne montre une pente non nulle', toutes: 'toutes les pentes sont non nulles', const: 'la constante du modèle est nulle' }, v);
    return sortie('e_fisher', 4, 's_fisher', { n, k, R2, c, x, z }, v, 'Au seuil de 5 %, que conclure du test de Fisher ?',
      mco(cas, n, R2, [['const', c], [cas.x, x], [cas.z, z]], extra), bonne, autres, 'Prob(F) sous 0,05 : on rejette « toutes les pentes sont nulles », sans dire lesquelles.');
  },
  e_hetero: () => {
    const cas = pick(CAS), n = pick([100, 200, 300]), v = pick(['hetero', 'homo']), LM = +(v === 'hetero' ? alea(9, 25) : alea(.3, 2.8)).toFixed(2);
    const c = coef(cas.c, fort()), x = coef(cas.b, fort()), z = coef(cas.b2, fort()), R2 = +Math.min(.9, r2Min([x.b / x.se, z.b / z.se], n - 3) + alea(.05, .2)).toFixed(3);
    const code = `${mco(cas, n, R2, [['const', c], [cas.x, x], [cas.z, z]])}\nBreusch-Pagan : LM = ${LM.toFixed(2)}  p ${egal(Math.exp(-LM / 2))}`;
    const [bonne, autres] = parmiV({ hetero: 'passer à des écarts-types robustes', homo: 'garder les écarts-types usuels', biais: 'jeter des coefficients devenus biaisés', r2: 'recalculer un R² devenu faux' }, v);
    return sortie('e_hetero', 5, 's_hetero', { n, LM, c, x, z }, v, 'Que faire au vu du test de Breusch-Pagan ?', code, bonne, autres,
      'H₀ de Breusch-Pagan : variance constante. Si on la rejette, les coefficients restent utilisables mais pas les écarts-types usuels.');
  },
  e_auto: () => {
    const cas = pick(CAS), n = pick([60, 80, 120]), v = pick(['pos', 'neg', 'non']), d = +(v === 'pos' ? alea(.4, 1.2) : v === 'neg' ? alea(2.8, 3.5) : alea(1.85, 2.15)).toFixed(2);
    const c = coef(cas.c, fort()), x = coef(cas.b, fort()), R2 = +r2Min([x.b / x.se], n - 2).toFixed(3); // régression simple : R² = t²/(t² + n − 2)
    const code = `${mco(cas, n, R2, [['const', c], [cas.x, x]])}\nDurbin-Watson = ${d.toFixed(2)}   (données mensuelles)`;
    const [bonne, autres] = parmiV({ pos: 'autocorrélation positive des résidus', neg: 'autocorrélation négative des résidus', non: 'pas d’autocorrélation nette d’ordre 1', het: 'hétéroscédasticité claire des résidus' }, v);
    return sortie('e_auto', 5, 's_auto', { n, d, c, x }, v, 'Que signale le Durbin-Watson ?', code, bonne, autres,
      `d ≈ 2(1 − ρ) : ici ρ ≈ ${f(1 - d / 2)}. Près de 2, rien ; nettement sous 2, positive ; nettement au-dessus, négative.`);
  },
  e_multi: () => {
    const cas = pick(CAS), v = pick(['colin', 'ok']), vif = +(v === 'colin' ? alea(14, 40) : alea(1.05, 2.2)).toFixed(1), n = pick([60, 90]);
    const rang = (nom, a, b, c, d) => `${nom.padEnd(9)}${col(a, 8)}${col(b, 9)}${col(c, 7)}${col(d, 7)}`;
    const t1 = v === 'colin' ? alea(.3, 1.2) : fort(), t2 = v === 'colin' ? alea(.3, 1.2) : fort();
    const x = coef(cas.b, t1), z = coef(cas.b2, t2), R2 = +Math.min(.92, r2Min([t1, t2], n - 3) + (v === 'colin' ? alea(.45, .6) : alea(.05, .15))).toFixed(3);
    const code = [`MCO : ${cas.y} ~ ${cas.x} + ${cas.z}`, `n = ${n}      R² = ${R2.toFixed(3)}`, rang('', 'coef', 'éc.-type', 't', 'VIF'),
      ...[[cas.x, x], [cas.z, z]].map(([nom, l]) => rang(nom, g(l.b), g(l.se), (l.b / l.se).toFixed(2), vif.toFixed(1)))].join('\n');
    const [bonne, autres] = parmiV({ colin: 'une multicolinéarité qui brouille les effets', ok: 'pas de multicolinéarité préoccupante', auto: 'une autocorrélation entre les deux variables', omis: 'un biais de variable omise démontré ici' }, v);
    return sortie('e_multi', 4, 's_multi', { n, vif, x, z }, v, 'Que montre la colonne VIF ?', code, bonne, autres,
      v === 'colin' ? `VIF de ${f(vif, 1)} : les écarts-types sont multipliés par environ ${f(Math.sqrt(vif), 1)}. Le R² peut rester élevé avec des t faibles.` : 'Un VIF proche de 1 : les deux variables apportent une information distincte.');
  },
  e_endo: () => {
    const cas = pick(CAS), v = pick(['sur', 'sous']), long = +g(cas.b * alea(.8, 1.2)), court = +g(long * (v === 'sur' ? alea(1.35, 1.8) : alea(.35, .65))), z = +g(cas.b2 * alea(.8, 1.3));
    const rang = (nom, a, b) => `${nom.padEnd(10)}${col(a, 11)}${col(b, 11)}`;
    const code = [`Variable expliquée : ${cas.y}`, rang('', 'modèle 1', 'modèle 2'), rang(cas.x, g(court), g(long)), rang(cas.z, '—', g(z)), rang('R²', alea(.2, .35).toFixed(3), alea(.45, .7).toFixed(3))].join('\n');
    const [bonne, autres] = parmiV({ sur: `le modèle 1 surestime l’effet de ${cas.x}`, sous: `le modèle 1 sous-estime l’effet de ${cas.x}`, lien: `${cas.z} n’a aucun lien avec ${cas.x} ici`, faux: `ajouter ${cas.z} a faussé le modèle 2` }, v);
    return sortie('e_endo', 5, 's_endo', { court, long, z }, v, `Si le modèle 2 est le bon, que se passe-t-il dans le modèle 1 ?`, code, bonne, autres,
      `Le coefficient passe de ${g(court)} à ${g(long)} quand on ajoute ${cas.z} : sans elle, ${cas.x} ${v === 'sur' ? 'récupérait une partie de son effet' : 'voyait son effet masqué'}.`);
  },
  e_statio: () => {
    const nom = pick(['cours', 'indice', 'taux', 'spread']), v = pick(['stat', 'unit']), se = +alea(.02, .08).toFixed(3), tau = v === 'stat' ? -alea(3.6, 6) : -alea(.4, 2.2), gam = +(tau * se).toFixed(4), n = pick([250, 500]);
    const rang = (a, b, c) => `${a.padEnd(12)}${col(b, 9)}${col(c, 10)}`;
    const code = [`Dickey-Fuller : Δ${nom} sur ${nom}(t−1)`, `n = ${n}, avec constante`, rang('', 'coef', 'éc.-type'), rang(`${nom}(t−1)`.slice(0, 12), gam.toFixed(4), se.toFixed(3)), `statistique τ = ${(gam / se).toFixed(2)}`, 'critiques : 1% −3.43  5% −2.86  10% −2.57'].join('\n');
    const [bonne, autres] = parmiV({ stat: 'racine unitaire rejetée : série stationnaire', unit: 'racine unitaire non rejetée : différencier', signe: 'coefficient négatif : stationnarité acquise', expl: 'statistique négative : série explosive' }, v);
    return sortie('e_statio', 6, 's_statio', { gam, se }, v, 'Au seuil de 5 %, que conclure ?', code, bonne, autres,
      'On compare τ à −2,86 et non à −1,96. La stationnarité n’est retenue que si τ est plus négatif que la valeur critique.');
  },
  e_ar: () => {
    const v = pick(['retour', 'alterne', 'marche', 'expl']), n = pick([200, 400]);
    const phi = +(v === 'retour' ? alea(.3, .75) : v === 'alterne' ? -alea(.4, .75) : v === 'marche' ? alea(.992, .999) : alea(1.04, 1.12)).toFixed(3);
    const se = +(v === 'marche' ? alea(.008, .012) : v === 'expl' ? alea(.008, .012) : alea(.035, .06)).toFixed(3), c = +alea(.2, 3).toFixed(3);
    const code = `AR(1) : y(t) = c + φ·y(t−1) + ε\nn = ${n}\n${''.padEnd(9)}${col('coef', 8)}${col('éc.-type', 9)}\n${'c'.padEnd(9)}${col(c.toFixed(3), 8)}${col((c / alea(2, 4)).toFixed(3), 9)}\n${'φ'.padEnd(9)}${col(phi.toFixed(3), 8)}${col(se.toFixed(3), 9)}`;
    const [bonne, autres] = parmiV({ retour: 'un retour progressif vers la moyenne', alterne: 'des oscillations qui s’amortissent', marche: 'un comportement de marche aléatoire', expl: 'une trajectoire qui diverge sans retour' }, v);
    return sortie('e_ar', 5, 's_ar', { phi, se }, v, 'Quel comportement ce φ annonce-t-il ?', code, bonne, autres,
      v === 'retour' ? 'φ entre 0 et 1, loin de 1 : chaque écart à la moyenne se réduit d’un facteur φ par période.' : v === 'alterne' ? 'φ négatif : l’écart change de signe à chaque période et diminue.' : v === 'marche' ? 'φ indiscernable de 1 : les chocs persistent. On ne parie pas sur un retour à la moyenne.' : 'φ nettement au-dessus de 1 : les écarts s’amplifient.');
  },
};
