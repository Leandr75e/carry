"""Exécute en vrai Python tout le contenu qui contient du code (numpy, pandas et scipy requis)."""
import contextlib, io, itertools, json, pathlib, re, subprocess, sys
import numpy as np

root = pathlib.Path(__file__).resolve().parent.parent
exec((root / 'public/js/pyworker.js').read_text().split('const HARNESS = `')[1].split('`;')[0])
js = "const {ITEMS, orderOk}=await import('./public/js/pool.js');" \
     "const perm=a=>a.length?a.flatMap((x,i)=>perm([...a.slice(0,i),...a.slice(i+1)]).map(p=>[x,...p])):[[]];" \
     "for(const i of ITEMS) if(i.type==='order') i.ok=perm(i.lines.map((_,k)=>k)).filter(p=>orderOk(i,p));" \
     "console.log(JSON.stringify(ITEMS))"
items = json.loads(subprocess.check_output(['node', '--input-type=module', '-e', js], cwd=root))

# ce qu'on observe pour dire que deux ordres de lignes font la même chose
PROBES = {
    'ord:0': '', 'ord:1': 'print(van([-100, 60, 60], 0.1))', 'ord:2': 'print(perf([0.1, -0.1]))',
    'ord:3': 'print(tri([-100, 110]))', 'ord:4': 'print(prix.tolist())', 'ord:5': 'print(position.sum(), signal.sum())',
}
def run(code):
    out = io.StringIO()
    with contextlib.redirect_stdout(out):
        exec(code, {'__name__': '__main__'})
    return out.getvalue().rstrip('\n')

errors = []
for it in items:
    if it['type'] == 'code':
        r = json.loads(_run(it['sol'], json.dumps(it['tests'])))
        if r['error'] or not all(x['ok'] for x in r['results']):
            errors.append((it['id'], 'la solution échoue', r))
        r = json.loads(_run(it['s'], json.dumps(it['tests'])))
        if not r['error'] and all(x['ok'] for x in r['results']):
            errors.append((it['id'], 'le squelette passe déjà'))
    elif it.get('kind') == 'out':
        try:
            got = run(it['code'])
        except Exception as e:
            got = type(e).__name__
        if got != it['o'][0]:
            errors.append((it['id'], got, it['o'][0]))
    elif it['type'] == 'bug':
        code = list(it['code'])
        line = code[it['bug']]
        code[it['bug']] = line[:len(line) - len(line.lstrip())] + it['fix'].strip()
        try:
            run('\n'.join(code))
        except Exception as e:
            errors.append((it['id'], 'code corrigé', e))
    elif it['type'] == 'order':
        probe = PROBES.get(it['id'], '' if it['id'].startswith('pord:') else None)
        if probe is None:
            errors.append((it['id'], 'ajouter une sonde dans tests/check.py'))
            continue
        ref = run('\n'.join(it['lines']) + '\n' + probe)
        for p in itertools.permutations(range(len(it['lines']))):
            try:
                same = run('\n'.join(it['lines'][k] for k in p) + '\n' + probe) == ref
            except Exception:
                same = False
            accepted = list(p) in it['ok']
            if same != accepted:
                errors.append((it['id'], 'équivalent mais refusé' if same else 'accepté mais faux', p))

# Arène des algos : la solution de référence obtient trois étoiles, le squelette aucune
refs = {1: "def signal(p):\n    m = sum(p[-20:]) / len(p[-20:])\n    return 1 if p[-1] > m else -1\n",
        2: "def signal(p):\n    return (100 - p[-1]) / 3\n",
        3: "def signal(p):\n    m = sum(p[-20:]) / len(p[-20:])\n    return 1 if p[-1] > m else -1\n"}
algo_js = "const a=await import('./public/js/arcade/algo.js');const refs=%s;const out=[];" \
          "for(const l of [1,2,3]) for(const [k,c] of [['ref',refs[l]],['start',a.ALGO[l].starter]])" \
          "out.push([l,k,a.script(c,a.liveSet(l),a.ALGO[l].cost),a.ALGO[l].goal]);console.log(JSON.stringify(out))" % json.dumps(refs)
