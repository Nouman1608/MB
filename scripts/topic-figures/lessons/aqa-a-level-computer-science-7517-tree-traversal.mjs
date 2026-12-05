// Pre-order, in-order and post-order of the binary search tree built from 40, 25, 60, 15, 30, 50, 70, 10, 28 (revision notes 4.3.2). Outputs are produced by running the traversals.
import assert from 'node:assert/strict';
import { C, svg, t, panel, W, state } from '../aqa-a-cs-helpers.mjs';

export const slug = 'aqa-a-level-computer-science-7517-tree-traversal';
export const keys = ['40, 25, 15, 10, 30, 28, 60, 50, 70', '10, 15, 25, 28, 30, 40, 50, 60, 70', '10, 15, 28, 30, 25, 50, 70, 60, 40'];

let root = null;
const ins = (n, v) => { if (!n) return { v, l: null, r: null }; if (v < n.v) n.l = ins(n.l, v); else n.r = ins(n.r, v); return n; };
[40, 25, 60, 15, 30, 50, 70, 10, 28].forEach((v) => { root = ins(root, v); });
const pre = (n) => (n ? [n.v, ...pre(n.l), ...pre(n.r)] : []);
const inn = (n) => (n ? [...inn(n.l), n.v, ...inn(n.r)] : []);
const post = (n) => (n ? [...post(n.l), ...post(n.r), n.v] : []);
assert.equal(pre(root).join(', '), '40, 25, 15, 10, 30, 28, 60, 50, 70');
assert.equal(inn(root).join(', '), '10, 15, 25, 28, 30, 40, 50, 60, 70');
assert.equal(post(root).join(', '), '10, 15, 28, 30, 25, 50, 70, 60, 40');

const pos = { 40: [450, 150], 25: [270, 235], 60: [630, 235], 15: [170, 320], 30: [370, 320], 50: [550, 320], 70: [710, 320], 10: [110, 405], 28: [310, 405] };
const edges = [[40, 25], [40, 60], [25, 15], [25, 30], [60, 50], [60, 70], [15, 10], [30, 28]];
let b = panel(30, 108, 840, 340);
b += t(56, 142, 'Binary search tree', { size: 19, weight: 700 });
edges.forEach(([a, c]) => { b += `<line x1="${pos[a][0]}" y1="${pos[a][1]}" x2="${pos[c][0]}" y2="${pos[c][1]}" stroke="${C.ink}" stroke-width="3"/>`; });
Object.entries(pos).forEach(([k, [x, y]]) => { b += state(x, y, k, { r: 26, size: 19 }); });
b += panel(30, 468, 840, 170);
const out = [['Pre-order (node, left, right)', pre(root)], ['In-order (left, node, right)', inn(root)], ['Post-order (left, right, node)', post(root)]];
out.forEach(([n, a], i) => { b += t(56, 508 + i * 48, n, { size: 17, weight: 700 }); b += t(56, 530 + i * 48, a.join(', '), { size: 19, fill: C.tealDark, weight: 700 }); });
export const figures = [{
  name: '01-bst-traversals',
  after: '## Worked example 1: a binary search tree',
  svg: svg(W, 665, 'Three traversals of one tree', b),
  alt: 'The binary search tree from inserting 40, 25, 60, 15, 30, 50, 70, 10, 28. 40 has children 25 and 60; 25 has children 15 and 30; 60 has children 50 and 70; 15 has left child 10; 30 has left child 28. Pre-order: 40, 25, 15, 10, 30, 28, 60, 50, 70. In-order: 10, 15, 25, 28, 30, 40, 50, 60, 70. Post-order: 10, 15, 28, 30, 25, 50, 70, 60, 40.',
  caption: 'Pre-order, in-order and post-order outputs for the same binary search tree.',
}];
