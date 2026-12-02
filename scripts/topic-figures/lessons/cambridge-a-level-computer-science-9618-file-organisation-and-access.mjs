// Linear probing in a file of 10 addresses with hash = key MOD 10; keys written 47, 87, 59, 69 (revision notes).
import assert from 'node:assert/strict';
import { C, svg, t, panel, path } from '../style.mjs';
import { W, cell, arr, ctext } from '../_cambridge-a-cs-helpers.mjs';

export const slug = 'cambridge-a-level-computer-science-9618-file-organisation-and-access';

const size = 10;
const slots = Array(size).fill(null);
const log = [];
const probed = new Set();
for (const key of [47, 87, 59, 69]) {
  let a = key % size, hops = 0;
  while (slots[a] !== null) { a = (a + 1) % size; hops++; }
  slots[a] = key;
  if (hops) probed.add(key);
  log.push([key, key % size, a, hops]);
}
assert.deepEqual(log, [[47, 7, 7, 0], [87, 7, 8, 1], [59, 9, 9, 0], [69, 9, 0, 1]]);
assert.equal(slots[0], 69); assert.equal(slots[7], 47); assert.equal(slots[8], 87); assert.equal(slots[9], 59);

const cw = 76, x0 = (W - size * cw) / 2, cy = 190;
let body = '';
for (let i = 0; i < size; i++) {
  body += t(x0 + i * cw + cw / 2, cy - 10, String(i), { size: 18, weight: 700, fill: C.muted, anchor: 'middle' });
  const k = slots[i];
  body += cell(x0 + i * cw, cy, cw, 64, k === null ? '' : String(k), { size: 24, weight: 700, rx: 0, fill: k === null ? '#ffffff' : (probed.has(k) ? '#f6d9cc' : C.cream), edge: k !== null && probed.has(k) ? C.rust : C.ink });
}
body += t(x0 - 8, cy - 10, 'address', { size: 16, fill: C.muted, anchor: 'end' });
// wrap-round route from address 9 back to address 0
const xr = x0 + 9 * cw + cw / 2, xl = x0 + cw / 2, yb = cy + 64;
body += `<path d="M${xr} ${yb + 2} V${yb + 46} H${xl} V${yb + 8}" fill="none" stroke="${C.rust}" stroke-width="3.5" stroke-linejoin="round" marker-end="url(#ahR)"/>`;
body += t(W / 2, yb + 38, '9 is full, so 69 wraps round to address 0', { size: 17, weight: 700, fill: C.rust, anchor: 'middle' });
// walk-through
body += panel(60, 350, 780, 200);
[
  '47 → 7: stored at 7.',
  '87 → 7: full; 8 is empty, so stored at 8.',
  '59 → 9: stored at 9.',
  '69 → 9: full; wrap to 0, so stored at 0.',
].forEach((l, i) => { body += t(90, 392 + i * 34, l, { size: 20, weight: 700 }); });
body += t(90, 534, 'Pink cells: keys placed by probing after a collision.', { size: 16, fill: C.muted });
body += ctext(W / 2, 596, 'hash = key MOD 10; keys written in the order 47, 87, 59, 69', { size: 17, fill: C.muted });

export const figures = [{
  name: '01-linear-probing',
  after: '## Worked example 1: writing records with linear probing',
  svg: svg(W, 630, 'Linear probing with key MOD 10', body),
  alt: 'A file of 10 addresses, 0 to 9, using hash = key MOD 10, with keys written in the order 47, 87, 59, 69. 47 hashes to 7 and is stored at 7. 87 hashes to 7, which is full, so it is stored at 8. 59 hashes to 9 and is stored at 9. 69 hashes to 9, which is full, so it wraps round to address 0. The final file holds 69 at 0, 47 at 7, 87 at 8 and 59 at 9.',
  caption: 'Linear probing: 47, 87, 59 and 69 end up at addresses 7, 8, 9 and 0 (wrapping round from 9 to 0).',
}];
