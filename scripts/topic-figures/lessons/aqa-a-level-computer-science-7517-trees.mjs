// BST built by inserting M, D, R, A, G and its array representation (revision notes 4.2.5). The array is produced by the insertion.
import assert from 'node:assert/strict';
import { C, svg, t, panel, ctext, W, state, tbl } from '../aqa-a-cs-helpers.mjs';

export const slug = 'aqa-a-level-computer-science-7517-trees';
export const keys = ['M, D, R, A, G'];

const data = [], left = [], right = [];
for (const v of ['M', 'D', 'R', 'A', 'G']) {
  const idx = data.length; data.push(v); left.push(-1); right.push(-1);
  if (idx === 0) continue;
  let n = 0;
  for (;;) {
    if (v < data[n]) { if (left[n] === -1) { left[n] = idx; break; } n = left[n]; }
    else { if (right[n] === -1) { right[n] = idx; break; } n = right[n]; }
  }
}
assert.deepEqual(data, ['M', 'D', 'R', 'A', 'G']); assert.deepEqual(left, [1, 3, -1, -1, -1]); assert.deepEqual(right, [2, 4, -1, -1, -1]);

const pos = { M: [230, 190], D: [140, 290], R: [320, 290], A: [90, 390], G: [190, 390] };
let b = panel(30, 108, 360, 380);
b += t(56, 144, 'The tree', { size: 19, weight: 700 });
[['M', 'D'], ['M', 'R'], ['D', 'A'], ['D', 'G']].forEach(([a, c]) => { b += `<line x1="${pos[a][0]}" y1="${pos[a][1]}" x2="${pos[c][0]}" y2="${pos[c][1]}" stroke="${C.ink}" stroke-width="3"/>`; });
Object.entries(pos).forEach(([k, [x, y]]) => { b += state(x, y, k, { r: 26 }); });
b += panel(410, 108, 460, 380);
b += t(436, 144, 'Stored in arrays (−1 means no child)', { size: 19, weight: 700 });
const rows = [['Index', 'Data', 'Left', 'Right'], ...data.map((d, i) => [String(i), d, String(left[i]).replace('-1', '−1'), String(right[i]).replace('-1', '−1')])];
b += tbl(440, 170, [90, 90, 90, 90], rows, { size: 20 }).svg;
b += ctext(640, 450, 'root pointer = 0, free pointer = 5', { size: 18, weight: 700, fill: C.tealDark });
b += ctext(W / 2, 520, 'Insert M, D, R, A, G into an empty tree: M is the root; D is left of M; R is right of M; A is left of D; G is right of D.', { size: 15, fill: C.muted });
export const figures = [{
  name: '01-bst-arrays',
  after: '### Worked example: building a BST',
  svg: svg(W, 545, 'A binary search tree and its arrays', b),
  alt: 'Inserting M, D, R, A, G into an empty binary search tree: M is the root, D is left of M, R is right of M, A is left of D and G is right of D. Stored in arrays: index 0 data M left 1 right 2; index 1 data D left 3 right 4; index 2 data R left and right minus 1; index 3 data A left and right minus 1; index 4 data G left and right minus 1. The root pointer is 0 and the free pointer is 5.',
  caption: 'The tree built from M, D, R, A, G and the array representation with root pointer 0 and free pointer 5.',
}];
