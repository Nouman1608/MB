// Round robin trace (revision notes, "Round robin trace (reminder)").
import assert from 'node:assert/strict';
import { C, svg, t } from '../style.mjs';
import { W, cell, ctext, ln } from '../_oxa-cs-helpers.mjs';

export const slug = 'oxfordaqa-a-level-computer-science-9645-software';
// recompute: A 4 ms, B 6 ms, C 2 ms, slice 3 ms, queue A B C
const rem = { A: 4, B: 6, C: 2 }; const queue = ['A', 'B', 'C']; const slots = []; let now = 0; const done = {};
while (queue.length) {
  const p = queue.shift(); const run = Math.min(3, rem[p]); slots.push([p, now, now + run]); now += run; rem[p] -= run;
  if (rem[p] > 0) queue.push(p); else done[p] = now;
}
assert.deepEqual(slots, [['A', 0, 3], ['B', 3, 6], ['C', 6, 8], ['A', 8, 9], ['B', 9, 12]]);
assert.deepEqual(done, { C: 8, A: 9, B: 12 });
const fills = { A: C.tealLight, B: C.cream, C: C.teal };
const x0 = 60, u = 65, y = 190;
let body = ctext(450, 125, 'Processes A (4 ms), B (6 ms) and C (2 ms); time slice 3 ms', { size: 19, fill: C.muted });
slots.forEach(([p, s, e], i) => {
  body += cell(x0 + s * u, y, (e - s) * u, 70, [p, `slot ${i + 1}`], { size: 20, weight: 700, fill: fills[p], rx: 0, sw: 3, lh: 1.3 });
});
for (let m = 0; m <= 12; m++) {
  body += ln(x0 + m * u, y + 70, x0 + m * u, y + 80, C.ink, 2);
  body += t(x0 + m * u, y + 106, String(m), { size: 17, anchor: 'middle', weight: 700 });
}
body += t(x0 + 6 * u, y + 140, 'time (ms)', { size: 17, fill: C.muted, anchor: 'middle' });
body += ctext(450, 380, 'C finishes at 8 ms, A at 9 ms and B at 12 ms.', { size: 20, weight: 700, fill: C.tealDark });
export const figures = [{
  name: '01-round-robin-trace',
  after: '## The operating system',
  svg: svg(W, 430, 'Round robin scheduling trace', body),
  alt: 'Timeline from 0 to 12 ms. Slot 1: process A from 0 to 3. Slot 2: B from 3 to 6. Slot 3: C from 6 to 8. Slot 4: A from 8 to 9. Slot 5: B from 9 to 12. C finishes at 8 ms, A at 9 ms and B at 12 ms.',
  caption: 'Round robin with a 3 ms time slice: C finishes at 8 ms, A at 9 ms and B at 12 ms.',
}];