for level, kind, script, goal in json.loads(subprocess.check_output(['node', '--input-type=module', '-e', algo_js], cwd=root)):
    res = json.loads(_run(script, '[]'))
    if res['error'] or '@@' not in res['stdout']:
        errors.append(('algo', level, kind, res['error']))
        continue
    runs = json.loads(res['stdout'].split('@@')[1])['runs']
    sharpe = sum(r[0] for r in runs) / len(runs)
    stars = sum(sharpe >= g for g in goal)
    if stars != (3 if kind == 'ref' else 0):
        errors.append(('algo', level, kind, f'{stars} étoiles pour un Sharpe de {sharpe:.2f}'))

# Problèmes de dérivés : chaque réponse est recalculée ici, indépendamment du JavaScript
from math import exp, log, sqrt, erf
Phi = lambda x: 0.5 * (1 + erf(x / sqrt(2)))
def margin(p):
    bal, prev, days = p['n'] * p['IM'], p['F0'], []
    for close in p['closes']:
        bal += p['s'] * (close - prev) * p['n'] * p['Q']
        call = p['n'] * p['IM'] - bal if bal < p['n'] * p['MM'] - 1e-6 else 0
        bal, prev = bal + call, close
        days.append((call, bal))
    return days
def carry(p):
    g = 1 + p['r'] / 100
    return (p['S'] + p['C'] / g ** p['tC'] - p['D'] / g ** p['tD']) * g ** p['T']
def bisect(fn, lo, hi):
    for _ in range(200):
        m = (lo + hi) / 2
        lo, hi = (m, hi) if (fn(lo) < 0) == (fn(m) < 0) else (lo, m)
    return (lo + hi) / 2
def tree(S, K, u, d, r, dt, n, call, american):
    pay = lambda x: max(x - K, 0) if call else max(K - x, 0)
    def val(x, k):
        if k == n:
            return pay(x)
        fu, fd = val(x * u, k + 1), val(x * d, k + 1)
        delta = (fu - fd) / (x * u - x * d)          # portefeuille répliquant, pas de probabilité
        hold = delta * x + (fd - delta * x * d) * exp(-r * dt)
        return max(hold, pay(x)) if american else hold
    return val(S, 0)
def bs(S, K, r, s, T, call):
    d1 = (log(S / K) + (r + s * s / 2) * T) / (s * sqrt(T)); d2 = d1 - s * sqrt(T)
    c = S * Phi(d1) - K * exp(-r * T) * Phi(d2)
    return d1, d2, (c if call else c - S + K * exp(-r * T))
def price(c, y, n):
    return sum((c + (100 if t == n else 0)) / (1 + y) ** t for t in range(1, n + 1))
def macaulay(c, y, n):
    h = 1e-6
    return -(price(c, y + h, n) - price(c, y - h, n)) / (2 * h) / price(c, y, n) * (1 + y)
