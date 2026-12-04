// Binary search tree built from 45, 20, 60, 10, 30, 55, 70, 25, 65 with the search for 65 (revision notes, "Worked reminder").
import assert from 'node:assert/strict';
import { C, svg, t } from '../style.mjs';
import { W, ctext, ln } from '../_oxa-cs-helpers.mjs';

export const slug = 'oxfordaqa-a-level-computer-science-9645-trees';
const insert = (n, v) => (!n ? { v } : (v < n.v ? { ...n, l: insert(n.l, v) } : { ...n, r: insert(n.r, v) }));
let root = null; for (const v of [45, 20, 60, 10, 30, 55, 70, 25, 65]) root = insert(root, v);
const height = (n) => (n ? 1 + Math.max(height(n.l), height(n.r)) : 0);
const leaves = (n) => (!n ? [] : (!n.l && !n.r ? [n.v] : [...leaves(n.l), ...leaves(n.r)]));
assert.equal(height(root), 4); assert.deepEqual(leaves(root).sort((a, b) => a - b), [10, 25, 55, 65]);
const path = []; let n = root; while (n) { path.push(n.v); if (n.v === 65) break; n = 65 < n.v ? n.l : n.r; }
assert.deepEqual(path, [45, 60, 70, 65]);
const pos = { 45: [450, 150], 20: [270, 245], 60: [630, 245], 10: [180, 340], 30: [360, 340], 55: [540, 340], 70: [720, 340], 25: [300, 435], 65: [680, 435] };
const kids = { 45: [20, 60], 20: [10, 30], 60: [55, 70], 30: [25], 70: [65] };
let body = '';
const onPath = (v) => path.includes(v);
for (const [p, cs] of Object.entries(kids)) for (const c of cs) body += ln(pos[p][0], pos[p][1], pos[c][0], pos[c][1], onPath(+p) && onPath(c) ? C.rust : C.ink, onPath(+p) && onPath(c) ? 5 : 3);
for (const [v, [x, y]] of Object.entries(pos)) {
  const hi = onPath(+v);
  body += `<circle cx="${x}" cy="${y}" r="27" fill="${hi ? C.cream : '#ffffff'}" stroke="${hi ? C.rust : C.ink}" stroke-width="${hi ? 4 : 3}"/>` + t(x, y + 7, v, { size: 20, weight: 700, anchor: 'middle' });
}
body += `<circle cx="70" cy="528" r="14" fill="${C.cream}" stroke="${C.rust}" stroke-width="4"/>`;
body += t(96, 534, 'the search path for 65', { size: 17, fill: C.muted });
body += ctext(450, 590, 'Search for 65: 45 (right), 60 (right), 70 (left), 65 found: 4 comparisons', { size: 19, weight: 700, fill: C.tealDark });
body += ctext(450, 625, 'Leaves: 10, 25, 55, 65. Root: 45. Height: 4 levels.', { size: 17, fill: C.muted });
export const figures = [{
  name: '01-bst-search-65',
  after: '## Binary search trees',
  svg: svg(W, 660, 'Binary search tree: inserting and searching', body),
  alt: 'Binary search tree built by inserting 45, 20, 60, 10, 30, 55, 70, 25, 65. Root 45 with children 20 and 60. 20 has children 10 and 30; 30 has left child 25. 60 has children 55 and 70; 70 has left child 65. The path 45, 60, 70, 65 is highlighted for the search for 65, which takes 4 comparisons.',
  caption: 'Searching for 65 follows 45 (right), 60 (right), 70 (left) to find 65 in 4 comparisons; the tree has height 4 levels.',
}];
