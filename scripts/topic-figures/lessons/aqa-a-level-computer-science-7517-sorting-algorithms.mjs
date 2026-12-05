// Merge sort of 14, 6, 21, 3, 17, 9, 25, 1 (revision notes 4.3.5). Groups at each stage and the comparison count are produced by running the sort.
import assert from 'node:assert/strict';
import { C, svg, t, ctext, arr, W, cell } from '../aqa-a-cs-helpers.mjs';

export const slug = 'aqa-a-level-computer-science-7517-sorting-algorithms';
export const keys = ['14, 6, 21, 3, 17, 9, 25, 1', '17'];

let comps = 0;
const merge = (l, r) => { const o = []; let i = 0, j = 0; while (i < l.length && j < r.length) { comps++; o.push(l[i] <= r[j] ? l[i++] : r[j++]); } return o.concat(l.slice(i), r.slice(j)); };
const levels = {};
const msort = (a, depth) => {
  (levels['split' + depth] ||= []).push(a);
  if (a.length <= 1) return a;
  const m = a.length >> 1; const res = merge(msort(a.slice(0, m), depth + 1), msort(a.slice(m), depth + 1));
  (levels['merge' + depth] ||= []).push(res);
  return res;
};
const input = [14, 6, 21, 3, 17, 9, 25, 1];
const out = msort(input, 0);
assert.deepEqual(out, [1, 3, 6, 9, 14, 17, 21, 25]); assert.equal(comps, 17);
assert.deepEqual(levels.merge2, [[6, 14], [3, 21], [9, 17], [1, 25]]);
assert.deepEqual(levels.merge1, [[3, 6, 14, 21], [1, 9, 17, 25]]);

const stages = [
  ['Split', [input]], ['', levels.split1], ['', levels.split2], ['', levels.split3],
  ['Merge pairs', levels.merge2], ['Merge fours', levels.merge1], ['Final merge', levels.merge0],
];
const x0 = 340, step = 62, cw = 52, rh = 70, y0 = 130;
let b = '';
stages.forEach(([lab, groups], k) => {
  const y = y0 + k * rh; let col = 0;
  if (lab) b += t(40, y + 32, lab, { size: 20, weight: 700, fill: k < 4 ? C.rust : C.tealDark });
  groups.forEach((g) => {
    const gx = x0 + col * step - 5, gw = (g.length - 1) * step + cw + 10;
    b += `<rect x="${gx}" y="${y - 5}" width="${gw}" height="${50 + 0}" rx="6" fill="none" stroke="${C.muted}" stroke-width="2" stroke-dasharray="${k < 4 ? '' : ''}"/>`;
    g.forEach((v, i) => { b += cell(x0 + (col + i) * step, y, cw, 40, String(v), { size: 19, weight: 700, rx: 0, sw: 2, fill: k < 4 ? C.cream : C.tealLight }); });
    col += g.length;
  });
  if (k < stages.length - 1) b += arr(x0 - 60, y + 42, x0 - 60, y + rh - 4, { w: 2.5 });
});
b += ctext(W / 2, y0 + 7 * rh + 20, 'Comparisons: 4 (pairs) + 3 + 3 (fours) + 7 (final) = 17', { size: 19, weight: 700 });
export const figures = [{
  name: '01-merge-sort-trace',
  after: '### Worked example 2',
  svg: svg(W, y0 + 7 * rh + 50, 'Merge sort: split, then merge', b),
  alt: 'Merge sort of 14, 6, 21, 3, 17, 9, 25, 1. Split into 14 6 21 3 and 17 9 25 1, then into pairs 14 6, 21 3, 17 9, 25 1, then single items. Merge pairs: 6 14, 3 21, 9 17, 1 25. Merge fours: 3 6 14 21 and 1 9 17 25. Final merge: 1 3 6 9 14 17 21 25. Comparisons: 4 for the pairs, 3 and 3 for the fours and 7 for the final merge, 17 in all.',
  caption: 'Merge sort of eight numbers: split to single items, then merge back up in 17 comparisons.',
}];
