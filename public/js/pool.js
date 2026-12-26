// Met tout le contenu au même format
import { FIN } from './content/fin.js';
import { QUANT } from './content/quant.js';
import { PYQ, OUTPUT, BUGS, ORDER } from './content/python.js';
import { CODE } from './content/code.js';
import { BRAIN } from './content/brain.js';
import { DERIV_MCQ } from './content/deriv.js';
import { OPEN } from './content/open.js';
import { ECONO_MCQ, ECONO_OPEN } from './content/econo.js';
import { MACRO_MCQ, MACRO_OPEN } from './content/macro.js';
import { ATELIER_OUT, ATELIER_BUGS } from './content/atelier.js';
import { PLUS_FIN, PLUS_QUANT } from './content/plus_fin.js';
import { PLUS_DERIV, PLUS_ECONO, PLUS_MACRO } from './content/plus_deriv.js';
import { PLUS_OUT, PLUS_BUGS, PLUS_ORDER, PLUS_PYQ, PLUS_CODE } from './content/plus_py.js';
import { PLUS_BRAIN } from './content/plus_brain.js';
import { PLUS_OPEN } from './content/plus_open.js';

const rate = d => 700 + d * 150;
export const ITEMS = [];
const add = it => { it.r = rate(it.d); ITEMS.push(it); };
const mcq = (bank, dom) => Object.entries(bank).forEach(([u, list]) =>
  list.forEach(([d, q, o, e], i) => add({ id: `${dom}:${u}:${i}`, type: 'mcq', dom, u, d, q, o, e })));
mcq(FIN, 'fin'); mcq(DERIV_MCQ, 'fin'); mcq(QUANT, 'quant'); mcq(ECONO_MCQ, 'quant'); mcq(MACRO_MCQ, 'fin'); mcq(PYQ, 'py');
OUTPUT.forEach(([d, u, code, o, e], i) => add({ id: `out:${i}`, type: 'mcq', kind: 'out', dom: 'py', u, d, q: "Qu'affiche ce code ?", code, o, e }));
BUGS.forEach((b, i) => add({ id: `bug:${i}`, type: 'bug', dom: 'py', ...b }));
ORDER.forEach((b, i) => add({ id: `ord:${i}`, type: 'order', dom: 'py', ...b }));
CODE.forEach(c => add({ ...c, type: 'code', dom: 'py' }));
BRAIN.forEach((b, i) => add({ id: `brain:${i}`, type: b.o ? 'mcq' : 'num', dom: 'logic', u: 'brain', tol: 0.001, ...b }));
OPEN.forEach(([dom, u, d, q, model, points], i) => add({ id: `open:${i}`, type: 'open', dom, u, d, q, model, points }));
ECONO_OPEN.forEach(([dom, u, d, q, model, points], i) => add({ id: `eopen:${i}`, type: 'open', dom, u, d, q, model, points }));
MACRO_OPEN.forEach(([dom, u, d, q, model, points], i) => add({ id: `mopen:${i}`, type: 'open', dom, u, d, q, model, points }));
ATELIER_OUT.forEach(([d, u, code, o, e], i) => add({ id: `aout:${i}`, type: 'mcq', kind: 'out', dom: 'py', u, d, q: "Qu'affiche ce code ?", code, o, e }));
ATELIER_BUGS.forEach((b, i) => add({ id: `abug:${i}`, type: 'bug', dom: 'py', ...b }));

// banque étendue : une question par ligne, la bonne réponse en premier
const lignes = (bank, dom) => Object.entries(bank).forEach(([u, texte]) => texte.trim().split('\n').forEach((l, i) => {
  const [d, q, ...reste] = l.split('§'), e = reste.pop();
  add({ id: `plus:${u}:${i}`, type: 'mcq', dom, u, d: +d, q, o: reste, e });
}));
lignes(PLUS_FIN, 'fin'); lignes(PLUS_DERIV, 'fin'); lignes(PLUS_MACRO, 'fin'); lignes(PLUS_QUANT, 'quant'); lignes(PLUS_ECONO, 'quant');
PLUS_OUT.forEach(([d, u, code, o, e], i) => add({ id: `pout:${i}`, type: 'mcq', kind: 'out', dom: 'py', u, d, q: "Qu'affiche ce code ?", code, o, e }));
PLUS_BUGS.forEach((b, i) => add({ id: `pbug:${i}`, type: 'bug', dom: 'py', ...b }));
PLUS_ORDER.forEach((b, i) => add({ id: `pord:${i}`, type: 'order', dom: 'py', ...b }));
PLUS_PYQ.forEach(([u, d, q, a, b, c, f, e], i) => add({ id: `pq:${i}`, type: 'mcq', dom: 'py', u, d, q, o: [a, b, c, f], e }));
PLUS_CODE.forEach(c => add({ ...c, type: 'code', dom: 'py' }));
PLUS_BRAIN.forEach((b, i) => add({ id: `pbrain:${i}`, type: 'num', dom: 'logic', u: 'brain', tol: 0.001, ...b }));
PLUS_OPEN.forEach(([dom, u, d, q, model, points], i) => add({ id: `popen:${i}`, type: 'open', dom, u, d, q, model, points }));

// got : indices des lignes dans l'ordre proposé par le joueur
export const orderOk = (item, got) => got.length === item.lines.length && got.every((k, pos) =>
  item.deps ? item.deps[k].every(d => got.slice(0, pos).includes(d)) : k === pos);

export const byId = Object.fromEntries(ITEMS.map(i => [i.id, i]));
