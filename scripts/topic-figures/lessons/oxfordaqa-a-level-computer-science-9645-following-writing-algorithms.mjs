// GCD(84, 36) trace table (notes: "Greatest common divisor (84, 36)").
import assert from 'node:assert/strict';
import { C, svg, t } from '../style.mjs';
import { W, table, ctext } from '../_oxa-cs-helpers.mjs';
import { code } from '../_oxa-cs-b01.mjs';

export const slug = 'oxfordaqa-a-level-computer-science-9645-following-writing-algorithms';
let a = 84, bb = 36, tt = '';
const rows = [['Step', 'a', 'b', 't'], ['Start', 84, 36, '']];
let pass = 0;
while (bb !== 0) { tt = bb; bb = a % bb; a = tt; pass++; rows.push([`Pass ${pass}`, a, bb, tt]); }
assert.equal(a, 12); assert.deepEqual(rows[2].slice(1), [36, 12, 36]); assert.deepEqual(rows[3].slice(1), [12, 0, 12]);
const lines = ['WHILE b <> 0', '    t ← b', '    b ← a MOD b', '    a ← t', 'ENDWHILE', 'RETURN a'];
let b = '';
b += `<rect x="50" y="130" width="330" height="${lines.length * 36 + 24}" rx="10" fill="#ffffff" stroke="${C.panelEdge}" stroke-width="2.5"/>`;
lines.forEach((l, i) => { b += code(70, 168 + i * 36, l, { size: 20 }); });
b += table(430, 130, [110, 90, 90, 90], rows.map((r) => r.map(String)), { rh: 54, size: 22, bold: (r, c) => c === 0 });
b += ctext(450, 130 + 4 * 54 + 90, 'Gcd(84, 36) returns 12.', { size: 22, weight: 700 });
b += ctext(450, 130 + 4 * 54 + 124, 'b shrinks each pass (36, 12, 0), so the loop terminates.', { size: 18, fill: C.muted });
export const figures = [{
  name: '01-gcd-trace',
  after: '### Worked example 1: greatest common divisor',
  svg: svg(W, 130 + 4 * 54 + 156, 'Hand-tracing the greatest common divisor', b),
  alt: 'Pseudocode loop WHILE b <> 0: t becomes b, b becomes a MOD b, a becomes t; then RETURN a. Trace table: start a 84, b 36. Pass 1: a 36, b 12, t 36. Pass 2: a 12, b 0, t 12. Returns 12.',
  caption: 'Tracing Gcd(84, 36): after two passes b is 0 and a is 12, which is returned.',
}];
