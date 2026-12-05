// Binary search trace on 3, 8, 12, 17, 21, 26, 34, 41, 55, 62, 78 for 41 (revision notes 4.3.4). Steps are produced by running the search.
import assert from 'node:assert/strict';
import { C, svg, t, panel, ctext, W, cell, X } from '../aqa-a-cs-helpers.mjs';

export const slug = 'aqa-a-level-computer-science-7517-searching-algorithms';
export const keys = ['3, 8, 12, 17, 21, 26, 34, 41, 55, 62, 78', '41'];

const list = [3, 8, 12, 17, 21, 26, 34, 41, 55, 62, 78], target = 41;
const steps = []; let low = 0, high = list.length - 1;
while (low <= high) {
  const mid = Math.floor((low + high) / 2); const v = list[mid];
  const action = v === target ? `found at index ${mid}` : v < target ? `${v} < ${target}, low ← ${mid + 1}` : `${v} > ${target}, high ← ${mid - 1}`;
  steps.push({ low, high, mid, v, action });
  if (v === target) break; if (v < target) low = mid + 1; else high = mid - 1;
}
assert.deepEqual(steps.map((s) => [s.low, s.high, s.mid, s.v]), [[0, 10, 5, 26], [6, 10, 8, 55], [6, 7, 6, 34], [7, 7, 7, 41]]);

const cw = 52, x0 = 40, rh = 100, y0 = 150;
let b = '';
list.forEach((_, i) => { b += ctext(x0 + i * cw + cw / 2, 134, String(i), { size: 14, fill: C.muted }); });
b += t(x0 + 11 * cw + 14, 134, 'index', { size: 14, fill: C.muted });
steps.forEach((s, k) => {
  const y = y0 + k * rh;
  list.forEach((v, i) => {
    const inR = i >= s.low && i <= s.high, isMid = i === s.mid;
    const fill = isMid ? (s.v === target ? '#cfe3b8' : C.cream) : inR ? '#ffffff' : '#e3e8e8';
    b += cell(x0 + i * cw, y, cw, 44, String(v), { size: 18, weight: isMid ? 700 : 400, rx: 0, sw: isMid ? 3.5 : 2, fill, edge: isMid ? C.olive : C.ink, color: inR ? C.ink : '#9aa5a5' });
  });
  b += ctext(x0 + s.low * cw + cw / 2, y + 66, s.low === s.high ? `low = high = ${s.low}` : `low ${s.low}`, { size: 14, fill: C.muted });
  if (s.high !== s.low) b += ctext(x0 + s.high * cw + cw / 2, y + 66, `high ${s.high}`, { size: 14, fill: C.muted });
  b += ctext(x0 + s.mid * cw + cw / 2, y + 84, `mid ${s.mid}`, { size: 14, weight: 700, fill: C.olive });
  b += t(x0 + 11 * cw + 14, y + 20, `Step ${k + 1}`, { size: 15, weight: 700 });
  b += t(x0 + 11 * cw + 14, y + 40, X(s.action), { size: 14 });
});
b += ctext(W / 2, y0 + 4 * rh + 20, 'Four comparisons to find 41. Linear search needs eight. Greyed cells are discarded.', { size: 18, weight: 700, fill: C.tealDark });
export const figures = [{
  name: '01-binary-search-trace',
  after: '## Binary search',
  svg: svg(W, y0 + 4 * rh + 50, 'Binary search for 41', b),
  alt: 'Binary search for 41 in the sorted list 3, 8, 12, 17, 21, 26, 34, 41, 55, 62, 78. Step 1: low 0, high 10, mid 5 holds 26; 26 is less than 41 so low becomes 6. Step 2: low 6, high 10, mid 8 holds 55; 55 is greater than 41 so high becomes 7. Step 3: low 6, high 7, mid 6 holds 34; 34 is less than 41 so low becomes 7. Step 4: low 7, high 7, mid 7 holds 41, found at index 7. Four comparisons; linear search needs eight.',
  caption: 'Binary search for 41 finds it at index 7 in four comparisons; linear search needs eight.',
}];
