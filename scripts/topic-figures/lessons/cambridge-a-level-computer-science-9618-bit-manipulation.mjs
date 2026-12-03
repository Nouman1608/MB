// The five 8-bit shift examples from the revision notes. Results are computed and checked.
import assert from 'node:assert/strict';
import { C, svg, t, panel } from '../style.mjs';
import { W, cell, arr, bitRow } from '../_cambridge-a-cs-helpers.mjs';

export const slug = 'cambridge-a-level-computer-science-9618-bit-manipulation';

const b8 = (n) => (n & 255).toString(2).padStart(8, '0');
const tc = (s) => parseInt(s, 2) - (s[0] === '1' ? 256 : 0);
const lsl = (s, n) => s.slice(n) + '0'.repeat(n);
const lsr = (s, n) => '0'.repeat(n) + s.slice(0, 8 - n);
const asr = (s, n) => s[0].repeat(n) + s.slice(0, 8 - n);
const rol = (s, n) => s.slice(n) + s.slice(0, n);
const ror = (s, n) => s.slice(8 - n) + s.slice(0, 8 - n);

const rows = [
  ['Logical left shift 1', '00110101', lsl('00110101', 1), 'u', [7]],
  ['Logical right shift 2', '00110101', lsr('00110101', 2), 'u', [0, 1]],
  ['Arithmetic right shift 1', '11101000', asr('11101000', 1), 's', [0]],
  ['Cyclic left shift 1', '10110001', rol('10110001', 1), '', [7]],
  ['Cyclic right shift 1', '10110001', ror('10110001', 1), '', [0]],
];
assert.deepEqual(rows.map((r) => r[2]), ['01101010', '00001101', '11110100', '01100011', '11011000']);
assert.deepEqual([parseInt(rows[0][2], 2), parseInt(rows[1][2], 2), tc(rows[2][1]), tc(rows[2][2])], [106, 13, -24, -12]);

const cw = 27, h = 38, top = 146, step = 76;
let body = panel(30, 112, 840, 5 * step + 76);
rows.forEach(([name, a, b, kind, hot], i) => {
  const y = top + i * step;
  const val = (s) => (kind === 'u' ? ` (${parseInt(s, 2)})` : kind === 's' ? ` (${tc(s) < 0 ? '−' + -tc(s) : tc(s)})` : '');
  body += t(48, y + 12, name, { size: 17, weight: 700 });
  body += bitRow(48, y + 24, a, { cw, h: 32, size: 17, fills: () => '#ffffff' });
  body += t(48 + 8 * cw + 8, y + 46, val(a), { size: 16, fill: C.muted });
  body += arr(386, y + 40, 436, y + 40);
  body += t(446, y + 12, 'result', { size: 16, fill: C.muted });
  body += bitRow(446, y + 24, b, { cw, h: 32, size: 17, fills: (k) => (hot.includes(k) ? C.mustard : '#ffffff') });
  body += t(446 + 8 * cw + 8, y + 46, val(b), { size: 16, fill: C.muted });
});
body += t(W / 2, top + 5 * step + 14, 'Yellow cells: the bit or bits that entered at the vacated end. Cyclic shifts re-use the bits shifted out, so nothing is lost.', { size: 15, fill: C.muted, anchor: 'middle' });

export const figures = [{
  name: '01-shift-examples',
  after: '## Shifts',
  svg: svg(W, 5 * step + 220, 'Shifts on 8-bit patterns', body),
  alt: 'Five 8-bit shift examples. Logical left shift 1: 00110101 (53) becomes 01101010 (106). Logical right shift 2: 00110101 (53) becomes 00001101 (13). Arithmetic right shift 1: 11101000 (minus 24) becomes 11110100 (minus 12). Cyclic left shift 1: 10110001 becomes 01100011. Cyclic right shift 1: 10110001 becomes 11011000.',
  caption: 'Logical, arithmetic and cyclic shifts of 8-bit values, with the bits that enter highlighted.',
}];