F = {
 'fwd_payoff': lambda p: p['s'] * (p['S'] - p['K']) * p['n'],
 'fwd_value': lambda p: (p['S'] * exp(p['r']/100*p['T']) - p['K']) * exp(-p['r']/100*p['T']),
 'margin_call': lambda p: [c for c in margin(p) if c[0]][0][0],
 'margin_bal': lambda p: margin(p)[-1][1],
 'n_from_stats': lambda p: p['rho'] * p['sS'] / p['sF'] * p['Qa'] / p['Qc'],
 'var_elim': lambda p: 100 * p['rho'] ** 2,
 'f_carry': lambda p: carry(p),
 'arb_carry': lambda p: abs(p['Fm'] - carry(p)),
 'margin_price': lambda p: bisect(lambda x: p['IM'] + p['s'] * (x - p['F0']) * p['Q'] - p['MM'], 0, 1000),
 'f_simple': lambda p: p['S'] / exp(-p['r']/100*p['T']),
 'f_yield': lambda p: p['S'] * exp(-p['q']/100*p['T']) * exp(p['r']/100*p['T']),
 'f_income': lambda p: p['S'] * exp(p['r']/100) - p['D'] * exp(p['r']/100*(p['T']-p['tD'])),
 'f_storage': lambda p: p['S'] * exp(p['r']/100*p['T']) + p['u'],
 'f_fx': lambda p: p['S'] * exp(p['rd']/100*p['T']) / exp(p['rf']/100*p['T']),
 'h_star': lambda p: (p['rho']*p['sS']*p['sF']) / p['sF']**2,
 'n_contracts': lambda p: p['h'] * p['Qa'] / p['Qc'],
 'beta_hedge': lambda p: p['V'] * (p['beta'] - p['cible']) / p['F'] / p['m'],
 'to_cont': lambda p: log((1 + p['R']/100/p['m']) ** p['m']) * 100,
 'fwd_rate': lambda p: bisect(lambda f: exp(p['R1']/100*p['T1']) * exp(f/100*(p['T2']-p['T1'])) - exp(p['R2']/100*p['T2']), -20, 40),
 'bootstrap': lambda p: bisect(lambda z: p['c']*exp(-p['r1']/100) + (100+p['c'])*exp(-2*z/100) - p['P'], -10, 30),
 'accrued': lambda p: p['c'] * p['j'] / 360,
 'fra': lambda p: p['N']*1000 * ((1 + p['L']/100*p['j']/360) - (1 + p['K']/100*p['j']/360)) / (1 + p['L']/100*p['j']/360),
 'dv01': lambda p: p['D'] * p['P'] * 100,
 'dur_conv': lambda p: -p['D']*p['dy']/100 + p['C']*p['dy']**2/2e6,
 'macaulay': lambda p: macaulay(p['c'], p['y']/100, p['n']),
 'dur_hedge': lambda p: (p['P']*p['DP']) / (p['VF']*p['DF']),
 'comp_adv': lambda p: (p['fb'] + p['va']) - (p['fa'] + p['vb']),
 'swap_rate_b': lambda p: p['fb'] - ((p['fb'] - p['fa']) - p['dV'] - p['bank']) / 2,
 'swap_value': lambda p: p['N']*1000 * ((1+p['L']/200)*exp(-p['z1']/200) - (p['K']/200*exp(-p['z1']/200) + (1+p['K']/200)*exp(-p['z2']/100))),
 'lb_call': lambda p: p['S'] - p['K']/exp(p['r']/100*p['T']),
 'lb_put': lambda p: p['K']/exp(p['r']/100*p['T']) - p['S'],
 'parity_put': lambda p: p['c'] + p['K']*exp(-p['r']/100*p['T']) - p['S'],
 'parity_arb': lambda p: abs((p['c'] - p['p']) - (p['S'] - p['K']*exp(-p['r']/100))),
 'bull': lambda p: max(p['ST']-p['K1'],0) - max(p['ST']-p['K2'],0) - p['cost'],
 'straddle': lambda p: bisect(lambda x: abs(x-p['K']) - p['c'] - p['p'], p['K'] if p['up'] else 0, 1000 if p['up'] else p['K']),
 'butterfly': lambda p: max(p['ST']-p['K']+p['w'],0) - 2*max(p['ST']-p['K'],0) + max(p['ST']-p['K']-p['w'],0) - p['cost'],
 'box': lambda p: (p['K2']-p['K1']) / exp(p['r']/100*p['T']),
 'hazard': lambda p: (p['s']/100) / ((100-p['R'])/100),
 'cum_pd': lambda p: 100 - 100*exp(-p['l']/100)**p['T'],
 'risky_zc': lambda p: exp(-p['r']/100) * (100*exp(-p['l']/100) + p['R']*(1-exp(-p['l']/100))),
 'p_rn': lambda p: (exp(p['r']/100*p['T']) - p['d']) / (p['u'] - p['d']),
 'tree1': lambda p: tree(p['S'], p['K'], p['u'], p['d'], p['r']/100, p['T'], 1, p['call'], False),
 'tree_delta': lambda p: ((max(p['S']*p['u']-p['K'],0) - max(p['S']*p['d']-p['K'],0)) / (p['S']*(p['u']-p['d']))) - (0 if p['call'] else 1),
 'tree2_am': lambda p: tree(p['S'], p['K'], p['u'], p['d'], p['r']/100, p['dt'], 2, False, True),
 'bs_d': lambda p: bs(p['S'],p['K'],p['r']/100,p['s']/100,p['T'],True)[1 if p['two'] else 0],
 'bs_price': lambda p: bs(p['S'],p['K'],p['r']/100,p['s']/100,p['T'],p['call'])[2],
 'vol_ann': lambda p: sqrt(252 * p['s']**2),
 'delta_gamma': lambda p: p['dS']*(p['D'] + p['G']*p['dS']/2),
 'dg_neutral': lambda p: -p['delta'] + p['gamma']/p['gOpt']*p['dOpt'],
 'theta': lambda p: -p['G'] * (p['s']/100*p['S'])**2 / 2,
 'vega': lambda p: p['vega']*p['dv'],
}
js = "const m=await import('./public/js/content/deriv.js');const out=[];for(const g of m.DERIV_GEN)for(let i=0;i<150;i++){const x=g();out.push([x.k,x.p,x.a,x.tol])}console.log(JSON.stringify(out))"
kinds = set()
for k, p, a, tol in json.loads(subprocess.check_output(['node', '--input-type=module', '-e', js], cwd=root)):
    kinds.add(k)
    ref = F[k](p)
    # la référence Python doit tomber bien à l'intérieur de la tolérance affichée
    if abs(ref - a) > tol * 0.75 + 1e-9:
        errors.append(('dérivés', k, f'{a} contre {ref} (tolérance {tol}) avec {p}'))
