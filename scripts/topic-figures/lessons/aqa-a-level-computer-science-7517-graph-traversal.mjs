// BFS and DFS orders on the notes' graph (revision notes 4.3.1). Orders are produced by running the algorithms and checked against the notes.
import assert from 'node:assert/strict';
import { C, svg, t, panel, ctext, W, state } from '../aqa-a-cs-helpers.mjs';

export const slug = 'aqa-a-level-computer-science-7517-graph-traversal';
export const keys = ['A, B, C, D, E, F, G, H', 'A, B, E, C, F, D, G, H', 'A, B, E, G, H'];

const adj = { A: 'BCD', B: 'AE', C: 'AEF', D: 'AF', E: 'BCG', F: 'CDG', G: 'EFH', H: 'G' };
function bfs(s) {
  const seen = new Set([s]), q = [s], out = [], parent = {};
  while (q.length) { const v = q.shift(); out.push(v); for (const n of adj[v]) if (!seen.has(n)) { seen.add(n); parent[n] = v; q.push(n); } }
  return { out, parent };
}
function dfs(s) {
  const seen = new Set(), st = [s], out = [];
  while (st.length) { const v = st.pop(); if (seen.has(v)) continue; seen.add(v); out.push(v); for (const n of [...adj[v]].reverse()) if (!seen.has(n)) st.push(n); }
  return out;
}
const b1 = bfs('A'), d1 = dfs('A');
assert.equal(b1.out.join(', '), 'A, B, C, D, E, F, G, H');
assert.equal(d1.join(', '), 'A, B, E, C, F, D, G, H');
const path = ['H']; while (path[0] !== 'A') path.unshift(b1.parent[path[0]]);
assert.equal(path.join(', '), 'A, B, E, G, H');

const pos = { A: [90, 300], B: [260, 190], C: [260, 300], D: [260, 410], E: [440, 245], F: [440, 355], G: [620, 300], H: [790, 300] };
const edges = [['A', 'B'], ['A', 'C'], ['A', 'D'], ['B', 'E'], ['C', 'E'], ['C', 'F'], ['D', 'F'], ['E', 'G'], ['F', 'G'], ['G', 'H']];
const onPath = (a, c) => { const i = path.indexOf(a), j = path.indexOf(c); return i >= 0 && j >= 0 && Math.abs(i - j) === 1; };
let b = '';
edges.forEach(([a, c]) => {
  const hot = onPath(a, c);
  b += `<line x1="${pos[a][0]}" y1="${pos[a][1]}" x2="${pos[c][0]}" y2="${pos[c][1]}" stroke="${hot ? C.rust : C.ink}" stroke-width="${hot ? 6 : 3}"/>`;
});
Object.entries(pos).forEach(([k, [x, y]]) => { b += state(x, y, k, { r: 28, fill: path.includes(k) ? C.cream : '#ffffff' }); });
b += panel(30, 460, 840, 150);
b += t(56, 498, 'BFS from A:', { size: 20, weight: 700 }); b += t(230, 498, b1.out.join(', '), { size: 21 });
b += t(56, 538, 'DFS from A:', { size: 20, weight: 700 }); b += t(230, 538, d1.join(', '), { size: 21 });
b += t(56, 578, 'Shortest path A to H:', { size: 20, weight: 700, fill: C.rust }); b += t(300, 578, path.join(', ') + ' (four edges)', { size: 21, fill: C.rust, weight: 700 });
b += ctext(W / 2, 140, 'Neighbours taken in alphabetical order. Highlighted: the shortest path found by BFS.', { size: 17, fill: C.muted });
export const figures = [{
  name: '01-bfs-dfs-orders',
  after: '## The graph used in the worked examples',
  svg: svg(W, 640, 'BFS and DFS on an undirected graph', b),
  alt: 'An undirected graph with edges A-B, A-C, A-D, B-E, C-E, C-F, D-F, E-G, F-G and G-H. Taking neighbours in alphabetical order, breadth-first search from A visits A, B, C, D, E, F, G, H and depth-first search from A visits A, B, E, C, F, D, G, H. The shortest path from A to H is A, B, E, G, H, four edges, highlighted.',
  caption: 'Traversal orders from A: BFS gives A, B, C, D, E, F, G, H; DFS gives A, B, E, C, F, D, G, H.',
}];
