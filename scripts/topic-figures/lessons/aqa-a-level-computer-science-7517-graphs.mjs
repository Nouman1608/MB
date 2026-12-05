// Mini example from the revision notes (4.2.4): undirected weighted graph with edges P-R 6, P-S 2, R-S 3, as drawing, matrix and list.
import assert from 'node:assert/strict';
import { C, svg, t, panel, ctext, W, state, tbl } from '../aqa-a-cs-helpers.mjs';

export const slug = 'aqa-a-level-computer-science-7517-graphs';
export const keys = ['P-R 6', 'R(6)', 'adjacency'];

const edges = [['P', 'R', 6], ['P', 'S', 2], ['R', 'S', 3]];
const vs = ['P', 'R', 'S'];
const w = (a, c) => { const e = edges.find(([x, y]) => (x === a && y === c) || (x === c && y === a)); return e ? String(e[2]) : '–'; };
const matrix = vs.map((a) => vs.map((c) => w(a, c)));
assert.deepEqual(matrix, [['–', '6', '2'], ['6', '–', '3'], ['2', '3', '–']]);
const list = vs.map((a) => `${a}: ` + vs.filter((c) => c !== a && w(a, c) !== '–').map((c) => `${c}(${w(a, c)})`).join(', '));
assert.deepEqual(list, ['P: R(6), S(2)', 'R: P(6), S(3)', 'S: P(2), R(3)']);

const pos = { P: [130, 230], R: [330, 230], S: [230, 400] };
let b = panel(30, 108, 400, 440);
b += t(60, 146, 'Undirected, weighted graph', { size: 19, weight: 700 });
edges.forEach(([a, c, wt]) => {
  const [x1, y1] = pos[a], [x2, y2] = pos[c];
  b += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${C.ink}" stroke-width="3.5"/>`;
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
  const dx = a === 'P' && c === 'R' ? 0 : (a === 'P' ? -26 : 26), dy = a === 'P' && c === 'R' ? -18 : 0;
  b += `<rect x="${mx + dx - 16}" y="${my + dy - 16}" width="32" height="30" rx="6" fill="#ffffff" stroke="${C.panelEdge}" stroke-width="1.5"/>` + t(mx + dx, my + dy + 6, String(wt), { size: 19, weight: 700, anchor: 'middle', fill: C.rust });
});
Object.entries(pos).forEach(([k, [x, y]]) => { b += state(x, y, k, { r: 28 }); });
b += panel(460, 108, 410, 280);
b += t(486, 146, 'Adjacency matrix', { size: 19, weight: 700 });
b += tbl(500, 164, [50, 70, 70, 70], [['', ...vs], ...vs.map((a, i) => [a, ...matrix[i]])], { size: 21, bold: (r, c) => r === 0 || c === 0, fills: (r, c) => (r === 0 || c === 0 ? C.tealLight : '#ffffff'), head: false }).svg;
b += ctext(665, 366, '– means no edge', { size: 16, fill: C.muted });
b += panel(460, 408, 410, 140);
b += t(486, 444, 'Adjacency list', { size: 19, weight: 700 });
list.forEach((l, i) => { b += t(500, 476 + i * 26, l, { size: 19 }); });
b += ctext(W / 2, 585, 'Each undirected edge appears in both endpoints\' lists, and the matrix is symmetric.', { size: 18, fill: C.muted });
export const figures = [{
  name: '01-weighted-graph-matrix-list',
  after: '## Worked example 1: an undirected weighted graph',
  svg: svg(W, 615, 'One graph, two representations', b),
  alt: 'An undirected weighted graph with three vertices P, R and S and edges P-R weight 6, P-S weight 2 and R-S weight 3. Its adjacency matrix has P row: no edge, 6, 2; R row: 6, no edge, 3; S row: 2, 3, no edge. Its adjacency list is P: R(6), S(2); R: P(6), S(3); S: P(2), R(3).',
  caption: 'The same undirected weighted graph as a drawing, an adjacency matrix and an adjacency list.',
}];
