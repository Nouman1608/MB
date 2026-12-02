// One bubble sort pass by pass on Nums[1:4] = 5, 1, 4, 2 (revision notes). The states are produced by running the sort.
import assert from 'node:assert/strict';
import { C, svg, t, panel } from '../style.mjs';
import { W, cell } from '../_cambridge-a-cs-helpers.mjs';

export const slug = 'cambridge-a-level-computer-science-9618-arrays';

const a = [5, 1, 4, 2];
const steps = [];
let limit = a.length - 1;
for (let pass = 1; limit > 0; pass++, limit--) {
  let swapped = false;
  for (let i = 0; i < limit; i++) {
    const pair = [a[i], a[i + 1]];
    const sw = a[i] > a[i + 1];
    if (sw) { [a[i], a[i + 1]] = [a[i + 1], a[i]]; swapped = true; }
    steps.push({ pass, i, pair, sw, after: [...a] });
  }
  if (!swapped) break;
}
assert.equal(steps.length, 6);
assert.deepEqual(steps.map((s) => s.after.join()), ['1,5,4,2', '1,4,5,2', '1,4,2,5', '1,4,2,5', '1,2,4,5', '1,2,4,5']);
assert.deepEqual(steps.map((s) => s.sw), [true, true, true, false, true, false]);

const cw = 54, top = 150, rh = 66;
let body = panel(30, 112, 840, 6 * rh + 98);
body += t(62, 142, 'Pass and comparison', { size: 17, weight: 700, fill: C.muted });
body += t(470, 142, 'Array after', { size: 17, weight: 700, fill: C.muted, anchor: 'middle' });
body += t(700, 142, 'Swap?', { size: 17, weight: 700, fill: C.muted });
steps.forEach((s, k) => {
  const y = top + 10 + k * rh;
  body += t(62, y + 34, `Pass ${s.pass}: ${s.pair[0]} and ${s.pair[1]}`, { size: 19, weight: 700 });
  s.after.forEach((v, j) => {
    const hot = j === s.i || j === s.i + 1;
    body += cell(470 - 2 * cw + j * cw, y, cw, 48, String(v), { size: 22, weight: 700, rx: 0, fill: hot ? C.cream : '#ffffff', edge: hot ? C.olive : C.ink });
  });
  body += t(700, y + 34, s.sw ? 'Yes' : 'No', { size: 20, weight: 700, fill: s.sw ? C.rust : C.tealDark });
});
body += t(W / 2, top + 10 + 6 * rh + 24, 'Highlighted: the two values compared. Pass 3 makes no swaps, so the sort stops after 3 + 2 + 1 = 6 comparisons.', { size: 16, fill: C.muted, anchor: 'middle' });

export const figures = [{
  name: '01-bubble-sort-pass-trace',
  after: '### Worked example 2: tracing the bubble sort',
  svg: svg(W, 6 * rh + 250, 'Bubble sort on 5, 1, 4, 2', body),
  alt: 'Trace of a bubble sort on 5, 1, 4, 2, one comparison per row with the array after each. Pass 1: 5 and 1 swap giving 1, 5, 4, 2; 5 and 4 swap giving 1, 4, 5, 2; 5 and 2 swap giving 1, 4, 2, 5. Pass 2: 1 and 4 no swap; 4 and 2 swap giving 1, 2, 4, 5. Pass 3: 1 and 2 no swap, so the sort stops after 6 comparisons.',
  caption: 'Bubble sort of 5, 1, 4, 2: the array after each of the 6 comparisons.',
}];
