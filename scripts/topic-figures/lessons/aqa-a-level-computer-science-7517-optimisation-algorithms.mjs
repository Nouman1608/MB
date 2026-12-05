// Dijkstra trace on the notes' graph (revision notes 4.3.6). The trace table is produced by running the algorithm and checked against the notes.
import assert from 'node:assert/strict';
import { C, svg, t, panel, ctext, W, state, tbl } from '../aqa-a-cs-helpers.mjs';

export const slug = 'aqa-a-level-computer-science-7517-optimisation-algorithms';
export const keys = ['A-B 4', 'A, C, B, D, E, F', '13'];

const E = [['A', 'B', 4], ['A', 'C', 2], ['B', 'C', 1], ['B', 'D', 5], ['C', 'D', 8], ['C', 'E', 10], ['D', 'E', 2], ['D', 'F', 6], ['E', 'F', 3]];
const V = ['A', 'B', 'C', 'D', 'E', 'F'];
const dist = Object.fromEntries(V.map((v) => [v, Infinity])); dist.A = 0;
const prev = {}, seen = new Set(), rowsOut = [['Step', 'Visited', ...V]];
const show = (d) => (d === Infinity ? '∞' : String(d));
rowsOut.push(['start', 'none', ...V.map((v) => show(dist[v]))]);
let step = 0;
while (seen.size < V.length) {
  const u = V.filter((v) => !seen.has(v)).sort((a, b) => dist[a] - dist[b] || (a < b ? -1 : 1))[0];
  seen.add(u); step++;
  for (const [a, b, w] of E) {
    const [x, y] = a === u ? [a, b] : b === u ? [b, a] : [null, null];
    if (x && !seen.has(y) && dist[u] + w < dist[y]) { dist[y] = dist[u] + w; prev[y] = u; }
  }
  rowsOut.push([String(step), u, ...V.map((v) => show(dist[v]))]);
}
const expect = [['1', 'A', '0', '4', '2', '∞', '∞', '∞'], ['2', 'C', '0', '3', '2', '10', '12', '∞'], ['3', 'B', '0', '3', '2', '8', '12', '∞'], ['4', 'D', '0', '3', '2', '8', '10', '14'], ['5', 'E', '0', '3', '2', '8', '10', '13'], ['6', 'F', '0', '3', '2', '8', '10', '13']];
assert.deepEqual(rowsOut.slice(2), expect);
const route = ['F']; while (route[0] !== 'A') route.unshift(prev[route[0]]);
assert.equal(route.join(', '), 'A, C, B, D, E, F'); assert.equal(dist.F, 13);

const pos = { A: [120, 235], B: [280, 155], C: [280, 315], D: [480, 155], E: [480, 315], F: [640, 235] };
const onRoute = (a, b) => { const i = route.indexOf(a), j = route.indexOf(b); return i >= 0 && j >= 0 && Math.abs(i - j) === 1; };
let b = panel(30, 108, 840, 290);
b += t(56, 144, 'Weighted graph', { size: 19, weight: 700 });
E.forEach(([x, y, w]) => {
  const [x1, y1] = pos[x], [x2, y2] = pos[y], hot = onRoute(x, y);
  b += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${hot ? C.rust : C.ink}" stroke-width="${hot ? 6 : 3}"/>`;
});
E.forEach(([x, y, w]) => {
  const [x1, y1] = pos[x], [x2, y2] = pos[y], mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
  b += `<rect x="${mx - 16}" y="${my - 15}" width="32" height="28" rx="6" fill="#ffffff" stroke="${C.panelEdge}" stroke-width="1.5"/>` + t(mx, my + 6, String(w), { size: 18, weight: 700, anchor: 'middle', fill: C.olive });
});
Object.entries(pos).forEach(([k, [x, y]]) => { b += state(x, y, k, { r: 24, size: 20, fill: route.includes(k) ? C.cream : '#ffffff' }); });
b += ctext(790, 255, ['Shortest distance', 'A to F: 13'], { size: 18, weight: 700, fill: C.rust });
b += ctext(790, 305, ['Route:', 'A, C, B, D, E, F'], { size: 17 });
b += tbl(90, 420, [90, 120, 80, 80, 80, 80, 80, 80], rowsOut, { size: 19, bold: (r, c) => r > 0 && c === 7 && r === rowsOut.length - 1 }).svg;
b += ctext(W / 2, 764, ['Each row: the vertex visited, then every distance after updating.', 'Previous vertices: F from E, E from D, D from B, B from C, C from A.'], { size: 16, fill: C.muted });
export const figures = [{
  name: '01-dijkstra-trace',
  after: '## Worked example 1',
  svg: svg(W, 810, "Dijkstra's algorithm: a worked trace", b),
  alt: 'A weighted graph with edges A-B 4, A-C 2, B-C 1, B-D 5, C-D 8, C-E 10, D-E 2, D-F 6, E-F 3, and a trace table of tentative distances to A, B, C, D, E, F. Start: 0 and infinity for the rest. Visit A: B 4, C 2. Visit C: B 3, D 10, E 12. Visit B: D 8. Visit D: E 10, F 14. Visit E: F 13. Visit F. The shortest distance from A to F is 13 along A, C, B, D, E, F.',
  caption: "Dijkstra from A: the shortest distance to F is 13, by the route A, C, B, D, E, F.",
}];
