// Set operations on A = {2, 4, 6, 8} and B = {3, 6, 9} (revision notes, "Set operations (example)").
import assert from 'node:assert/strict';
import { C, svg, t, panel } from '../style.mjs';
import { W, ctext } from '../_cambridge-a-cs-helpers.mjs';

export const slug = 'cambridge-a-level-computer-science-9618-user-defined-data-types';

const A = [2, 4, 6, 8], B = [3, 6, 9];
const union = [...new Set([...A, ...B])].sort((a, b) => a - b);
const inter = A.filter((x) => B.includes(x));
const diff = A.filter((x) => !B.includes(x));
const bOnly = B.filter((x) => !A.includes(x));
assert.deepEqual(union, [2, 3, 4, 6, 8, 9]);
assert.deepEqual(inter, [6]);
assert.deepEqual(diff, [2, 4, 8]);
const fmt = (a) => `{${a.join(', ')}}`;

const cy = 290, r = 150, ax = 340, bx = 520;
let body = '';
body += `<circle cx="${ax}" cy="${cy}" r="${r}" fill="${C.teal}" fill-opacity="0.65" stroke="${C.tealDark}" stroke-width="3"/>`;
body += `<circle cx="${bx}" cy="${cy}" r="${r}" fill="${C.mustard}" fill-opacity="0.5" stroke="${C.olive}" stroke-width="3"/>`;
body += t(ax - 70, cy - r - 12, 'A', { size: 26, weight: 700, fill: C.tealDark, anchor: 'middle' });
body += t(bx + 70, cy - r - 12, 'B', { size: 26, weight: 700, fill: C.olive, anchor: 'middle' });
body += t((ax - r + bx - r) / 2 + 20, cy + 8, diff.join(', '), { size: 26, weight: 700, anchor: 'middle' });
body += t((ax + bx) / 2, cy + 8, inter.join(', '), { size: 26, weight: 700, anchor: 'middle' });
body += t((ax + r + bx + r) / 2 - 20, cy + 8, bOnly.join(', '), { size: 26, weight: 700, anchor: 'middle' });
body += panel(60, 480, 780, 140, '#ffffff', C.panelEdge);
body += t(90, 520, `Union  A ∪ B = ${fmt(union)}`, { size: 20, weight: 700 });
body += t(90, 556, `Intersection  A ∩ B = ${fmt(inter)}`, { size: 20, weight: 700 });
body += t(90, 592, `Difference  A − B = ${fmt(diff)}`, { size: 20, weight: 700 });
body += t(500, 520, '4 is a member of A;', { size: 17, fill: C.muted });
body += t(500, 546, '4 is not a member of B.', { size: 17, fill: C.muted });

export const figures = [{
  name: '01-set-operations-venn',
  after: '### Set',
  svg: svg(W, 660, 'Set operations on A and B', body),
  alt: 'A Venn diagram of A = {2, 4, 6, 8} and B = {3, 6, 9}. Only in A: 2, 4 and 8. In both: 6. Only in B: 3 and 9. Union A union B is {2, 3, 4, 6, 8, 9}; intersection A intersect B is {6}; difference A minus B is {2, 4, 8}. 4 is a member of A and not a member of B.',
  caption: 'With A = {2, 4, 6, 8} and B = {3, 6, 9}: union {2, 3, 4, 6, 8, 9}, intersection {6}, difference A − B = {2, 4, 8}.',
}];
