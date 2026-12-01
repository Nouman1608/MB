import { C, svg, t } from '../style.mjs';
import { tm, tc, W } from './_cambridge-igcse-cs-helpers.mjs';

export const slug = 'cambridge-igcse-computer-science-0478-programming-concepts';

// Number starts at 1; each pass doubles it and adds 1 to Count; stop when Number > 50.
const rows = [];
let number = 1, count = 0;
do { number *= 2; count += 1; rows.push([number, count]); } while (!(number > 50));
const expect = '2,1|4,2|8,3|16,4|32,5|64,6';
if (rows.map((r) => r.join(',')).join('|') !== expect) throw new Error('bad trace');

let b = '';
// code panel
b += `<rect x="30" y="130" width="400" height="260" rx="14" fill="#ffffff" stroke="${C.panelEdge}" stroke-width="2.5"/>`;
const code = [
  ['Number ← 1', 0], ['Count ← 0', 0], ['REPEAT', 0],
  ['Number ← Number * 2', 1], ['Count ← Count + 1', 1], ['UNTIL Number > 50', 0],
];
code.forEach(([s, ind], i) => {
  b += tm(54 + ind * 28, 176 + i * 38, s.replace('>', '&gt;'), { size: 19, weight: s === 'REPEAT' || s.startsWith('UNTIL') ? 700 : 400 });
});
// table
const tx = 500, tw = 340, rh = 40;
b += `<rect x="${tx}" y="130" width="${tw}" height="${rh}" fill="${C.tealDark}"/>`;
b += t(tx + tw / 4, 157, 'Number', { size: 19, weight: 700, anchor: 'middle', fill: '#ffffff' });
b += t(tx + (3 * tw) / 4, 157, 'Count', { size: 19, weight: 700, anchor: 'middle', fill: '#ffffff' });
rows.forEach(([n, c], i) => {
  const y = 130 + rh * (i + 1);
  const last = i === rows.length - 1;
  b += `<rect x="${tx}" y="${y}" width="${tw}" height="${rh}" fill="${last ? '#f6d9cc' : i % 2 ? C.tealLight : '#ffffff'}" stroke="${C.panelEdge}" stroke-width="1.5"/>`;
  b += tm(tx + tw / 4, y + 27, String(n), { size: 20, anchor: 'middle', weight: last ? 700 : 400 });
  b += tm(tx + (3 * tw) / 4, y + 27, String(c), { size: 20, anchor: 'middle', weight: last ? 700 : 400 });
});
b += tc(450, 470, [['The loop stops when Number is 64, because 64 is greater than 50.', { weight: 700, size: 20 }]], {});
b += tc(450, 504, [['Count = 6. The test is at the end, so the loop runs at least once.', { size: 18, fill: C.muted }]], {});

export const figures = [{
  name: '01-repeat-trace',
  after: '## Sequence, selection and iteration',
  svg: svg(W, 540, 'Tracing a REPEAT loop', b, 'Dry-run the code and read the answer from the table'),
  alt: 'Pseudocode that sets Number to 1 and Count to 0, then repeats: Number becomes Number times 2 and Count increases by 1, until Number is greater than 50. The trace table shows Number and Count as 2 and 1, 4 and 2, 8 and 3, 16 and 4, 32 and 5, and 64 and 6. The loop stops when Number is 64, with Count equal to 6.',
  caption: 'Trace table for a REPEAT loop: it stops when Number reaches 64, with Count = 6.',
}];
