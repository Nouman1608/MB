// Binary search tree of 8 nodes and its three traversals (revision notes, "Worked reminder").
import assert from 'node:assert/strict';
import { C, svg, t } from '../style.mjs';
import { W, ctext, ln } from '../_oxa-cs-helpers.mjs';

export const slug = 'oxfordaqa-a-level-computer-science-9645-tree-algorithms';
// recompute: insert into an empty binary search tree
const insert = (n, v) => (!n ? { v } : (v < n.v ? { ...n, l: insert(n.l, v) } : { ...n, r: insert(n.r, v) }));
let root = null; for (const v of [55, 30, 80, 20, 45, 70, 95, 40]) root = insert(root, v);
const pre = (n) => (n ? [n.v, ...pre(n.l), ...pre(n.r)] : []);
const ino = (n) => (n ? [...ino(n.l), n.v, ...ino(n.r)] : []);
const post = (n) => (n ? [...post(n.l), ...post(n.r), n.v] : []);
assert.equal(pre(root).join(', '), '55, 30, 20, 45, 40, 80, 70, 95');
assert.equal(ino(root).join(', '), '20, 30, 40, 45, 55, 70, 80, 95');
assert.equal(post(root).join(', '), '20, 40, 45, 30, 70, 95, 80, 55');
const pos = { 55: [450, 140], 30: [270, 235], 80: [630, 235], 20: [180, 330], 45: [360, 330], 70: [540, 330], 95: [720, 330], 40: [300, 425] };
const kids = { 55: [30, 80], 30: [20, 45], 80: [70, 95], 45: [40] };
let body = '';
for (const [p, cs] of Object.entries(kids)) for (const c of cs) body += ln(pos[p][0], pos[p][1], pos[c][0], pos[c][1], C.ink, 3);
for (const [v, [x, y]] of Object.entries(pos)) {
  body += `<circle cx="${x}" cy="${y}" r="27" fill="${C.cream}" stroke="${C.olive}" stroke-width="3"/>` + t(x, y + 7, v, { size: 20, weight: 700, anchor: 'middle' });
}
const out = [['Pre-order', pre(root)], ['In-order', ino(root)], ['Post-order', post(root)]];
out.forEach(([n, l], i) => {
  const y = 520 + i * 40;
  body += t(190, y, n, { size: 19, weight: 700, anchor: 'end' }) + t(210, y, l.join(', '), { size: 19 });
});
body += ctext(450, 665, 'The tree has 8 nodes and each output has 8 items. In-order is ascending because this is a binary search tree.', { size: 16, fill: C.muted });
export const figures = [{
  name: '01-bst-three-traversals',
  after: '## The three traversals',
  svg: svg(W, 700, 'One binary search tree, three outputs', body),
  alt: 'Binary search tree with root 55; 30 and 80 below it; 20 and 45 under 30; 70 and 95 under 80; 40 under 45. Pre-order output: 55, 30, 20, 45, 40, 80, 70, 95. In-order: 20, 30, 40, 45, 55, 70, 80, 95. Post-order: 20, 40, 45, 30, 70, 95, 80, 55.',
  caption: 'The binary search tree built by inserting 55, 30, 80, 20, 45, 70, 95 and 40, with its pre-order, in-order and post-order outputs.',
}];