if kinds != set(F):
    errors.append(('dérivés', 'liste', str(kinds ^ set(F))))

# Calculs à plusieurs étapes : même principe, étape par étape
def m_margin(p):
    d = margin(p)
    return [d[0][1], [c for c, _ in d if c][0], d[-1][1]]
def m_hedge(p):
    h = p['rho'] * p['sS'] / p['sF']
    return [h, h * p['Qa'] / p['Qc'], 100 * p['rho'] ** 2]
def m_tree(p):
    g = exp(p['r'] / 100 * p['T'])
    q = (g - p['d']) / (p['u'] - p['d'])
    cu, cd = max(p['S'] * p['u'] - p['K'], 0), max(p['S'] * p['d'] - p['K'], 0)
    return [q, (q * cu + (1 - q) * cd) / g, (cu - cd) / (p['S'] * (p['u'] - p['d']))]
def m_forward(p):
    I = p['D'] * exp(-p['r'] / 200)
    F = (p['S'] - I) * exp(p['r'] / 100)
    return [I, F, abs(p['Fm'] - F)]
def m_bs(p):
    s, r = p['s'] / 100, p['r'] / 100
    d1 = (log(p['S'] / p['K']) + (r + s * s / 2) * p['T']) / (s * sqrt(p['T']))
    d2 = d1 - s * sqrt(p['T'])
    return [d1, d2, p['S'] * Phi(d1) - p['K'] * exp(-r * p['T']) * Phi(d2)]
def m_bond(p):
    y, flux = p['y'] / 100, [p['c'], 100 + p['c']]
    va = [x / (1 + y) ** (t + 1) for t, x in enumerate(flux)]
    P = sum(va)
    D = sum((t + 1) * v for t, v in enumerate(va)) / P
    return [P, D, -D / (1 + y) * p['dy'] / 100]
def m_swap(p):
    gain = (p['fb'] - p['fa']) - p['dVar']
    each = (gain - p['fee']) / 2
    return [gain, each, p['fb'] - each]
def m_spread(p):
    net = p['c1'] - p['c2']
    return [net, p['K2'] - p['K1'] - net, p['K1'] + net]
def m_hedgedelta(p):
    return [p['n'] * p['d0'], p['n'] * (p['d1'] - p['d0']), p['n'] * p['d1']]
M = dict(m_spread=m_spread, m_hedgedelta=m_hedgedelta, m_margin=m_margin, m_hedge=m_hedge, m_tree=m_tree, m_forward=m_forward, m_bs=m_bs, m_bond=m_bond, m_swap=m_swap)
js = "const m=await import('./public/js/content/multi.js');const out=[];for(const g of m.MULTI_GEN)for(let i=0;i<150;i++){const x=g();out.push([x.k,x.p,x.steps.map(s=>[s.a,s.tol])])}console.log(JSON.stringify(out))"
seen = set()
for k, p, steps in json.loads(subprocess.check_output(['node', '--input-type=module', '-e', js], cwd=root)):
    seen.add(k)
    for n, (ref, (a, tol)) in enumerate(zip(M[k](p), steps)):
        if abs(ref - a) > tol * 0.75 + 1e-9:
            errors.append(('étapes', k, f'étape {n + 1} : {a} contre {ref} (tolérance {tol}) avec {p}'))
if seen != set(M):
    errors.append(('étapes', 'liste', str(seen ^ set(M))))

