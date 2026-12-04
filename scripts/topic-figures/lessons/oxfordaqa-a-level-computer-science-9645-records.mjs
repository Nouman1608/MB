// An array of records: one record per row, one field per column (notes: "Key terms", "Syntax summary").
import { C, svg, t } from '../style.mjs';
import { W, cell, ctext, arr } from '../_oxa-cs-helpers.mjs';

export const slug = 'oxfordaqa-a-level-computer-science-9645-records';

let b = '';
b += ctext(450, 120, 'Record type Pupil: three fields, accessed by name', { size: 20, weight: 700 });
const cols = [['name', 'String'], ['form', 'String'], ['mark', 'Integer']];
const x0 = 250, cw = 170, y0 = 160;
b += t(40, y0 + 34, 'pupils', { size: 22, weight: 700, fill: C.tealDark });
cols.forEach(([n, ty], i) => {
  b += cell(x0 + i * cw, y0, cw, 56, [n, ty], { size: 18, weight: 700, fill: C.tealDark, edge: C.tealDark, color: '#ffffff', rx: 0, lh: 1.35 });
});
['0', '1', '2'].forEach((k, r) => {
  const y = y0 + 56 + r * 56;
  b += t(x0 - 20, y + 35, `[${k}]`, { size: 20, weight: 700, anchor: 'end', fill: C.muted });
  cols.forEach(([n], i) => {
    b += cell(x0 + i * cw, y, cw, 56, `pupils[${k}].${n}`, { size: 17, rx: 0, fill: r % 2 ? '#ffffff' : C.tealLight, edge: C.tealDark, sw: 2 });
  });
});
b += cell(x0, y0 + 56 + 168, cw * 3, 50, '...', { size: 22, weight: 700, rx: 0, fill: '#ffffff', edge: C.tealDark, sw: 2, dash: '6 6' });
b += ctext(450, 466, 'One row = one record. One column = one field.', { size: 19, weight: 700, fill: C.rust });
b += ctext(450, 502, 'A record groups fields of different types and is read as pupils[i].mark, by field name rather than by index.', { size: 17, fill: C.muted });

export const figures = [{
  name: '01-array-of-records',
  after: '## Designing a record',
  svg: svg(W, 530, 'An array of records models a table', b),
  alt: 'An array called pupils of Pupil records drawn as a table. Each row is one record, indexed 0, 1, 2 and so on. Each column is one field: name (String), form (String) and mark (Integer). Cells are accessed by field name, for example pupils[0].mark.',
  caption: 'An array of records: one record per row, one field per column, each field read by name such as pupils[1].mark.',
}];
