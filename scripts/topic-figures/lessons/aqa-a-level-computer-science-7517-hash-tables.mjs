// Linear probing trace from the revision notes (4.2.6): 10 slots, key MOD 10, insert 52, 73, 12, 99, 42, 19. Computed by simulation.
import assert from 'node:assert/strict';
import { C, svg, t, panel, ctext, W, cell, tbl } from '../aqa-a-cs-helpers.mjs';

export const slug = 'aqa-a-level-computer-science-7517-hash-tables';
export const keys = ['52', '73', '12', '99', '42', '19'];

const size = 10, slots = Array(size).fill(null), log = [];
for (const k of [52, 73, 12, 99, 42, 19]) {
  let i = k % size; const h = i; const probes = [i];
  while (slots[i] !== null) { i = (i + 1) % size; probes.push(i); }
  slots[i] = k; log.push([k, h, i, probes]);
}
assert.deepEqual(slots, [19, null, 52, 73, 12, 42, null, null, null, 99]);
// search checks from the notes
function search(k) { let i = k % size, n = 1; while (slots[i] !== null && slots[i] !== k) { i = (i + 1) % size; n++; } return { found: slots[i] === k, slot: i, probes: n }; }
assert.deepEqual(search(42), { found: true, slot: 5, probes: 4 });
assert.deepEqual(search(62), { found: false, slot: 6, probes: 5 });

let b = panel(30, 108, 840, 150);
b += t(60, 146, 'Final table (10 slots)', { size: 20, weight: 700 });
const cw = 76, x0 = 70;
slots.forEach((v, i) => {
  b += cell(x0 + i * cw, 196, cw, 50, v === null ? '–' : String(v), { size: 22, weight: 700, rx: 0, sw: 2, fill: v === null ? '#ffffff' : C.cream });
  b += ctext(x0 + i * cw + cw / 2, 184, `slot ${i}`, { size: 14, fill: C.muted });
});
const rows = [['Key', 'key MOD 10', 'Slots tried', 'Stored in slot']];
log.forEach(([k, h, i, p]) => rows.push([String(k), String(h), p.join(', '), String(i)]));
b += tbl(100, 280, [140, 180, 240, 140], rows, { size: 19, bold: (r, c) => c === 3 && r > 0 }).svg;
b += ctext(W / 2, 640, 'Finding 42 takes four probes (2, 3, 4, 5). A search for 62 ends at empty slot 6 after five probes.', { size: 18, fill: C.muted });
export const figures = [{
  name: '01-linear-probing-trace',
  after: '### Worked example: building the table',
  svg: svg(W, 670, 'Linear probing in a 10-slot hash table', b),
  alt: 'A 10-slot hash table using key MOD 10 and linear probing, inserting 52, 73, 12, 99, 42 and 19 in that order. 52 goes to slot 2, 73 to slot 3, 12 tries slots 2, 3 and 4 and is stored in slot 4, 99 goes to slot 9, 42 tries 2, 3, 4 and 5 and is stored in slot 5, 19 tries 9 and then wraps to slot 0. Final slots: 0 holds 19, 2 holds 52, 3 holds 73, 4 holds 12, 5 holds 42, 9 holds 99.',
  caption: 'Inserting 52, 73, 12, 99, 42, 19 with key MOD 10 and linear probing: 12, 42 and 19 collide and move on.',
}];