# Blocs Python : chaque palier est exécuté
js = "const m=await import('./public/js/content/blocs.js');const {orderOk}=await import('./public/js/pool.js');" \
     "const perm=a=>a.length?a.flatMap((x,i)=>perm([...a.slice(0,i),...a.slice(i+1)]).map(p=>[x,...p])):[[]];" \
     "console.log(JSON.stringify(m.BLOCS.map(b=>({...b,accepted:perm(b.order.lines.map((_,k)=>k)).filter(p=>orderOk({...b.order},p))}))))"
def rempli(code, valeurs):
    morceaux = code.split('___')
    assert len(morceaux) == len(valeurs) + 1, 'nombre de trous'
    return ''.join(m + v for m, v in zip(morceaux, list(valeurs) + ['']))
for b in json.loads(subprocess.check_output(['node', '--input-type=module', '-e', js], cwd=root)):
    who = 'bloc:' + b['id']
    # aucun réglage ne se choisit sur le test
    tout = ' '.join([b['read']['code'], b['fill']['code'], *b['order']['lines'], b['write']['sol']])
    if re.search(r'(argmin|argmax|min|max)\(\s*(test|erreur_test)\b', tout):
        errors.append((who, 'choix fait sur le test'))
    try:
        read, fill, order, write = b['read'], b['fill'], b['order'], b['write']
        out = run(read['code'] + ('\n' + read['probe'] if read.get('probe') else ''))
        if read.get('probe') and out != read['o'][0]:
            errors.append((who, 'lire', out, read['o'][0]))
        ns = {}
        bons = [x[0] for x in fill['blanks']]
        avant = fill.get('avant', '')  # code fourni, replié à l'écran mais exécuté
        exec(avant + '\n' + rempli(fill['code'], bons) + '\n' + fill['test'], ns)
        for k, choix in enumerate(fill['blanks']):
            for alt in choix[1:]:
                exec(avant + '\n' + rempli(fill['code'], bons[:k] + [alt] + bons[k + 1:]) + '\n' + fill['test'], {})
        manquants = [x for x in bons if x not in fill['tokens']]
        if manquants or not 2 <= len(bons) <= 5:
            errors.append((who, 'compléter : jetons ou nombre de trous', manquants, len(bons)))
        ref = run('\n'.join(order['lines']) + '\n' + order['probe'])
        for p in itertools.permutations(range(len(order['lines']))):
            try:
                same = run('\n'.join(order['lines'][k] for k in p) + '\n' + order['probe']) == ref
            except Exception:
                same = False
            if same != (list(p) in b['accepted']):
                errors.append((who, 'ordre : équivalent mais refusé' if same else 'ordre : accepté mais faux', p))
                break
        r = json.loads(_run(write['sol'], json.dumps(write['tests'])))
        if r['error'] or not all(x['ok'] for x in r['results']):
            errors.append((who, 'écrire : la solution échoue', r))
        r = json.loads(_run(write['s'], json.dumps(write['tests'])))
        if not r['error'] and all(x['ok'] for x in r['results']):
            errors.append((who, 'écrire : le squelette passe déjà'))
    except Exception as e:
        errors.append((who, type(e).__name__, str(e)))

# Chasse au bug de l'atelier : le code corrigé passe son contrôle, le code d'origine non
for it in items:
    if it['type'] == 'bug' and it.get('test'):
        code = list(it['code'])
        line = code[it['bug']]
        code[it['bug']] = line[:len(line) - len(line.lstrip())] + it['fix'].strip()
        for src, doit in (('\n'.join(code), True), ('\n'.join(it['code']), False)):
            try:
                exec(src + '\n' + it['test'], {}); ok = True
            except Exception:
                ok = False
            if ok != doit:
                errors.append((it['id'], 'bug', 'le corrigé échoue' if doit else 'le bug passe'))

