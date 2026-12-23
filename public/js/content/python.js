// Questions de cours Python
export const PYQ = {
bases: [
[1,"Quel est le type de `3 / 2` ?",["float","int","str","bool"],"En Python 3, `/` renvoie toujours un float. `//` fait la division entière."],
[1,"Comment afficher `Prix : 42` avec `p = 42` ?",["print(f\"Prix : {p}\")","print(\"Prix : {p}\")","print(\"Prix : \" + p)","echo \"Prix : p\""],"Il faut le `f` devant la chaîne. `\"a\" + 42` lève une TypeError."],
[2,"Que vaut `17 % 5` ?",["2","3","3.4","12"],"`%` est le reste de la division : 17 = 3×5 + 2."],
[2,"`2 ** 3 ** 1` vaut…",["8","6","9","64"],"`**` est la puissance."],
],
boucles: [
[1,"Que produit `list(range(3))` ?",["[0, 1, 2]","[1, 2, 3]","[0, 1, 2, 3]","(0, 3)"],"range exclut la borne haute."],
[2,"Quel mot-clé sort immédiatement d'une boucle ?",["break","continue","pass","exit"],"`continue` passe à l'itération suivante ; `pass` ne fait rien."],
[2,"Pour parcourir indices **et** valeurs d'une liste, on utilise…",["enumerate(liste)","zip(liste)","range(liste)","liste.items()"],"`for i, x in enumerate(liste):`"],
],
listes: [
[2,"Avec `a = [10, 20, 30, 40]`, que vaut `a[1:3]` ?",["[20, 30]","[10, 20, 30]","[20, 30, 40]","[10, 20]"],"Début inclus, fin exclue."],
[2,"Que vaut `a[-1]` si `a = [1, 2, 3]` ?",["3","1","une erreur","-1"],"Les indices négatifs comptent depuis la fin."],
[3,"Différence entre `append` et `extend` ?",["append ajoute un seul élément, extend ajoute chaque élément d'un itérable","aucune","extend ne marche que sur les tuples","append renvoie une nouvelle liste, alors qu'extend modifie la liste existante sur place"],"`[1].append([2,3])` → `[1, [2, 3]]`."],
],
fonctions: [
[2,"Une fonction sans `return` renvoie…",["None","0","une erreur","une chaîne vide"],"Piège classique : afficher avec print n'est pas renvoyer."],
[4,"Pourquoi `def f(x, acc=[])` est-il dangereux ?",["la liste par défaut est créée une seule fois et partagée entre les appels","c'est une erreur de syntaxe : une liste ne peut jamais servir de valeur par défaut d'un paramètre","acc devient un tuple","la fonction ne peut plus renvoyer"],"Préfère `acc=None` puis `if acc is None: acc = []`."],
[3,"`*args` dans une signature récupère…",["les arguments positionnels supplémentaires dans un tuple","les arguments nommés supplémentaires, rassemblés dans un dictionnaire","le premier argument","un pointeur"],"Les nommés vont dans `**kwargs`."],
],
dicts: [
[2,"Comment lire `d['x']` sans erreur si la clé peut manquer ?",["d.get('x', 0)","d.x","d['x'] or 0","d.read('x')"],"`d['x'] or 0` lèverait quand même une KeyError."],
[3,"Lequel ne peut **pas** être une clé de dictionnaire ?",["une liste","un tuple de nombres","une chaîne","un entier"],"Les clés doivent être hashables, donc immuables."],
[2,"`len(set([1, 2, 2, 3, 3, 3]))` vaut…",["3","6","2","1"],"Un set élimine les doublons."],
],
comprehensions: [
[3,"`[x*x for x in range(4) if x % 2]` vaut…",["[1, 9]","[0, 4]","[0, 1, 4, 9]","[1, 3]"],"On garde les x impairs (1 et 3), puis on met au carré."],
[3,"`{k: v for k, v in zip('ab', [1, 2])}` donne…",["{'a': 1, 'b': 2}","[('a',1),('b',2)]","{'ab': [1,2]}","{1: 'a', 2: 'b'}"],"Compréhension de dictionnaire."],
],
objets: [
[3,"À quoi sert `__init__` ?",["initialiser une instance à sa création","importer un module","détruire l'objet","déclarer les attributs privés de la classe"],"Le premier paramètre, `self`, est l'instance."],
[3,"Comment attraper proprement une division par zéro ?",["try: ... except ZeroDivisionError: ...","if error: ...","catch (ZeroDivisionError) {}","try: ... else: ..."],"Attrape l'exception précise, évite le `except:` nu."],
[4,"`a is b` teste…",["que a et b sont le même objet","que a et b ont la même valeur","que a hérite de b","que a est du type b"],"Pour la valeur : `==`. `is` sert surtout avec `None`."],
],
numpy: [
[3,"Avec `a = np.array([1, 2, 3])`, `a * 2` donne…",["array([2, 4, 6])","array([1, 2, 3, 1, 2, 3])","une erreur","array([[1, 2, 3], [1, 2, 3]])"],"NumPy vectorise. (Une **liste** × 2 serait répétée.)"],
[3,"Pour des rendements simples à partir d'un array de prix `p` :",["p[1:] / p[:-1] - 1","p / p.mean()","np.diff(p)","p[:-1] / p[1:] - 1"],"`np.diff` donne les variations en euros, pas en %."],
[4,"`np.random.default_rng(0).standard_normal(1000)` génère…",["1000 tirages N(0,1) reproductibles","1000 entiers aléatoires valant chacun 0 ou 1","une matrice 1000×1000","des nombres uniformes"],"La graine 0 rend le tirage reproductible."],
[5,"`cov = np.cov(x, y)` : où est la covariance entre x et y ?",["cov[0, 1]","cov[0, 0]","cov[1, 1]","cov.sum()"],"La diagonale contient les variances (ddof=1)."],
],
pandas: [
[3,"Dans pandas, `df['close']` renvoie…",["une Series","un DataFrame","une liste","un dict"],"`df[['close']]` (double crochet) renvoie un DataFrame."],
[4,"Calculer les rendements d'une Series `s` :",["s.pct_change()","s.diff()","s.cumsum()","s.rank()"],"`pct_change` = s/s.shift(1) − 1."],
[4,"Une moyenne mobile 20 jours :",["s.rolling(20).mean()","s.mean(20)","s.shift(20).mean()","s.resample(20)"],"Les 19 premières valeurs sont NaN."],
[5,"Différence entre `.loc` et `.iloc` ?",["loc sélectionne par étiquettes, iloc par positions","loc est pour les lignes, iloc pour les colonnes","iloc est plus ancien","aucune"],"Avec `.loc`, la borne de fin d'une tranche est **incluse**."],
],
};
// « Qu'affiche ce code ? » : [difficulté, unité, code, [bonne, ...leurres], explication]
export const OUTPUT = [
[1,"bases","x = 5\nx = x + 2\nprint(x * 2)",["14","12","10","7"],"x vaut 7 puis on affiche 14."],
[1,"bases","a = \"3\"\nb = \"4\"\nprint(a + b)",["34","7","\"3\"\"4\"","TypeError"],"+ concatène les chaînes."],
[2,"bases","print(7 // 2, 7 / 2)",["3 3.5","3.5 3","3 3","4 3.5"],"// division entière, / division flottante."],
[2,"boucles","s = 0\nfor i in range(1, 5):\n    s += i\nprint(s)",["10","15","4","6"],"1+2+3+4 = 10."],
[2,"boucles","n = 10\nwhile n > 1:\n    n //= 2\nprint(n)",["1","0","2","1.25"],"10 → 5 → 2 → 1."],
[2,"listes","a = [1, 2, 3, 4, 5]\nprint(a[::2])",["[1, 3, 5]","[2, 4]","[1, 2]","[5, 3, 1]"],"Un pas de 2 à partir du début."],
[3,"listes","a = [1, 2, 3]\nb = a\nb.append(4)\nprint(len(a))",["4","3","1","une erreur"],"b et a désignent la **même** liste. Pour copier : a.copy()."],
[3,"listes","a = [3, 1, 2]\nb = a.sort()\nprint(b)",["None","[1, 2, 3]","[3, 1, 2]","[3, 2, 1]"],"sort() trie sur place et renvoie None. sorted(a) renvoie une nouvelle liste."],
[3,"fonctions","def f(x):\n    print(x)\n\ny = f(2)\nprint(y)",["2\nNone","2\n2","None\n2","2"],"f affiche 2 mais ne renvoie rien."],
[4,"fonctions","def add(v, acc=[]):\n    acc.append(v)\n    return acc\n\nadd(1)\nprint(add(2))",["[1, 2]","[2]","[1]","[2, 1]"],"La liste par défaut est partagée entre les appels."],
[4,"fonctions","x = 10\ndef f():\n    x = 20\n    return x\nf()\nprint(x)",["10","20","None","UnboundLocalError"],"Le x de la fonction est local."],
[3,"dicts","d = {\"a\": 1}\nd[\"b\"] = d.get(\"b\", 0) + 5\nprint(d[\"b\"])",["5","0","6","KeyError"],"get renvoie 0 car « b » n'existe pas encore."],
[3,"comprehensions","print([i for i in range(10) if i % 3 == 0])",["[0, 3, 6, 9]","[3, 6, 9]","[0, 3, 6]","[1, 4, 7]"],"0 est bien divisible par 3."],
[4,"comprehensions","m = [[1, 2], [3, 4]]\nprint([x for row in m for x in row])",["[1, 2, 3, 4]","[[1, 2], [3, 4]]","[1, 3, 2, 4]","[4, 6]"],"Les for se lisent de gauche à droite."],
[3,"listes","a, *b = [1, 2, 3]\nprint(b)",["[2, 3]","2","(2, 3)","[1, 2]"],"L'étoile ramasse le reste dans une liste."],
[4,"objets","try:\n    1 / 0\nexcept ZeroDivisionError:\n    print(\"A\")\nfinally:\n    print(\"B\")",["A\nB","A","B","B\nA"],"finally s'exécute toujours."],
[4,"objets","class C:\n    n = 0\n    def __init__(self):\n        C.n += 1\n\nC(); C()\nprint(C.n)",["2","0","1","AttributeError"],"n est un attribut de classe, partagé."],
[5,"fonctions","fs = [lambda: i for i in range(3)]\nprint(fs[0]())",["2","0","1","3"],"Liaison tardive : i est lu au moment de l'appel."],
[3,"bases","prix = 100\nfor r in [0.10, -0.10]:\n    prix *= 1 + r\nprint(round(prix, 2))",["99.0","100.0","101.0","90.0"],"+10 % puis −10 % ne ramène pas à 100 : volatility drag !"],
[5,"numpy","import numpy as np\na = np.arange(6).reshape(2, 3)\nprint(a.sum(axis=0))",["[3 5 7]","[ 3 12]","15","[0 1 2]"],"axis=0 somme le long des lignes : un résultat par colonne."],
[5,"numpy","import numpy as np\na = np.array([1, -2, 3])\nprint(np.where(a > 0, a, 0))",["[1 0 3]","[ 1 -2  3]","[0 2]","[True False True]"],"np.where choisit élément par élément."],
[5,"pandas","import pandas as pd\ns = pd.Series([100, 110, 99])\nprint(round(s.pct_change().iloc[-1], 2))",["-0.1","-11.0","0.1","-0.11"],"99/110 − 1 = −10 %."],
];
// Trouve le bug : toucher la ligne fautive (index à partir de 0)
export const BUGS = [
{d:2,u:"boucles",t:"La somme des nombres de 1 à n",code:["def somme(n):","    total = 0","    for i in range(1, n):","        total += i","    return total"],bug:2,fix:"for i in range(1, n + 1):",e:"range exclut la borne haute."},
{d:2,u:"boucles",t:"La moyenne d'une liste de prix",code:["def moyenne(prix):","    total = 0","    for p in prix:","        total = p","    return total / len(prix)"],bug:3,fix:"total += p",e:"On écrasait le total à chaque tour."},
{d:3,u:"fonctions",t:"Valeur actuelle d'un flux",code:["def va(flux, r, t):","    valeur = flux / (1 + r) * t","    return valeur","","print(va(110, 0.1, 1))"],bug:1,fix:"valeur = flux / (1 + r) ** t",e:"Puissance, pas multiplication. Le test avec t = 1 ne révèle rien !"},
{d:3,u:"fonctions",t:"Le payoff d'un call",code:["def payoff_call(S, K):","    if S > K:","        print(S - K)","    else:","        return 0"],bug:2,fix:"return S - K",e:"print affiche mais renvoie None."},
{d:3,u:"listes",t:"Rendements quotidiens",code:["def rendements(prix):","    out = []","    for i in range(len(prix)):","        out.append(prix[i] / prix[i-1] - 1)","    return out"],bug:2,fix:"for i in range(1, len(prix)):",e:"Pour i = 0, prix[-1] est le DERNIER prix : erreur silencieuse."},
{d:4,u:"dicts",t:"Compter les trades par ticker",code:["def compter(trades):","    c = {}","    for t in trades:","        c[t] += 1","    return c"],bug:3,fix:"c[t] = c.get(t, 0) + 1",e:"La clé n'existe pas au premier passage : KeyError."},
{d:4,u:"fonctions",t:"Maximum drawdown",code:["def max_dd(prix):","    pic, pire = prix[0], 0","    for p in prix:","        pic = min(pic, p)","        pire = min(pire, p / pic - 1)","    return pire"],bug:3,fix:"pic = max(pic, p)",e:"Le pic est le plus haut atteint jusqu'ici."},
{d:4,u:"listes",t:"Copier un portefeuille avant de le stresser",code:["ptf = [100, 200, 300]","stress = ptf","for i in range(len(stress)):","    stress[i] *= 0.9","print(sum(ptf))"],bug:1,fix:"stress = ptf.copy()",e:"Sans copie, on modifie aussi l'original."},
{d:5,u:"numpy",t:"Volatilité annualisée",code:["import numpy as np","def vol_ann(r):","    sigma = np.std(r, ddof=1)","    return sigma * 252"],bug:3,fix:"return sigma * np.sqrt(252)",e:"La volatilité grandit avec la racine du temps."},
{d:3,u:"objets",t:"Une classe Position",code:["class Position:","    def __init__(self, qty, px):","        self.qty = qty","        px = px","","    def valeur(self):","        return self.qty * self.px"],bug:3,fix:"self.px = px",e:"Sans self., l'attribut n'est jamais enregistré."},
{d:2,u:"bases",t:"Intérêts composés",code:["capital = 1000","taux = 5","for an in range(10):","    capital *= 1 + taux","print(capital)"],bug:1,fix:"taux = 0.05",e:"5 % s'écrit 0.05, sinon on multiplie par 6 chaque année."},
];
// Remets les lignes dans l'ordre
export const ORDER = [
{d:2,u:"boucles",t:"Compter les jours de hausse",lines:["rendements = [0.01, -0.02, 0.03]","hausses = 0","for r in rendements:","    if r > 0:","        hausses += 1","print(hausses)"],deps:[[],[],[0,1],[2],[3],[4]],e:"Initialiser, boucler, tester, compter, afficher."},
{d:3,u:"fonctions",t:"VAN d'une série de flux (le premier est à t = 0)",lines:["def van(flux, r):","    total = 0","    for t, f in enumerate(flux):","        total += f / (1 + r) ** t","    return total"],e:"enumerate fournit la date t de chaque flux."},
{d:3,u:"listes",t:"Cumuler la performance d'une série de rendements",lines:["def perf(rendements):","    niveau = 1.0","    for r in rendements:","        niveau *= 1 + r","    return niveau - 1"],e:"Les rendements se composent, ils ne s'additionnent pas."},
{d:4,u:"fonctions",t:"Trouver un TRI par dichotomie (flux classiques)",lines:["def tri(flux, lo=0.0, hi=1.0):","    for _ in range(60):","        mid = (lo + hi) / 2","        v = sum(f / (1 + mid) ** t for t, f in enumerate(flux))","        if v > 0: lo = mid","        else: hi = mid","    return mid"],e:"Si la VAN est positive, le taux testé est trop bas."},
{d:4,u:"numpy",t:"Simuler une trajectoire de prix (GBM)",lines:["import numpy as np","rng = np.random.default_rng(1)","mu, sigma, dt = 0.05, 0.2, 1/252","z = rng.standard_normal(252)","log_r = (mu - 0.5 * sigma**2) * dt + sigma * np.sqrt(dt) * z","prix = 100 * np.exp(np.cumsum(log_r))"],deps:[[],[0],[],[1],[2,3],[4]],e:"Paramètres, aléas, log-rendements, puis cumul et exponentielle."},
{d:5,u:"pandas",t:"Signal de croisement de moyennes mobiles",lines:["import pandas as pd","s = pd.Series(range(1, 101))","courte = s.rolling(5).mean()","longue = s.rolling(20).mean()","signal = (courte > longue).astype(int)","position = signal.shift(1)"],deps:[[],[0],[1],[1],[2,3],[4]],e:"Le shift(1) évite le look-ahead bias : on agit le lendemain du signal."},
];
