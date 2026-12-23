const BASE = 'https://cdn.jsdelivr.net/pyodide/v314.0.8/full/';
const HARNESS = `
import io, json, math, contextlib, traceback

def _eq(a, b):
    if hasattr(a, "tolist"): a = a.tolist()
    if hasattr(b, "tolist"): b = b.tolist()
    if hasattr(a, "item"): a = a.item()
    if a is None or b is None: return a is b
    if isinstance(a, bool) or isinstance(b, bool): return a == b
    if isinstance(a, (int, float)) and isinstance(b, (int, float)):
        return math.isclose(a, b, rel_tol=1e-6, abs_tol=1e-6)
    if isinstance(a, (list, tuple)) and isinstance(b, (list, tuple)):
        return len(a) == len(b) and all(_eq(x, y) for x, y in zip(a, b))
    if isinstance(a, dict) and isinstance(b, dict):
        return a.keys() == b.keys() and all(_eq(a[k], b[k]) for k in a)
    return a == b

def _err(ex):
    line = ""
    for fr in traceback.extract_tb(ex.__traceback__):
        if fr.filename == "<toi>": line = f" (ligne {fr.lineno})"
    if isinstance(ex, SyntaxError): line = f" (ligne {ex.lineno})"
    return f"{type(ex).__name__}: {ex}{line}"

def _run(code, tests_json):
    out, ns, results, error = io.StringIO(), {"__name__": "__main__"}, [], None
    with contextlib.redirect_stdout(out):
        try:
            exec(compile(code, "<toi>", "exec"), ns)
            for expr, expected in json.loads(tests_json):
                try:
                    exp = eval(expected, ns)
                    got = eval(expr, ns)
                    results.append({"expr": expr, "ok": bool(_eq(got, exp)), "got": repr(got)[:200], "exp": expected})
                except Exception as ex:
                    results.append({"expr": expr, "ok": False, "got": _err(ex), "exp": expected})
        except BaseException as ex:
            error = _err(ex)
    return json.dumps({"stdout": out.getvalue()[:4000], "results": results, "error": error})
`;
let py;
const boot = (async () => {
  try {
    const { loadPyodide } = await import(BASE + 'pyodide.mjs');
    py = await loadPyodide({ indexURL: BASE });
    py.runPython(HARNESS);
    postMessage({ type: 'ready' });
  } catch (e) { postMessage({ type: 'fail', error: String(e) }); }
})();
onmessage = async ({ data: { id, code, tests } }) => {
  await boot;
  try {
    const all = code + '\n' + tests.map(t => t.join('\n')).join('\n');
    if (/\b(numpy|pandas|np\.|pd\.)/.test(all)) {
      postMessage({ type: 'status', text: 'Chargement de NumPy / pandas…' });
      await py.loadPackagesFromImports(code);
    }
    postMessage({ id, type: 'start' });
    const run = py.globals.get('_run');
    const res = JSON.parse(run(code, JSON.stringify(tests)));
    run.destroy();
    postMessage({ id, type: 'done', ...res });
  } catch (e) { postMessage({ id, type: 'done', error: String(e.message || e), results: [] }); }
};
