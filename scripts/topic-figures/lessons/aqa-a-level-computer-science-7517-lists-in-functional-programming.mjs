// Head and tail of [4, 3, 5] and the seven list operations (revision notes 4.12.3). Results are computed with arrays.
import assert from 'node:assert/strict';
import { C, svg, t, panel, ctext, W, cell, tbl } from '../aqa-a-cs-helpers.mjs';

export const slug = 'aqa-a-level-computer-science-7517-lists-in-functional-programming';
export const keys = ['[4, 3, 5]', 'head xs', 'tail xs', '[9, 4, 3, 5]'];

const xs = [4, 3, 5];
const fmt = (a) => '[' + a.join(', ') + ']';
const res = {
  head: xs[0], tail: fmt(xs.slice(1)), empty: String(xs.length === 0), length: xs.length, nil: '[]',
  prepend: fmt([9, ...xs]), append: fmt([...xs, 9]),
};
assert.equal(res.head, 4); assert.equal(res.tail, '[3, 5]'); assert.equal(res.prepend, '[9, 4, 3, 5]'); assert.equal(res.append, '[4, 3, 5, 9]');

let b = panel(30, 108, 840, 190);
b += t(60, 146, 'xs = [4, 3, 5] = 4 : [3, 5]', { size: 20, weight: 700 });
const cw = 90, x0 = 150, y = 190;
[['4', C.cream], ['3', '#d6dff0'], ['5', '#d6dff0'], ['[ ]', '#ffffff']].forEach(([v, f], i) => { b += cell(x0 + i * cw, y, cw, 44, v, { size: 22, weight: 700, rx: 0, sw: 2, fill: f }); });
b += ctext(x0 + cw / 2, y + 68, 'head: 4 (an item)', { size: 16, fill: C.olive, weight: 700 });
b += ctext(x0 + 2 * cw, y + 68, 'tail: [3, 5] (a list)', { size: 16, fill: C.blue, weight: 700 });
b += ctext(x0 + 3.5 * cw + 120, y + 28, '[ ] = empty list', { size: 16, fill: C.muted });
const rows = [['Operation on xs', 'Haskell-style', 'Result'],
  ['Head', 'head xs', String(res.head)], ['Tail', 'tail xs', res.tail], ['Test for empty', 'null xs', 'False'],
  ['Length', 'length xs', String(res.length)], ['Construct empty list', '[]', res.nil],
  ['Prepend 9', '9 : xs', res.prepend], ['Append 9', 'xs ++ [9]', res.append]];
b += tbl(100, 330, [260, 220, 220], rows, { size: 19, aligns: ['l', 'l', 'l'], bold: (r, c) => c === 2 && r > 0 }).svg;
b += ctext(W / 2, 718, 'Every operation returns a new list; the original is unchanged.', { size: 18, fill: C.muted });
export const figures = [{
  name: '01-head-tail-operations',
  after: '## The seven operations',
  svg: svg(W, 750, 'Head, tail and the seven list operations', b),
  alt: 'The list xs = [4, 3, 5] is 4 followed by the list [3, 5]: the head is 4, an item, and the tail is [3, 5], a list; the empty list is []. Operations on xs: head xs is 4; tail xs is [3, 5]; null xs is False; length xs is 3; the empty list is []; 9 : xs prepends to give [9, 4, 3, 5]; xs ++ [9] appends to give [4, 3, 5, 9]. Every operation returns a new list.',
  caption: 'The list [4, 3, 5] as a head and a tail, and the results of the seven list operations.',
}];
