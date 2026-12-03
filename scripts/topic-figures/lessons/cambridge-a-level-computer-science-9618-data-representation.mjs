// 214 = 11010110 = &D6 (revision notes, "Quick example"). Everything is recomputed.
import assert from 'node:assert/strict';
import { C, svg, t, panel } from '../style.mjs';
import { W, cell, arr, ctext, bitRow } from '../_cambridge-a-cs-helpers.mjs';

export const slug = 'cambridge-a-level-computer-science-9618-data-representation';

const n = 214;
const bin = n.toString(2).padStart(8, '0');
const hex = n.toString(16).toUpperCase();
assert.equal(bin, '11010110');
assert.equal(hex, 'D6');
const places = [128, 64, 32, 16, 8, 4, 2, 1];
const on = places.filter((_, i) => bin[i] === '1');
assert.equal(on.reduce((a, b) => a + b, 0), 214);
assert.equal(13 * 16 + 6, 214);

const cw = 66, x0 = (W - 8 * cw) / 2;
let body = '';
body += ctext(W / 2, 150, 'Binary place values', { size: 18, weight: 700, fill: C.muted });
places.forEach((p, i) => { body += t(x0 + i * cw + cw / 2, 190, String(p), { size: 20, weight: 700, fill: C.tealDark, anchor: 'middle' }); });
body += bitRow(x0, 204, bin, { cw, h: 56, size: 28, fills: (i, ch) => (ch === '1' ? C.cream : '#ffffff') });
// nibble brackets
[[0, 'D'], [4, '6']].forEach(([s, h]) => {
  const xa = x0 + s * cw + 4, xb = x0 + (s + 4) * cw - 4;
  body += `<path d="M${xa} 274 V288 H${xb} V274" fill="none" stroke="${C.ink}" stroke-width="3"/>`;
  body += t((xa + xb) / 2, 326, `${bin.slice(s, s + 4)} = ${h}`, { size: 22, weight: 700, anchor: 'middle' });
});
body += panel(60, 360, 780, 70, C.tealLight, C.tealDark);
body += ctext(W / 2, 392, `${on.join(' + ')} = ${n}`, { size: 24, weight: 700, fill: C.tealDark });
body += ctext(W / 2, 420, 'denary: add the place values that have a 1', { size: 16, fill: C.muted });
body += panel(60, 448, 780, 70, C.tealLight, C.tealDark);
body += ctext(W / 2, 480, 'hexadecimal: D = 13, so 13 × 16 + 6 = 214', { size: 24, weight: 700, fill: C.tealDark });
body += ctext(W / 2, 508, 'each group of four bits is one hex digit', { size: 16, fill: C.muted });
body += ctext(W / 2, 566, '214 = 11010110 = &D6', { size: 30, weight: 700 });

export const figures = [{
  name: '01-conversion-214',
  after: '## Number systems and conversion',
  svg: svg(W, 600, 'One value in three bases', body),
  alt: 'The denary value 214 written in binary as 11010110 with place values 128, 64, 32, 16, 8, 4, 2 and 1. The place values with a 1 add up as 128 + 64 + 16 + 4 + 2 = 214. Grouping the bits in fours gives 1101, which is hexadecimal D, and 0110, which is 6, so 214 is &D6. Check: 13 times 16 plus 6 is 214.',
  caption: '214 in binary and hexadecimal: 11010110 = &D6, and 13 × 16 + 6 = 214.',
}];
