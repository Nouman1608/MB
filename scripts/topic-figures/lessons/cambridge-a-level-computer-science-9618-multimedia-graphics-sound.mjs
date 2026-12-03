// File-size worked reminders from the revision notes: a bitmap and a sound, recomputed.
import assert from 'node:assert/strict';
import { C, svg, t, panel } from '../style.mjs';
import { W, cell, arr, ctext } from '../_cambridge-a-cs-helpers.mjs';

export const slug = 'cambridge-a-level-computer-science-9618-multimedia-graphics-sound';

const fmt = (n) => n.toLocaleString('en-GB');
const bmpBits = 640 * 480 * 4, bmpBytes = bmpBits / 8, bmpKiB = bmpBytes / 1024;
const sndBits = 32000 * 16 * 10 * 2, sndBytes = sndBits / 8, sndKiB = sndBytes / 1024;
assert.deepEqual([bmpBits, bmpBytes, bmpKiB], [1228800, 153600, 150]);
assert.deepEqual([sndBits, sndBytes, sndKiB], [10240000, 1280000, 1250]);

function column(x, title, sub, lines) {
  let s = panel(x, 112, 410, 480, '#ffffff', C.panelEdge);
  s += ctext(x + 205, 148, title, { size: 21, weight: 700, fill: C.tealDark });
  s += ctext(x + 205, 176, sub, { size: 16, fill: C.muted });
  lines.forEach(([label, formula], i) => {
    const y = 226 + i * 120;
    s += t(x + 205, y, label, { size: 16, weight: 700, fill: C.muted, anchor: 'middle' });
    s += cell(x + 20, y + 12, 370, 62, [formula], { size: 17, weight: 700, fill: i === 2 ? C.cream : C.tealLight, edge: i === 2 ? C.olive : C.tealDark });
    if (i < 2) s += arr(x + 44, y + 76, x + 44, y + 130, { w: 2.5 });
  });
  return s;
}
let body = '';
body += column(30, 'Bitmap', '640 × 480 pixels, 4-bit colour depth', [
  ['bits: width × height × colour depth', `640 × 480 × 4 = ${fmt(bmpBits)} bits`, ],
  ['bytes: bits ÷ 8', `÷ 8 = ${fmt(bmpBytes)} bytes`],
  ['KiB: bytes ÷ 1,024', `÷ 1,024 = ${fmt(bmpKiB)} KiB`],
]);
body += column(460, 'Sound', '10 seconds, stereo, 32,000 Hz, 16-bit', [
  ['bits: rate × resolution × seconds × channels', `32,000 × 16 × 10 × 2 = ${fmt(sndBits)} bits`],
  ['bytes: bits ÷ 8', `÷ 8 = ${fmt(sndBytes)} bytes`],
  ['KiB: bytes ÷ 1,024', `÷ 1,024 = ${fmt(sndKiB)} KiB`],
]);

export const figures = [{
  name: '01-file-size-worked-reminders',
  after: '## Estimating bitmap file size',
  svg: svg(W, 630, 'Estimating file sizes', body),
  alt: 'Two worked file-size calculations. Bitmap, 640 by 480 pixels with 4-bit colour depth: 640 times 480 times 4 is 1,228,800 bits, divided by 8 is 153,600 bytes, divided by 1,024 is 150 KiB. Sound, 10 seconds of stereo at 32,000 Hz with 16-bit resolution: 32,000 times 16 times 10 times 2 is 10,240,000 bits, divided by 8 is 1,280,000 bytes, divided by 1,024 is 1,250 KiB.',
  caption: 'Bitmap 640 × 480 at 4 bits is 150 KiB; 10 seconds of 16-bit stereo sound at 32,000 Hz is 1,250 KiB.',
}];
