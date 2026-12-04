// Hash table, 8 slots, hash = key MOD 8, next available slot with wrap-around (notes: "Worked reminder: wrap-around").
import assert from 'node:assert/strict';
import { C, svg, t } from '../style.mjs';
import { W, table, cell, ctext } from '../_oxa-cs-helpers.mjs';

export const slug = 'oxfordaqa-a-level-computer-science-9645-hash-tables';
const N = 8, slots = Array(N).fill(null);
const rows = [['Key', 'Hash', 'Slots tried', 'Stored in']];
[16, 24, 7, 15, 31].forEach((k) => {
  let i = k % N; const trail = [];
  for (;;) { trail.push(i); if (slots[i] === null) { slots[i] = k; break; } i = (i + 1) % N; }
  rows.push([String(k), String(k % N), trail.join(', '), String(i)]);
});
assert.deepEqual(slots, [16, 24, 15, 31, null, null, null, 7]);
assert.equal(rows[4][2], '7, 0, 1, 2'); assert.equal(rows[5][2], '7, 0, 1, 2, 3');
let b = ctext(450, 126, 'Table of 8 slots, hash = key MOD 8; a full slot sends the key to the next slot, wrapping round after slot 7', { size: 17, fill: C.muted });
b += table(150, 160, [100, 100, 250, 150], rows, { rh: 46, size: 20, aligns: ['c', 'c', 'l', 'c'] });
b += ctext(450, 160 + 6 * 46 + 40, 'Table after all five insertions', { size: 20, weight: 700, fill: C.tealDark });
slots.forEach((k, i) => {
  const x = 50 + i * 100;
  b += ctext(x + 45, 160 + 6 * 46 + 76, `slot ${i}`, { size: 16, fill: C.muted });
  b += cell(x, 160 + 6 * 46 + 88, 90, 56, k === null ? '' : String(k), { size: 22, weight: 700, fill: k === null ? '#ffffff' : C.cream, edge: k === null ? C.panelEdge : C.olive });
});
b += ctext(450, 160 + 6 * 46 + 190, 'Key 15 hashes to 7, finds 7 full, wraps to 0 and 1 (both full) and is stored in slot 2.', { size: 18, fill: C.muted });
export const figures = [{
  name: '01-wrap-around',
  after: '## Collisions and rehashing',
  svg: svg(W, 160 + 6 * 46 + 220, 'Hashing with wrap-around', b),
  alt: 'Insert 16, 24, 7, 15, 31 into a table of 8 slots with hash key MOD 8. 16 goes to slot 0. 24 hashes to 0, tries 0 and 1, stored in 1. 7 goes to 7. 15 tries 7, 0, 1, 2, stored in 2. 31 tries 7, 0, 1, 2, 3, stored in 3. Final table: slot 0 16, slot 1 24, slot 2 15, slot 3 31, slots 4 to 6 empty, slot 7 holds 7.',
  caption: 'Collisions use the next available slot, wrapping from slot 7 round to slot 0. The final table is 16, 24, 15, 31, empty, empty, empty, 7.',
}];
