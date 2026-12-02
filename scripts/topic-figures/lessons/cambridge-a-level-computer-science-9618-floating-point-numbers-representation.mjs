// -5.25 in 8-bit mantissa / 4-bit exponent floating point (revision notes, "One conversion in full").
import assert from 'node:assert/strict';
import { C, svg, t, panel } from '../style.mjs';
import { W, cell, ctext, bitRow } from '../_cambridge-a-cs-helpers.mjs';

export const slug = 'cambridge-a-level-computer-science-9618-floating-point-numbers-representation';

const mant = '10101100', expo = '0011';
const mVals = [-1, 1 / 2, 1 / 4, 1 / 8, 1 / 16, 1 / 32, 1 / 64, 1 / 128];
const mLab = ['−1', '1/2', '1/4', '1/8', '1/16', '1/32', '1/64', '1/128'];
const eVals = [-8, 4, 2, 1];
const eLab = ['−8', '4', '2', '1'];
const m = [...mant].reduce((a, b, i) => a + (b === '1' ? mVals[i] : 0), 0);
const e = [...expo].reduce((a, b, i) => a + (b === '1' ? eVals[i] : 0), 0);
assert.equal(m, -0.65625);
assert.equal(e, 3);
assert.equal(m * 2 ** e, -5.25);

const cw = 62, mx = 58, ex = mx + 8 * cw + 44;
let body = '';
body += panel(30, 112, 840, 188, '#ffffff', C.panelEdge);
['5.25 = 101.01', '101.01 = 0.10101 × 2 to the power 3, so the exponent is +3 (0011)', 'Positive mantissa 0.1010100; two\'s complement gives 1.0101100', 'It starts 10, so it is normalised: mantissa 10101100, exponent 0011'].forEach((l, i) => {
  body += t(54, 148 + i * 36, `${i + 1}.  ${l}`, { size: 18, weight: i === 3 ? 700 : 400 });
});
body += t(mx + 4 * cw, 340, 'Mantissa (8 bits)', { size: 18, weight: 700, fill: C.tealDark, anchor: 'middle' });
body += t(ex + 2 * cw, 340, 'Exponent (4 bits)', { size: 18, weight: 700, fill: C.tealDark, anchor: 'middle' });
mLab.forEach((l, i) => { body += t(mx + i * cw + cw / 2, 380, l, { size: 16, weight: 700, fill: C.muted, anchor: 'middle' }); });
eLab.forEach((l, i) => { body += t(ex + i * cw + cw / 2, 380, l, { size: 16, weight: 700, fill: C.muted, anchor: 'middle' }); });
body += bitRow(mx, 394, mant, { cw, h: 56, size: 26, fills: (i, ch) => (ch === '1' ? C.cream : '#ffffff') });
body += bitRow(ex, 394, expo, { cw, h: 56, size: 26, fills: (i, ch) => (ch === '1' ? C.cream : '#ffffff') });
body += t(W / 2, 400 + 56 + 28, 'Place values are above each bit; the first mantissa bit counts as −1.', { size: 16, fill: C.muted, anchor: 'middle' });
body += panel(60, 500, 780, 70, C.tealLight, C.tealDark);
body += ctext(W / 2, 530, 'Mantissa: −1 + 1/4 + 1/16 + 1/32 = −0.65625', { size: 20, weight: 700, fill: C.tealDark });
body += ctext(W / 2, 558, 'Check: −0.65625 × 8 = −5.25', { size: 20, weight: 700, fill: C.tealDark });

export const figures = [{
  name: '01-floating-point-minus-5-25',
  after: '## Converting denary to normalised floating point',
  svg: svg(W, 600, 'Storing −5.25 in floating point', body),
  alt: 'Converting minus 5.25 to floating point with an 8-bit mantissa and 4-bit exponent. 5.25 is 101.01, which is 0.10101 times 2 to the power 3, so the exponent is plus 3, 0011. The positive mantissa 0.1010100 becomes 1.0101100 in two\'s complement, which starts 10 so it is normalised: mantissa 10101100. Check: minus 1 plus 1/4 plus 1/16 plus 1/32 is minus 0.65625, and minus 0.65625 times 8 is minus 5.25.',
  caption: '−5.25 is stored as mantissa 10101100 and exponent 0011.',
}];
