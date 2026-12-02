// The TBook record and an array of records, with dot notation (revision notes, "Records: the essentials").
import { C, svg, t, panel } from '../style.mjs';
import { W, cell, arr, ctext } from '../_cambridge-a-cs-helpers.mjs';

export const slug = 'cambridge-a-level-computer-science-9618-data-types-and-records';

const fields = [['ISBN', 'STRING', ''], ['Title', 'STRING', '"Tide Tables"'], ['Pages', 'INTEGER', ''], ['Price', 'REAL', ''], ['OnLoan', 'BOOLEAN', 'TRUE']];
let body = '';
body += ctext(W / 2, 140, 'Library : ARRAY[1:2000] OF TBook   (one element per row of the table)', { size: 19, weight: 700 });
const els = ['1', '2', '...', '12', '...', '2000'];
const cw = 100, x0 = (W - els.length * cw) / 2;
els.forEach((e, i) => { body += cell(x0 + i * cw, 162, cw, 48, e, { size: 20, weight: 700, rx: 0, fill: e === '12' ? C.cream : '#ffffff', edge: e === '12' ? C.olive : C.ink }); });
const hx = x0 + 3 * cw + cw / 2;
body += arr(hx, 214, hx, 270);
// expanded record
const rx = 190, rw = 520, ry = 274, rh = 46;
body += cell(rx, ry, rw, rh, 'Library[12] : one TBook record', { size: 19, weight: 700, fill: C.teal, edge: C.tealDark, rx: 0 });
fields.forEach(([f, ty, val], i) => {
  const y = ry + rh + i * rh;
  body += cell(rx, y, 150, rh, f, { size: 18, weight: 700, rx: 0, fill: '#ffffff' });
  body += cell(rx + 150, y, 150, rh, ty, { size: 17, rx: 0, fill: '#ffffff', color: C.muted });
  body += cell(rx + 300, y, 220, rh, val, { size: 18, weight: 700, rx: 0, fill: val ? C.cream : '#ffffff' });
});
body += ctext(W / 2, 592, ['Library[12].Title ← "Tide Tables"', 'Library[12].OnLoan ← TRUE'], { size: 19, weight: 700, fill: C.tealDark, lh: 1.4 });
body += ctext(W / 2, 654, 'Dot notation Variable.Field: the index picks the record, the field name picks the item inside it.', { size: 16, fill: C.muted });

export const figures = [{
  name: '01-array-of-records',
  after: '## Records',
  svg: svg(W, 690, 'An array of TBook records', body),
  alt: 'An array Library of 2000 TBook records, with element 12 expanded to show its fields: ISBN STRING, Title STRING holding "Tide Tables", Pages INTEGER, Price REAL and OnLoan BOOLEAN holding TRUE. The statements Library[12].Title assigned "Tide Tables" and Library[12].OnLoan assigned TRUE use dot notation: the index picks the record and the field name picks the item.',
  caption: 'Library[12].Title and Library[12].OnLoan: an index chooses the record, dot notation chooses the field.',
}];
