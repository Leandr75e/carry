// Éditeur de code adapté au clavier iPhone
import { $, $$, esc } from './fx.js';
import { runPython, warmup } from './py.js';
const KEYS = ['⇥', '(', ')', '[', ']', ':', '=', '"', "'", '_', '.', ',', '+', '-', '*', '/', '<', '>', '{', '}', '#'];
export function editorHTML(code) {
  return `<div class="editor">
    <textarea spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" aria-label="Ton code Python">${esc(code)}</textarea>
    <div class="keys">${KEYS.map(k => `<button type="button" data-k="${esc(k)}" aria-label="${k === '⇥' ? 'Indenter' : esc(k)}">${esc(k)}</button>`).join('')}</div>
  </div>`;
}
export function bindEditor(root) {
  const ta = $('textarea', root);
  const insert = s => { ta.setRangeText(s, ta.selectionStart, ta.selectionEnd, 'end'); ta.dispatchEvent(new Event('input')); };
  const grow = () => { ta.rows = Math.max(7, ta.value.split('\n').length + 1); };
  ta.addEventListener('input', grow); grow();
  // iOS remplace " par des guillemets typographiques : on corrige
  ta.addEventListener('input', () => {
    if (/[“”‘’]/.test(ta.value)) { const p = ta.selectionStart; ta.value = ta.value.replace(/[“”]/g, '"').replace(/[‘’]/g, "'"); ta.setSelectionRange(p, p); }
  });
  ta.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const line = ta.value.slice(0, ta.selectionStart).split('\n').pop();
      insert('\n' + line.match(/^ */)[0] + (line.trimEnd().endsWith(':') ? '    ' : ''));
    } else if (e.key === 'Tab') { e.preventDefault(); insert('    '); }
  });
  $$('.keys button', root).forEach(b => {
    b.addEventListener('pointerdown', e => e.preventDefault());
    b.addEventListener('click', () => { ta.focus(); insert(b.dataset.k === '⇥' ? '    ' : b.dataset.k); });
  });
  warmup();
  return ta;
}
export function resultHTML(r) {
  let h = '';
  if (r.results?.length) h += `<ul class="tests">${r.results.map(t => `<li class="${t.ok ? 'ok' : 'ko'}"><code>${esc(t.expr)}</code><span>${t.ok ? 'réussi' : `attendu ${esc(t.exp)}, obtenu ${esc(t.got)}`}</span></li>`).join('')}</ul>`;
  if (r.stdout) h += `<pre class="code out">${esc(r.stdout)}</pre>`;
  if (r.error) h += `<p class="err">${esc(r.error)}</p>`;
  return h || '<p class="muted">Code exécuté, rien à afficher. Ajoute un print().</p>';
}
export { runPython };
