// Undirected graph, adjacency matrix and list (notes: "Worked reminder: both forms").
import assert from 'node:assert/strict';
import { C, svg, t } from '../style.mjs';
import { W, table, ctext } from '../_oxa-cs-helpers.mjs';
import { gnode, gedge } from '../_oxa-cs-b01g.mjs';

export const slug = 'oxfordaqa-a-level-computer-science-9645-graphs';
const V = ['A', 'B', 'C', 'D', 'E'];
const edges = [['A', 'B'], ['A', 'C'], ['B', 'D'], ['C', 'D'], ['D', 'E']];
const M = V.map(() => V.map(() => 0));
edges.forEach(([a, b]) => { M[V.indexOf(a)][V.indexOf(b)] = 1; M[V.indexOf(b)][V.indexOf(a)] = 1; });
assert.deepEqual(M[3], [0, 1, 1, 0, 1]);
const deg = M.map((r) => r.reduce((x, y) => x + y, 0));
assert.deepEqual(deg, [2, 2, 2, 3, 1]); assert.equal(deg.reduce((x, y) => x + y, 0), 10);
const pos = { A: [90, 290], B: [210, 200], C: [210, 380], D: [330, 290], E: [440, 290] };
let b = '';
edges.forEach(([x, y]) => { b += gedge(pos[x], pos[y], { r: 28 }); });
V.forEach((v) => { b += gnode(...pos[v], v, { r: 28 }); });
b += ctext(265, 130, 'Undirected graph', { size: 20, weight: 700, fill: C.tealDark });
const rows = [['', ...V], ...V.map((v, i) => [v, ...M[i].map(String)])];
b += ctext(695, 130, 'Adjacency matrix', { size: 20, weight: 700, fill: C.tealDark });
b += table(545, 160, [50, 50, 50, 50, 50, 50], rows, { rh: 46, size: 20, bold: (r, c) => r === 0 || c === 0, fills: (r, c) => (c === 0 ? C.tealLight : (rows[r][c] === '1' ? C.cream : '#ffffff')) });
b += t(60, 450, 'Adjacency list', { size: 20, weight: 700, fill: C.tealDark });
const lists = V.map((v, i) => `${v}: ${V.filter((_, j) => M[i][j]).join(', ')}`);
lists.forEach((l, i) => { b += t(60 + i * 160, 486, l, { size: 19 }); });
b += t(60, 530, `Degrees: ${V.map((v, i) => `${v} ${deg[i]}`).join(', ')}; the total is 10, twice the number of edges (5).`, { size: 18, fill: C.muted });
b += t(60, 570, 'Key: cream cell = 1 (an edge); white cell = 0 (no edge).', { size: 16, fill: C.muted });
export const figures = [{
  name: '01-graph-matrix-list',
  after: '## Representing a graph: the adjacency matrix',
  svg: svg(W, 600, 'One graph, two representations', b),
  alt: 'Undirected graph with edges A-B, A-C, B-D, C-D and D-E, its 5 by 5 adjacency matrix, and adjacency list: A: B, C; B: A, D; C: A, D; D: B, C, E; E: D. Degrees A 2, B 2, C 2, D 3, E 1.',
  caption: 'The same undirected graph as an adjacency matrix and as an adjacency list. Row totals give the degrees: A 2, B 2, C 2, D 3, E 1.',
}];
