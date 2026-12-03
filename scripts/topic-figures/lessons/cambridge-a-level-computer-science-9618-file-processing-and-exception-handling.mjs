// Random file update, step by step (revision notes, "Pseudocode patterns").
import { C, svg, t, panel } from '../style.mjs';
import { W, cell, arr, ln, ctext } from '../_cambridge-a-cs-helpers.mjs';

export const slug = 'cambridge-a-level-computer-science-9618-file-processing-and-exception-handling';

const steps = [
  ['Calculate the', 'address (hash the key)'],
  ['SEEK', 'to that address'],
  ['GETRECORD', 'read the record'],
  ['Check the key', 'is the right record'],
  ['Change the', 'fields'],
  ['SEEK again', 'to the same address'],
  ['PUTRECORD', 'write the record back'],
  ['CLOSEFILE', ''],
];
const bw = 184, bh = 84, gap = 14, x0 = 61;
const rowY = [170, 350];
let body = '';
body += panel(20, 112, 860, 380, '#ffffff', C.panelEdge);
steps.forEach((s, i) => {
  const r = Math.floor(i / 4), c = i % 4;
  const x = x0 + c * (bw + gap), y = rowY[r];
  const lines = s[1] ? [`${i + 1}. ${s[0]}`, s[1]] : [`${i + 1}. ${s[0]}`];
  body += cell(x, y, bw, bh, lines, { size: 15, weight: 700, fill: i === 4 ? C.cream : C.tealLight, edge: i === 4 ? C.olive : C.tealDark });
  if (c < 3) body += arr(x + bw + 2, y + bh / 2, x + bw + gap - 2, y + bh / 2);
});
// elbow from step 4 to step 5
const cx4 = x0 + 3 * (bw + gap) + bw / 2, cx5 = x0 + bw / 2;
body += ln(cx4, rowY[0] + bh + 2, cx4, 304) + ln(cx4, 304, cx5, 304) + arr(cx5, 304, cx5, rowY[1] - 2);
body += ctext(W / 2, 146, 'Updating one record in a random (direct-access) file', { size: 20, weight: 700, fill: C.tealDark });
body += ctext(W / 2, 470, 'RANDOM mode: records must be fixed length, so a record\'s position can be calculated.', { size: 17, fill: C.muted });

export const figures = [{
  name: '01-random-file-update',
  after: '## Random files: go straight to a record',
  svg: svg(W, 520, 'Random file update in eight steps', body),
  alt: 'Eight steps to update a record in a random file: calculate the address by hashing the key, SEEK to that address, GETRECORD to read the record, check the key is the right record, change the fields, SEEK again to the same address, PUTRECORD to write the record back, then CLOSEFILE. Random mode needs fixed-length records.',
  caption: 'Updating a random file: calculate address, SEEK, GETRECORD, check key, change fields, SEEK again, PUTRECORD, CLOSEFILE.',
}];