# Économétrie : réponses et sorties de régression recalculées ici (lois de Student, Fisher et khi-deux de SciPy)
from scipy import stats
E = {
 'e_pente': lambda p: p['cov'] / p['vx'],
 'e_prevision': lambda p: p['my'] + p['b'] * (p['x0'] - p['mx']),
 'e_r2': lambda p: (p['sct'] - p['scr']) / p['sct'],
 'e_r2aj': lambda p: 1 - ((1-p['R2'])/(p['n']-p['k']-1)) / (1/(p['n']-1)),
 'e_tstat': lambda p: (p['b'] - p['b0']) / p['se'],
 'e_ic': lambda p: p['b'] + (1 if p['haut'] else -1) * stats.t.ppf(.975, p['n']-2) * p['se'],
 'e_f': lambda p: p['R2'] * (p['n']-p['k']-1) / (p['k'] * (1-p['R2'])),
 'e_fres': lambda p: (p['sc']-p['nc']) * (p['n']-p['k']-1) / (p['q'] * p['nc']),
 'e_bp': lambda p: p['n'] * p['R2'],
 'e_trob': lambda p: p['b'] / p['se'] / p['m'],
 'e_dw': lambda p: float(np.sum(np.diff(p['e'])**2) / np.sum(np.square(p['e']))),
 'e_rho': lambda p: (2 - p['d']) / 2,
 'e_vif': lambda p: (1 - p['R2']) ** -1,
 'e_sevif': lambda p: p['s0'] * sqrt(1 / (1 - p['R2'])),
 'e_biais': lambda p: p['bz'] * p['cov'] / p['vx'],
 'e_iv': lambda p: p['cy'] / p['cx'],
 'e_adf': lambda p: p['g'] / p['se'],
 'e_rw': lambda p: sqrt(p['t'] * p['s'] ** 2),
 'e_moyenne': lambda p: bisect(lambda m: m - p['c'] - p['phi'] * m, -1000, 1000),
 'e_prevision_ar': lambda p: p['phi']**p['h'] * p['y'] + p['c'] * sum(p['phi']**i for i in range(p['h'])),
}
MACRO = {
 'm_elast': lambda p: ((p['Q1'] - p['Q0']) / p['Q0']) / ((p['P1'] - p['P0']) / p['P0']),
 'm_equil': lambda p: bisect(lambda x: p['A'] - p['b'] * x - p['c'] - p['d'] * x, -1000, 1000),
 # recette marginale (différence centrée) égale au coût marginal
 'm_monop': lambda p: p['A'] - p['B'] * bisect(lambda q: ((p['A'] - p['B']*(q+.5))*(q+.5) - (p['A'] - p['B']*(q-.5))*(q-.5)) - p['c'], 0, 1000),
 'm_lerner': lambda p: 1 - p['Cm'] / p['P'],
 'm_hhi': lambda p: float(np.dot(p['s'], p['s'])),
 'm_mixte': lambda p: bisect(lambda q: q * p['g'] - (1 - q) * p['h'], 0, 1),
 # indifférence entre coopérer toujours et trahir une fois
 'm_repete': lambda p: bisect(lambda d: p['R'] / (1 - d) - p['T'] - d * p['P'] / (1 - d), 0, .999999),
 'm_reel': lambda p: ((100 + p['i']) / (100 + p['pi']) - 1) * 100,
 'm_defl': lambda p: round(p['nominal'] / p['reel'] * 100),
 'm_croiss': lambda p: ((100 + p['gn']) / (100 + p['pi']) - 1) * 100,
 'm_taylor': lambda p: p['re'] + 1.5 * p['pi'] - .5 * p['cible'] + p['y'] / 2,
 'm_taylorvar': lambda p: p['d'] + p['phi'] * p['d'],
 'm_fwd': lambda p: bisect(lambda f: (1 + p['r1'] / 100) * (1 + f / 100) - (1 + p['r2'] / 100) ** 2, -50, 50),
 'm_prime': lambda p: p['R3'] - float(np.mean(p['e'])),
 'm_pti': lambda p: p['S'] * (100 + p['rx']) / (100 + p['re']),
 'm_pnc': lambda p: p['S'] + p['S'] * (p['rx'] - p['re']) / 100,
 'm_ppa': lambda p: p['px'] / p['pe'],
 'm_mult': lambda p: p['dG'] * sum(p['c'] ** n for n in range(2000)),
 'm_multo': lambda p: sum((p['c'] * (1 - p['t']) - p['m']) ** n for n in range(2000)),
 'm_islm': lambda p: float(np.linalg.solve([[1, p['b']], [1, -p['d']]], [p['A'], p['C']])[0]),
 'm_surp': lambda p: (p['publie'] - p['attendu']) / .1 * p['beta'],
 'm_dur': lambda p: -p['D'] * p['bps'] / 10000 * 100,
}
def verifie(cond, *quoi):
    if not cond:
        errors.append(('économétrie',) + quoi)
