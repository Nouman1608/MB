// Shareable work over several cores (notes: "Worked reminders", Cores).
import assert from 'node:assert/strict';
import { C, svg, t } from '../style.mjs';
import { W, ctext, ln } from '../_oxa-cs-helpers.mjs';

export const slug = 'oxfordaqa-a-level-computer-science-9645-factors-affecting-processor-performance';
const seq = 2, shared = 8;
const tm = (n) => seq + shared / n;
assert.deepEqual([2, 4, 8].map(tm), [6, 4, 3]);
const S = 60, x0 = 150;
let b = ctext(450, 120, 'A 10 s task: 2 s must run in order, 8 s can be shared between cores', { size: 19, fill: C.muted });
[2, 4, 8].forEach((n, i) => {
  const y = 170 + i * 90;
  b += t(x0 - 16, y + 36, `${n} cores`, { size: 20, weight: 700, anchor: 'end' });
  b += `<rect x="${x0}" y="${y}" width="${seq * S}" height="52" fill="${C.rust}" stroke="${C.ink}" stroke-width="2.5"/>`;
  b += `<rect x="${x0 + seq * S}" y="${y}" width="${(shared / n) * S}" height="52" fill="${C.teal}" stroke="${C.ink}" stroke-width="2.5"/>`;
  b += t(x0 + tm(n) * S + 14, y + 36, `${tm(n)} s`, { size: 22, weight: 700 });
});
b += ln(x0, 150, x0, 440, C.ink, 3);
b += `<rect x="150" y="470" width="24" height="24" fill="${C.rust}" stroke="${C.ink}" stroke-width="2"/>` + t(184, 490, 'sequential part (2 s)', { size: 17 });
b += `<rect x="400" y="470" width="24" height="24" fill="${C.teal}" stroke="${C.ink}" stroke-width="2"/>` + t(434, 490, 'shared part (8 s ÷ number of cores)', { size: 17 });
b += ctext(450, 530, 'The sequential 2 s limits the gain.', { size: 19, weight: 700 });
export const figures = [{
  name: '01-cores-time',
  after: '## Multiple cores',
  svg: svg(W, 570, 'More cores: time for a 10 s task', b),
  alt: 'Bar chart. 2 cores take 6 s: 2 s sequential plus 4 s shared. 4 cores take 4 s: 2 s plus 2 s. 8 cores take 3 s: 2 s plus 1 s.',
  caption: 'A 10 s task with 2 s sequential and 8 s shareable takes 6 s on 2 cores, 4 s on 4 cores and 3 s on 8 cores.',
}];
