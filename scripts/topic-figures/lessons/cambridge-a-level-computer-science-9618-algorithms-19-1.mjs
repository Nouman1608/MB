// Binary search: maximum comparisons, from the revision notes (11 -> 4, 500 -> 9, 1,000 -> 10, 1,000,000 -> 20).
import assert from 'node:assert/strict';
import { C, svg, t, panel } from '../style.mjs';
import { W, cell } from '../_cambridge-a-cs-helpers.mjs';

export const slug = 'cambridge-a-level-computer-science-9618-algorithms-19-1';

const data = [[11, '11 items', 4], [500, '500 items', 9], [1000, '1,000 items', 10], [1000000, '1,000,000 items', 20]];
for (const [n, , c] of data) assert.equal(Math.floor(Math.log2(n)) + 1, c);

const x0 = 290, unit = 19, top = 150, step = 78;
let body = panel(30, 118, 840, 340);
data.forEach(([, lab, c], i) => {
  const y = top + i * step;
  body += t(262, y + 31, lab, { size: 20, weight: 700, anchor: 'end' });
  body += `<rect x="${x0}" y="${y}" width="${c * unit}" height="44" rx="6" fill="${C.teal}" stroke="${C.tealDark}" stroke-width="2.5"/>`;
  body += t(x0 + c * unit + 14, y + 31, `${c} comparisons`, { size: 19, weight: 700, fill: C.tealDark });
});
body += `<line x1="${x0}" y1="136" x2="${x0}" y2="440" stroke="${C.ink}" stroke-width="3"/>`;
body += t(W / 2, 492, 'A linear search on 1,000,000 items may need up to 1,000,000 comparisons.', { size: 18, fill: C.muted, anchor: 'middle' });

export const figures = [{
  name: '01-binary-search-comparisons',
  after: '## When a binary search can be used, and how it scales',
  svg: svg(W, 520, 'Binary search: most comparisons needed', body, 'Sorted data in an array: about log2 n + 1 comparisons'),
  alt: 'Horizontal bars showing the maximum comparisons for a binary search: 11 items need 4, 500 items need 9, 1,000 items need 10 and 1,000,000 items need 20.',
  caption: 'Maximum comparisons for a binary search: 11 items 4, 500 items 9, 1,000 items 10, 1,000,000 items 20.',
}];
