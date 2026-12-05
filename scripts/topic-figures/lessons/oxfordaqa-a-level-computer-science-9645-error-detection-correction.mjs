// Comparison table and checksum swap example (notes: "Comparison", "Checksums").
import assert from 'node:assert/strict';
import { C, svg, t } from '../style.mjs';
import { W, table, cell, ctext } from '../_oxa-cs-helpers.mjs';

export const slug = 'oxfordaqa-a-level-computer-science-9645-error-detection-correction';
const cs = (a) => a.reduce((x, y) => x + y, 0);
assert.equal(cs([34, 17, 250, 9]), 310); assert.equal(310 % 256, 54);
assert.equal(cs([17, 34, 250, 9]) % 256, 54);

const rows = [
  ['', 'Parity', 'Majority voting', 'Checksum'],
  ['Detects', 'Yes, single (odd number)', 'Yes', 'Yes'],
  ['Corrects', 'No', 'Yes (within limits)', 'No'],
  ['Overhead', 'Low per group', 'Very high (200%)', 'Very low per block'],
  ['Weakness', ['Even number of', 'errors missed'], ['Two errors in a', 'group give wrong data'], ['Some patterns', '(swaps) missed']],
  ['Best for', ['Small groups;', 'fast checks'], ['Cases where', 're-sending is hard'], ['Large blocks', 'and files']],
];
const b = table(40, 110, [130, 240, 250, 200], rows, { rh: 62, size: 19, bold: (r, c) => c === 0, fills: (r, c) => (c === 0 ? C.tealLight : '#ffffff') });
export const figures = [{
  name: '01-three-methods-compared',
  after: '## Comparing the three methods',
  svg: svg(W, 110 + 6 * 62 + 40, 'Parity, majority voting and checksums compared', b),
  alt: 'Comparison table. Detects: parity yes (single, odd number), majority voting yes, checksum yes. Corrects: parity no, majority voting yes within limits, checksum no. Overhead: low per group, very high 200 percent, very low per block. Weakness: even number of errors missed; two errors in a group give wrong data; some patterns such as swaps missed. Best for: small groups, cases where re-sending is hard, large blocks and files.',
  caption: 'Parity and checksums only detect; majority voting also corrects, at 200% overhead.',
}];

// second figure: swapped bytes keep the same checksum
const row = (y, label, bytes) => {
  let s = t(40, y + 34, label, { size: 20, weight: 700 });
  bytes.forEach((v, i) => { s += cell(250 + i * 90, y, 80, 50, String(v), { size: 22, weight: 700, fill: C.cream, edge: C.olive }); });
  s += ctext(700, y + 20, '310 mod 256', { size: 17 });
  s += ctext(700, y + 44, '= 54', { size: 20, weight: 700, fill: C.rust });
  return s;
};
let b2 = ctext(450, 130, 'Checksum = sum of the bytes, remainder after dividing by 256', { size: 20, fill: C.muted });
b2 += row(190, 'Original data', [34, 17, 250, 9]);
b2 += row(290, 'Swapped data', [17, 34, 250, 9]);
b2 += ctext(450, 420, 'Both give 54, so this checksum does not notice the swap.', { size: 20, weight: 700 });
b2 += ctext(450, 456, 'Checksums are not guaranteed to detect every error.', { size: 18, fill: C.muted });
figures.push({
  name: '02-checksum-swap',
  after: '### Worked example 4: calculating a checksum',
  svg: svg(W, 500, 'A checksum can miss swapped bytes', b2),
  alt: 'Data 34, 17, 250, 9 sums to 310; 310 mod 256 is 54. The swapped data 17, 34, 250, 9 also gives 54, so the swap is not detected.',
  caption: 'Swapping two bytes leaves the sum, and so the checksum 54, unchanged: checksums miss some errors.',
});
