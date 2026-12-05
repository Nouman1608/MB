// Head and tail of a list (notes: "Head and tail").
import assert from 'node:assert/strict';
import { C, svg, t } from '../style.mjs';
import { W, cell, ctext, table } from '../_oxa-cs-helpers.mjs';

export const slug = 'oxfordaqa-a-level-computer-science-9645-lists-in-functional-programming';

// recompute head/tail from the lists
const rows = [[4, 3, 5], [9], [7, 2, 1]].map((l) => [l, l[0], l.slice(1)]);
const show = (l) => `[${l.join(', ')}]`;
assert.deepEqual(rows.map((r) => [r[1], show(r[2])]), [[4, '[3, 5]'], [9, '[]'], [7, '[2, 1]']]);

let b = '';
b += t(60, 128, 'List', { size: 19, weight: 700, fill: C.muted });
b += t(330, 128, 'Head (one element)', { size: 19, weight: 700, fill: C.olive });
b += t(560, 128, 'Tail (always a list)', { size: 19, weight: 700, fill: C.tealDark });
rows.forEach(([l, h, tl], i) => {
  const y = 148 + i * 84;
  b += cell(40, y, 220, 56, show(l), { size: 22, weight: 700 });
  b += ctext(520, y + 34, ':', { size: 26, weight: 700 }); // arrow-free: colon joins head and tail
  b += cell(330, y, 150, 56, String(h), { size: 22, weight: 700, fill: C.cream, edge: C.olive });
  b += cell(560, y, 280, 56, show(tl), { size: 22, weight: 700, fill: C.tealLight, edge: C.tealDark });
});
b += ctext(450, 430, 'head:tail joins them: 4:[3, 5] is the list [4,3,5], and 9:[] is [9].', { size: 18, fill: C.muted });
b += ctext(450, 458, 'The tail is always a list, even when it has one item or none.', { size: 18, fill: C.muted });

export const figures = [{
  name: '01-head-and-tail',
  after: '## Head and tail',
  svg: svg(W, 490, 'Head and tail of a list', b),
  alt: 'Three lists split into head and tail. [4, 3, 5] has head 4 and tail [3, 5]. [9] has head 9 and tail the empty list []. [7, 2, 1] has head 7 and tail [2, 1]. The head is one element and the tail is always a list.',
  caption: 'Head and tail of [4, 3, 5], [9] and [7, 2, 1]: the head is an element, the tail is always a list.',
}];
