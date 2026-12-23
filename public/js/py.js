// Python dans le navigateur (Pyodide) via un Web Worker
let worker, ready, seq = 0;
const pending = new Map();
let onStatus = () => {};
function boot() {
  worker = new Worker('js/pyworker.js', { type: 'module' });
  ready = new Promise((res, rej) => {
    worker.onmessage = ({ data }) => {
      if (data.type === 'ready') return res();
      if (data.type === 'fail') { worker.terminate(); worker = null; return rej(new Error(data.error)); }
      if (data.type === 'status') return onStatus(data.text);
      const p = pending.get(data.id); if (!p) return;
      if (data.type === 'start') { p.timer = setTimeout(() => kill(data.id), 12000); return; }
      clearTimeout(p.timer); pending.delete(data.id); p.res(data);
    };
    worker.onerror = () => { worker = null; rej(new Error('chargement')); };
  });
  ready.catch(() => {});
}
function kill(id) {
  worker.terminate(); worker = null;
  pending.get(id)?.res({ error: 'Temps dépassé : boucle infinie ? Python a été redémarré.', results: [] });
  pending.delete(id);
}
export function warmup() { if (!worker) boot(); }
export async function runPython(code, tests = [], status = () => {}) {
  onStatus = status;
  if (!worker) { status('Démarrage de Python… (quelques secondes la première fois)'); boot(); }
  try { await ready; }
  catch { return { error: 'Python n’a pas pu se charger. Vérifie ta connexion puis réessaie.', results: [], offline: true }; }
  const id = ++seq;
  return new Promise(res => { pending.set(id, { res }); worker.postMessage({ id, code, tests }); });
}
