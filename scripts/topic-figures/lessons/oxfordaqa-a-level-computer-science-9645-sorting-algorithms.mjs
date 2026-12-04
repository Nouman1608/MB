// Improved bubble sort trace of [6, 3, 9, 2, 7] (revision notes, "Trace reminder").
import assert from 'node:assert/strict';
import { C, svg, t } from '../style.mjs';
import { W, cell, ctext } from '../_oxa-cs-helpers.mjs';

export const slug = 'oxfordaqa-a-level-computer-science-9645-sorting-algorithms';
const items = [6, 3, 9, 2, 7];
const a = [...items]; let end = a.length - 1; let swapped = true; const passes = [];
while (swapped) {
  swapped = false; const sw = [];
  for (let i = 0; i < end; i++) if (a[i] > a[i + 1]) { sw.push(`${a[i]}/${a[i + 1]}`); [a[i], a[i + 1]] = [a[i + 1], a[i]]; swapped = true; }
  passes.push({ cmp: end, sw, list: [...a] }); end--;
}
assert.deepEqual(passes.map((p) => [p.cmp, p.sw.join(', '), p.list.join(',')]), [[4, '6/3, 9/2, 9/7', '3,6,2,7,9'], [3, '6/2', '3,2,6,7,9'], [2, '3/2', '2,3,6,7,9'], [1, '', '2,3,6,7,9']]);
assert.equal(passes.reduce((s, p) => s + p.cmp, 0), 10); assert.equal(passes.reduce((s, p) => s + p.sw.length, 0), 5);
const cw = 56, x0 = 170;
const row = (y, label, list, settledFrom, extra) => {
  let s = t(x0 - 16, y + 34, label, { size: 18, weight: 700, anchor: 'end' });
  list.forEach((v, i) => { s += cell(x0 + i * cw, y, cw, 50, String(v), { size: 21, weight: 700, rx: 0, sw: 2.5, fill: i >= settledFrom ? C.teal : '#ffffff' }); });
  return s + extra;
};
let body = row(130, 'Start', items, 99, '');
passes.forEach((p, k) => {
  const settled = k < 3 ? 5 - (k + 1) : 0;
  body += row(205 + k * 80, `Pass ${k + 1}`, p.list, settled, t(x0 + 5 * cw + 24, 205 + k * 80 + 22, `${p.cmp} comparison${p.cmp > 1 ? 's' : ''}`, { size: 17, weight: 700, fill: C.tealDark }) + t(x0 + 5 * cw + 24, 205 + k * 80 + 46, p.sw.length ? `swaps: ${p.sw.join(', ')}` : 'swaps: none, so the sort stops', { size: 17, fill: C.muted }));
});
body += cell(170, 545, 30, 24, [], { fill: C.teal, rx: 0 });
body += t(212, 563, 'in its final place (last pass: whole list sorted)', { size: 16, fill: C.muted });
body += ctext(450, 612, 'Total: 10 comparisons and 5 swaps. The basic version makes 4 × 4 = 16 comparisons.', { size: 18, weight: 700, fill: C.tealDark });
export const figures = [{
  name: '01-bubble-sort-trace',
  after: '## Bubble sort',
  svg: svg(W, 650, 'Improved bubble sort: sorting 6, 3, 9, 2, 7', body),
  alt: 'Start list 6, 3, 9, 2, 7. Pass 1, 4 comparisons, swaps 6/3, 9/2, 9/7, giving 3, 6, 2, 7, 9. Pass 2, 3 comparisons, swap 6/2, giving 3, 2, 6, 7, 9. Pass 3, 2 comparisons, swap 3/2, giving 2, 3, 6, 7, 9. Pass 4, 1 comparison, no swaps, so the sort stops. Total 10 comparisons and 5 swaps.',
  caption: 'Improved bubble sort on 6, 3, 9, 2, 7 takes four passes, 10 comparisons and 5 swaps; the pass with no swaps stops the sort.',
}];