# signe attendu de chaque effet : (variable expliquée, explicative)
SIGNES = {('loyer', 'surface'): 1, ('loyer', 'etage'): 1, ('loyer', 'distance'): -1, ('ventes', 'pub'): 1, ('ventes', 'prix'): -1,
          ('spread', 'levier'): 1, ('spread', 'taille'): -1, ('salaire', 'etudes'): 1, ('salaire', 'exper'): 1,
          ('conso', 'revenu'): 1, ('conso', 'taux'): -1}
def p_ok(affiche, vraie):
    return vraie < .001 if affiche == '<0.001' else vraie >= .001 - 1e-9 and abs(affiche - vraie) < .0006
def petit(x):
    return x == '<0.001' or x < .05
def lignes(code):
    """nom -> [coef, écart-type, t, p] pour les lignes d'un tableau MCO"""
    out = {}
    for l in code.split('\n'):
        m = re.match(r'^(\S+)\s+(-?[\d.]+)\s+([\d.]+)\s+(-?[\d.]+)\s+(<?[\d.]+)$', l)
        if m:
            out[m[1]] = [x if x[0] == '<' else float(x) for x in m.groups()[1:]]
    return out
def sortie(it):
    p, v, code, k = it['p'], it['v'], it['code'], it['k']
    tab = lignes(code)
    if k in ('s_mco', 's_test', 's_fisher', 's_hetero', 's_auto'):
        df = p['n'] - len(tab)
        for nom, (b, se, t, pval) in tab.items():
            verifie(abs(t - b / se) < .006 and p_ok(pval, 2 * stats.t.sf(abs(b / se), df)), k, 'ligne', nom, b, se, t, pval)
            if nom != 'const':
                y = re.match(r'MCO : (\S+)', code)[1]
                verifie((b > 0) == (SIGNES.get((y, nom)) == 1), k, 'signe peu plausible', y, nom, b)
        noms = [n for n in tab if n != 'const']
        R2 = float(re.search(r'R² = ([\d.]+)', code)[1])
        mini = [(tab[n][0]/tab[n][1])**2 / ((tab[n][0]/tab[n][1])**2 + df) for n in noms]
        verifie(all(R2 >= m - .002 for m in mini) and (len(noms) > 1 or abs(R2 - mini[0]) < .002), k, 'R² incompatible avec les t', code)
    if k == 's_mco':
        verifie(v == ('hausse' if tab[noms[0]][0] > 0 else 'baisse'), k, v, code)
    elif k == 's_r2':
        adj = lambda R, q: 1 - (1 - R) * (p['n'] - 1) / (p['n'] - q - 1)
        a, b = adj(p['RA'], p['kA']), adj(p['RB'], p['kB'])
        verifie(v == ('A' if a > b else 'B') and f'{a:.3f}' in code and f'{b:.3f}' in code and p['RB'] > p['RA'], k, v, a, b)
    elif k == 's_test':
        sig = [petit(tab[n][3]) for n in noms]
        verifie(v == {(True, True): 'deux', (True, False): 'x', (False, True): 'z', (False, False): 'aucune'}[tuple(sig)], k, v, code)
    elif k == 's_fisher':
        F_, op, pF = re.search(r'= ([\d.]+)\s+Prob\(F\) (<|=) ([\d.]+)', code).groups()
        F_, pF = float(F_), '<0.001' if op == '<' else float(pF)
        ref = (p['R2'] / p['k']) / ((1 - p['R2']) / (p['n'] - p['k'] - 1))
        verifie(abs(F_ - ref) < .006 and p_ok(pF, stats.f.sf(ref, p['k'], p['n'] - p['k'] - 1)) and v == ('utile' if petit(pF) else 'rien'), k, v, code)
    elif k == 's_hetero':
        op, pval = re.search(r'p (<|=) ([\d.]+)$', code).groups()
        pval = '<0.001' if op == '<' else float(pval)
        verifie(p_ok(pval, stats.chi2.sf(p['LM'], 2)) and v == ('hetero' if petit(pval) else 'homo'), k, v, code)
    elif k == 's_auto':
        d = float(re.search(r'Watson = ([\d.]+)', code)[1])
        verifie(v == ('pos' if d < 1.5 else 'neg' if d > 2.5 else 'non'), k, v, d)
    elif k == 's_multi':
        verifie(v == ('colin' if p['vif'] > 10 else 'ok') and f"{p['vif']:.1f}" in code, k, v, code)
    elif k == 's_endo':
        verifie(v == ('sur' if p['court'] > p['long'] else 'sous'), k, v, code)
    elif k == 's_statio':
        tau = float(re.search(r'τ = (-?[\d.]+)', code)[1])
        verifie(abs(tau - p['gam'] / p['se']) < .006 and v == ('stat' if tau < -2.86 else 'unit') and abs(tau + 2.86) > .3, k, v, code)
    elif k == 's_ar':
        phi = p['phi']
        unite = abs(phi - 1) / p['se'] < 2
        attendu = 'marche' if unite else 'expl' if phi > 1 else 'alterne' if phi < 0 else 'retour'
        verifie(v == attendu, k, v, phi, p['se'])

