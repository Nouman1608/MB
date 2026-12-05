// filter, map, fold pipeline for the sum of squares of the even numbers 1 to 10 (revision notes 4.12.2). Lists are computed.
import assert from 'node:assert/strict';
import { C, svg, t, ctext, arr, W, box } from '../aqa-a-cs-helpers.mjs';

export const slug = 'aqa-a-level-computer-science-7517-writing-functional-programs';
export const keys = ['[2, 4, 6, 8, 10]', '[4, 16, 36, 64, 100]', '220'];

const xs = Array.from({ length: 10 }, (_, i) => i + 1);
const ev = xs.filter((x) => x % 2 === 0), sq = ev.map((x) => x * x), tot = sq.reduce((a, x) => a + x, 0);
assert.deepEqual(ev, [2, 4, 6, 8, 10]); assert.deepEqual(sq, [4, 16, 36, 64, 100]); assert.equal(tot, 220);
const fmt = (a) => '[' + a.join(', ') + ']';

let b = '';
const stages = [['Start', '[1..10]', C.cream], ['filter even', fmt(ev), '#d6dff0'], ['map (\\x -> x * x)', fmt(sq), C.tealLight], ['foldl (+) 0', String(tot), '#efdfd2']];
stages.forEach(([h, v, fill], i) => {
  const y = 130 + i * 104;
  b += box(80, y, 300, 70, h, [], { size: 19, fill });
  b += `<rect x="470" y="${y}" width="350" height="70" rx="10" fill="#ffffff" stroke="${C.ink}" stroke-width="2.5"/>`;
  b += ctext(645, y + 43, v, { size: 22, weight: 700, fill: i === 3 ? C.rust : C.ink });
  b += arr(384, y + 35, 466, y + 35, { w: 3 });
  if (i < 3) b += arr(230, y + 72, 230, y + 102, { w: 3 }) + arr(645, y + 72, 645, y + 102, { w: 3 });
});
b += t(80, 118, 'Function applied', { size: 16, fill: C.muted }) + t(470, 118, 'Result', { size: 16, fill: C.muted });
b += ctext(W / 2, 566, 'foldl (+) 0 (map (\\x -> x * x) (filter even [1..10]))', { size: 18, weight: 700, fill: C.tealDark });
export const figures = [{
  name: '01-filter-map-fold-pipeline',
  after: '## Combining the three',
  svg: svg(W, 596, 'Filter, then map, then fold', b),
  alt: 'Pipeline for the sum of squares of the even numbers 1 to 10. Filter even keeps [2, 4, 6, 8, 10]. Map squaring gives [4, 16, 36, 64, 100]. Fold with plus and a starting value 0 gives 220.',
  caption: 'Sum of squares of the even numbers 1 to 10: filter gives [2, 4, 6, 8, 10], map gives [4, 16, 36, 64, 100], fold gives 220.',
}];
