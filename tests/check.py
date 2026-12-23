"""Exécute en vrai Python tout le contenu qui contient du code (numpy et pandas requis)."""
import contextlib, io, itertools, json, pathlib, subprocess, sys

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
        probe = PROBES.get(it['id'])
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
M = dict(m_margin=m_margin, m_hedge=m_hedge, m_tree=m_tree, m_forward=m_forward, m_bs=m_bs, m_bond=m_bond, m_swap=m_swap)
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
    try:
        read, fill, order, write = b['read'], b['fill'], b['order'], b['write']
        out = run(read['code'] + ('\n' + read['probe'] if read.get('probe') else ''))
        if read.get('probe') and out != read['o'][0]:
            errors.append((who, 'lire', out, read['o'][0]))
        ns = {}
        bons = [x[0] for x in fill['blanks']]
        exec(rempli(fill['code'], bons) + '\n' + fill['test'], ns)
        for k, choix in enumerate(fill['blanks']):
            for alt in choix[1:]:
                exec(rempli(fill['code'], bons[:k] + [alt] + bons[k + 1:]) + '\n' + fill['test'], {})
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

for e in errors[:30]:
    print('ÉCHEC', *e)
print('erreurs :', len(errors))
sys.exit(1 if errors else 0)
