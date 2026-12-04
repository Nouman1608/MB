// Bitmap storage worked reminders (revision notes, "Worked reminders").
import assert from 'node:assert/strict';
import { C, svg, t } from '../style.mjs';
import { W, table, ctext } from '../_oxa-cs-helpers.mjs';

export const slug = 'oxfordaqa-a-level-computer-science-9645-representing-graphics';
const fmt = (n) => n.toLocaleString('en-GB');
const rows = [[300, 200, 1], [200, 100, 8], [500, 400, 16], [1280, 720, 24], [1280, 720, 8], [2048, 1536, 24]];
const exp = [[60000, 7500, '7.32'], [160000, 20000, '19.53'], [3200000, 400000, '390.63'], [22118400, 2764800, '2,700'], [7372800, 921600, '900'], [75497472, 9437184, '9,216']];
const data = rows.map(([w, h, d], i) => {
  const bits = w * h * d, bytes = bits / 8, kib = bytes / 1024;
  assert.equal(bits, exp[i][0]); assert.equal(bytes, exp[i][1]);
  assert.equal(fmt(Math.round(kib * 100) / 100).replace(/\.0+$/, ''), exp[i][2].replace(/\.0+$/, ''));
  return [`${w} × ${h}`, String(d), fmt(bits), fmt(bytes), exp[i][2]];
});
let body = ctext(450, 130, 'Storage (bits) = width × height × colour depth (excluding metadata)', { size: 21, weight: 700, fill: C.tealDark });
body += ctext(450, 160, 'Bytes = bits ÷ 8;  KiB = bytes ÷ 1,024', { size: 18, fill: C.muted });
body += table(40, 190, [170, 160, 180, 190, 120], [['Width × height', 'Colour depth', 'Bits', 'Bytes', 'KiB'], ...data], { rh: 46, size: 19 });
export const figures = [{
  name: '01-bitmap-storage-table',
  after: '## Bitmapped graphics',
  svg: svg(W, 560, 'Bitmap storage: size in pixels × colour depth', body),
  alt: 'Table of six bitmap sizes with colour depth, bits, bytes and KiB. 300 by 200 at 1 bit is 60,000 bits or 7,500 bytes. 1280 by 720 at 24 bits is 22,118,400 bits or 2,764,800 bytes. 2048 by 1536 at 24 bits is 75,497,472 bits or 9,437,184 bytes.',
  caption: 'Bitmap storage = width × height × colour depth in bits, divided by 8 for bytes and by 1,024 for KiB (metadata excluded).',
}];
