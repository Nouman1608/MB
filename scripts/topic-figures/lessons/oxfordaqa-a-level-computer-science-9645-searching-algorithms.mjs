// Binary search trace for 46 (revision notes, "Trace reminder").
import assert from 'node:assert/strict';
import { C, svg, t } from '../style.mjs';
import { W, cell, ctext } from '../_oxa-cs-helpers.mjs';

export const slug = 'oxfordaqa-a-level-computer-science-9645-searching-algorithms';
const items = [5, 12, 18, 23, 31, 39, 46, 52, 58, 67, 73, 88];
const target = 46;
// recompute the trace
const passes = [];
let low = 0, high = items.length - 1;
while (low <= high) {
  const mid = Math.floor((low + high) / 2);
  passes.push({ low, high, mid, v: items[mid] });
  if (items[mid] === target) break;
  if (items[mid] < target) low = mid + 1; else high = mid - 1;
}
assert.deepEqual(passes.map((p) => [p.low, p.high, p.mid, p.v]), [[0, 11, 5, 39], [6, 11, 8, 58], [6, 7, 6, 46]]);
const act = ['39 < 46: low = 6', '58 > 46: high = 7', 'found, return 6'];
const cw = 56, x0 = 150, rowH = 112;
let body = t(450, 118, 'Search for 46 in a list of 12 items (indexes 0 to 11)', { size: 19, fill: C.muted, anchor: 'middle' });
// index header
items.forEach((_, i) => { body += t(x0 + i * cw + cw / 2, 158, String(i), { size: 15, fill: C.muted, anchor: 'middle' }); });
body += t(x0 - 14, 158, 'index', { size: 15, fill: C.muted, anchor: 'end' });
passes.forEach((p, k) => {
  const y = 175 + k * rowH;
  body += t(x0 - 14, y + 36, `Pass ${k + 1}`, { size: 18, weight: 700, anchor: 'end' });
  items.forEach((v, i) => {
    const inR = i >= p.low && i <= p.high, isMid = i === p.mid;
    body += cell(x0 + i * cw, y, cw, 52, String(v), { size: 19, weight: isMid ? 700 : 400, rx: 0, sw: isMid ? 3.5 : 2, fill: isMid ? C.cream : inR ? '#ffffff' : '#dfe3e3', color: inR ? C.ink : '#8a9494', edge: isMid ? C.olive : C.ink });
  });
  body += ctext(x0 + 6 * cw, y + 80, `low = ${p.low}, high = ${p.high}, mid = ${p.mid}, items[${p.mid}] = ${p.v}: ${act[k]}`, { size: 17, weight: 700, fill: C.tealDark });
});
const ky = 175 + 3 * rowH + 4;
body += cell(150, ky, 30, 24, [], { fill: C.cream, edge: C.olive, rx: 0, sw: 3 });
body += t(190, ky + 18, 'items[mid], the middle item compared', { size: 16, fill: C.muted });
body += cell(500, ky, 30, 24, [], { fill: '#ffffff', rx: 0, sw: 2 });
body += t(540, ky + 18, 'still in range (low to high)', { size: 16, fill: C.muted });
body += cell(150, ky + 36, 30, 24, [], { fill: '#dfe3e3', rx: 0, sw: 2 });
body += t(190, ky + 54, 'discarded (outside low to high)', { size: 16, fill: C.muted });
export const figures = [{
  name: '01-binary-search-trace',
  after: '## Binary search',
  svg: svg(W, ky + 90, 'Binary search trace: finding 46', body),
  alt: 'A sorted list 5, 12, 18, 23, 31, 39, 46, 52, 58, 67, 73, 88 shown three times. Pass 1: low 0, high 11, mid 5, item 39 is less than 46 so low becomes 6. Pass 2: low 6, high 11, mid 8, item 58 is greater than 46 so high becomes 7. Pass 3: low 6, high 7, mid 6, item 46 is found at index 6.',
  caption: 'Binary search for 46 takes three passes; each pass compares the middle item and discards half of the remaining range, and 46 is found at index 6.',
}];
