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

for e in errors[:30]:
    print('ÉCHEC', *e)
print('erreurs :', len(errors))
sys.exit(1 if errors else 0)
