// Dijkstra worked reminder from the notes: edges S-A 3, S-B 6, A-B 2, A-C 4, B-C 1, B-D 7, C-D 3; start S.
import assert from 'node:assert/strict';
import { C, svg, t } from '../style.mjs';
import { W, ctext } from '../_oxa-cs-helpers.mjs';
import { gnode, gedge } from '../_oxa-cs-b01g.mjs';

export const slug = 'oxfordaqa-a-level-computer-science-9645-graph-algorithms';
const E = [['S', 'A', 3], ['S', 'B', 6], ['A', 'B', 2], ['A', 'C', 4], ['B', 'C', 1], ['B', 'D', 7], ['C', 'D', 3]];
const dist = { S: 0, A: Infinity, B: Infinity, C: Infinity, D: Infinity }, from = {}, done = new Set();
while (done.size < 5) {
  const u = Object.keys(dist).filter((k) => !done.has(k)).sort((a, b) => dist[a] - dist[b])[0]; done.add(u);
  E.forEach(([x, y, w]) => { for (const [p, q] of [[x, y], [y, x]]) if (p === u && !done.has(q) && dist[u] + w < dist[q]) { dist[q] = dist[u] + w; from[q] = u; } });
}
assert.deepEqual(dist, { S: 0, A: 3, B: 5, C: 6, D: 9 });
const route = ['D']; while (from[route[0]]) route.unshift(from[route[0]]);
assert.equal(route.join(''), 'SABCD');
const pos = { S: [100, 300], A: [300, 210], B: [300, 410], C: [520, 300], D: [740, 300] };
const onRoute = (x, y) => { const i = route.indexOf(x), j = route.indexOf(y); return i >= 0 && j >= 0 && Math.abs(i - j) === 1; };
let b = ctext(450, 126, 'Undirected weighted graph; start vertex S', { size: 19, fill: C.muted });
E.forEach(([x, y, w]) => { b += gedge(pos[x], pos[y], { label: String(w), color: onRoute(x, y) ? C.rust : C.ink, w: onRoute(x, y) ? 6 : 3, lab: (x === 'A' && y === 'B') ? -26 : (x === 'C' && y === 'D') ? -18 : (x === 'B' && y === 'C') ? 0 : (x === 'A' && y === 'C') ? 0 : (x === 'B' && y === 'D') ? 0 : 18 }); });
const below = { S: 66, B: 66, C: 66, D: 66, A: -48, C: -48 };
Object.entries(pos).forEach(([v, p]) => { b += gnode(...p, v, { fill: route.includes(v) ? C.cream : C.tealLight }); b += t(p[0], p[1] + below[v], `distance ${dist[v]}`, { size: 17, anchor: 'middle', fill: C.muted }); });
b += `<line x1="60" y1="520" x2="110" y2="520" stroke="${C.rust}" stroke-width="6"/>` + t(124, 527, 'route found to D', { size: 17 });
b += t(330, 527, 'Cream vertex = on the route.', { size: 17 }) + t(330, 552, 'Distance = final shortest distance from S.', { size: 17 });
b += ctext(450, 600, 'Route to D: S, A, B, C, D, with cost 3 + 2 + 1 + 3 = 9.', { size: 21, weight: 700 });
export const figures = [{
  name: '01-dijkstra-route',
  after: "## Dijkstra's shortest path algorithm",
  svg: svg(W, 640, "Dijkstra's algorithm: shortest route from S", b),
  alt: 'Weighted graph with edges S-A 3, S-B 6, A-B 2, A-C 4, B-C 1, B-D 7 and C-D 3. Final distances from S: S 0, A 3, B 5, C 6, D 9. The shortest route to D is S, A, B, C, D with cost 3 + 2 + 1 + 3 = 9.',
  caption: "Dijkstra's algorithm from S gives final distances A 3, B 5, C 6 and D 9; the route to D is S, A, B, C, D, costing 9.",
}];