js = "const m=await import('./public/js/content/econo.js');const out={num:[],sortie:[],lois:[]};" \
     "for(const g of m.ECONO_GEN)for(let i=0;i<200;i++)out.num.push(g());" \
     "for(const g of Object.values(m.ECONO_SORTIE))for(let i=0;i<300;i++)out.sortie.push(g());" \
     "for(const t of [.3,1,2.1,4,8])for(const d of [5,28,120])out.lois.push([t,d,m.tPval(t,d),m.fPval(t,2,d),m.tCrit(d)]);" \
     "console.log(JSON.stringify(out))"
data = json.loads(subprocess.check_output(['node', '--input-type=module', '-e', js], cwd=root))
for t, d, pt, pf, tc in data['lois']:
    verifie(abs(pt - 2*stats.t.sf(t, d)) < 1e-8 and abs(pf - stats.f.sf(t, 2, d)) < 1e-8 and abs(tc - stats.t.ppf(.975, d)) < 1e-6, 'loi', t, d)
vus = set()
for it in data['num']:
    vus.add(it['k'])
    ref = E[it['k']](it['p'])
    verifie(abs(ref - it['a']) <= it['tol'] / 2 + 1e-9, it['k'], it['p'], it['a'], ref)
verifie(vus == set(E), 'générateurs non couverts', set(E) - vus)
for it in data['sortie']:
    sortie(it)
    verifie(len(set(it['o'])) == 4, it['k'], 'choix en double', it['o'])
    verifie(max(len(l) for l in it['code'].split('\n')) <= 44, it['k'], 'sortie trop large', it['code'])

for e in errors[:30]:
    print('ÉCHEC', *e)
print('erreurs :', len(errors))

# macro et micro : chaque calcul refait à part, et les scénarios de publication
js = "const m=await import('./public/js/content/macro.js');const out={num:[],scen:[]};" \
     "for(const g of m.MACRO_GEN)for(let i=0;i<300;i++)out.num.push(g());" \
     "for(let i=0;i<600;i++)out.scen.push(m.MACRO_SCEN.m_news());" \
     "console.log(JSON.stringify(out))"
macro = json.loads(subprocess.check_output(['node', '--input-type=module', '-e', js], cwd=root))
erreurs_macro = []
for it in macro['num']:
    attendu = MACRO[it['k']](it['p'])
    if not abs(attendu - it['a']) <= it['tol'] / 2:
        erreurs_macro.append((it['k'], it['p'], it['a'], attendu))
if {it['k'] for it in macro['num']} != set(MACRO):
    erreurs_macro.append(('générateurs sans vérification', {it['k'] for it in macro['num']} ^ set(MACRO)))
for it in macro['scen']:
    p = it['p']
    s = p['publie'] - p['attendu']
    attendu = 'nul' if abs(s) < 1e-9 else 'haut' if s > 0 else 'bas'
    lu = dict(re.findall(r'(précédent|consensus|publié)\s+(-?[\d.]+)', it['code']))
    if it['v'] != attendu or float(lu['publié']) != p['publie'] or float(lu['consensus']) != p['attendu'] or len(set(it['o'])) != 4:
        erreurs_macro.append(('scénario', p, it['v']))
print('macro : erreurs :', len(erreurs_macro))
for e in erreurs_macro[:10]:
    print(e)
sys.exit(1 if errors or erreurs_macro else 0)
