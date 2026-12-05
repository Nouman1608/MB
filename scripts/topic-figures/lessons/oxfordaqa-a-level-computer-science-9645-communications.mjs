// Asynchronous frame: start bit, 8 data bits, stop bit (notes: "Start and stop bits").
import assert from 'node:assert/strict';
import { C, svg, t } from '../style.mjs';
import { W, cell, ctext } from '../_oxa-cs-helpers.mjs';
export const slug = 'oxfordaqa-a-level-computer-science-9645-communications';
assert.equal(1 + 8 + 1, 10); assert.equal(8 / 10, 0.8);
assert.equal(1500 * 10 / 9600, 1.5625); assert.equal(1500 * 8 / 9600, 1.25);
let b = '';
const x0 = 90, cw = 72, y = 190;
const labels = ['start', 'd', 'd', 'd', 'd', 'd', 'd', 'd', 'd', 'stop'];
labels.forEach((l, i) => {
  const kind = i === 0 ? 'start' : i === 9 ? 'stop' : 'data';
  const fill = kind === 'data' ? '#ffffff' : kind === 'start' ? C.cream : '#f6e3d6';
  b += cell(x0 + i * cw, y, cw, 70, kind === 'data' ? 'data' : l, { size: kind === 'data' ? 16 : 18, weight: 700, fill, edge: kind === 'start' ? C.olive : kind === 'stop' ? C.rust : C.ink, sw: 3, rx: 0 });
});
// brace-style bars
const bar = (xa, xb, yy, text, col) => `<path d="M${xa} ${yy} v10 H${xb} v-10" fill="none" stroke="${col}" stroke-width="3"/>` + t((xa + xb) / 2, yy + 36, text, { size: 18, weight: 700, fill: col, anchor: 'middle' });
b += bar(x0, x0 + cw, 272, '1 start bit', C.olive);
b += bar(x0 + cw, x0 + 9 * cw, 272, '8 data bits', C.ink);
b += bar(x0 + 9 * cw, x0 + 10 * cw, 272, '1 stop bit', C.rust);
b += ctext(450, 130, 'One byte sent asynchronously = 10 bits on the line', { size: 20, weight: 700 });
b += ctext(450, 370, 'Efficiency: 8 data bits out of 10 = 8 / 10 = 80%', { size: 19, weight: 700 });
b += ctext(450, 420, 'Start bit: brings the receiver clock into phase with the sender clock.', { size: 17, fill: C.ink });
b += ctext(450, 450, 'Stop bit: allows the next start bit to be recognised.', { size: 17, fill: C.ink });
b += ctext(450, 500, 'Send 1,500 bytes at 9,600 bit/s:   with framing 1,500 x 10 / 9,600 = 1.5625 s;', { size: 17, fill: C.muted });
b += ctext(450, 528, 'with no framing 1,500 x 8 / 9,600 = 1.25 s.', { size: 17, fill: C.muted });
export const figures = [{
  name: '01-asynchronous-frame',
  after: '## 3.14.1.1 Communication methods',
  svg: svg(W, 566, 'Asynchronous transmission: one framed byte', b),
  alt: 'One byte sent asynchronously is a start bit, 8 data bits and a stop bit, 10 bits in all, so the efficiency is 8 out of 10, or 80 per cent. The start bit brings the receiver clock into phase with the sender clock; the stop bit allows the next start bit to be recognised. Sending 1,500 bytes at 9,600 bits per second takes 1.5625 seconds with framing and 1.25 seconds without.',
  caption: 'An asynchronous frame: 1 start bit, 8 data bits and 1 stop bit give 10 bits per byte, an efficiency of 80%.',
}];
