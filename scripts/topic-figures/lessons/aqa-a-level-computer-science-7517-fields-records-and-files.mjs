// Fixed-length record arithmetic for a binary file (revision notes 4.2.1.3). 4 + 20 + 8 = 32 bytes per record.
import assert from 'node:assert/strict';
import { C, svg, t, panel, ctext, W, cell } from '../aqa-a-cs-helpers.mjs';

export const slug = 'aqa-a-level-computer-science-7517-fields-records-and-files';
export const keys = ['32 bytes', '288', '16 000'];

const fields = [4, 20, 8];
const size = fields.reduce((a, c) => a + c, 0);
assert.equal(size, 32); assert.equal(500 * size, 16000); assert.equal(9 * size, 288);

let b = panel(30, 110, 840, 190);
b += t(60, 148, 'Start of record n = n × record size (records numbered from 0)', { size: 20, weight: 700 });
const cw = 76, x0 = 70;
for (let n = 0; n < 10; n++) {
  b += cell(x0 + n * cw, 172, cw, 52, [`Record ${n}`], { size: 15, weight: 700, rx: 0, sw: 2, fill: n === 9 ? C.cream : '#ffffff', edge: n === 9 ? C.olive : C.ink });
  b += ctext(x0 + n * cw + cw / 2, 252, `byte ${n * size}`, { size: 15, fill: n === 9 ? C.rust : C.muted, weight: n === 9 ? 700 : 400 });
}
b += panel(30, 320, 840, 150);
b += t(60, 358, 'One record: record size = sum of field sizes', { size: 20, weight: 700 });
const fx = 90, unit = 19;
const names = ['4 bytes', '20 bytes', '8 bytes'];
let cx = fx;
fields.forEach((f, i) => { b += cell(cx, 380, f * unit, 52, names[i], { size: 18, weight: 700, rx: 0, sw: 2, fill: [C.tealLight, C.cream, '#d6dff0'][i] }); cx += f * unit; });
b += t(cx + 20, 414, '= 32 bytes', { size: 22, weight: 700, fill: C.tealDark });
b += ctext(W / 2, 520, '500 records × 32 bytes = 16 000 bytes. Record 9 starts at byte 9 × 32 = 288.', { size: 20, weight: 700, fill: C.rust });
export const figures = [{
  name: '01-fixed-length-record-arithmetic',
  after: '## Binary files',
  svg: svg(W, 560, 'Fixed-length records: direct access', b),
  alt: 'A binary file of fixed-length records numbered from 0. Each record is 4 + 20 + 8 = 32 bytes, so record n starts at byte n × 32: record 0 at byte 0, record 1 at byte 32, up to record 9 at byte 288. With 500 records the file is 16 000 bytes.',
  caption: 'Fixed-length records of 4 + 20 + 8 = 32 bytes: record 9 starts at byte 288 and 500 records take 16 000 bytes.',
}];
