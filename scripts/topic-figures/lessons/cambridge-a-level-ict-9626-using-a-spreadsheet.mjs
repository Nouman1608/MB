import { svg } from '../style.mjs';
import { C, W, T, wrap, arrow, table } from './_cambridge-a-ict-helpers.mjs';

export const slug = 'cambridge-a-level-ict-9626-using-a-spreadsheet';

const raw = [['9A', '72'], ['9A', '88'], ['9A', '55'], ['9B', '55'], ['9B', '91'], ['9B', '78'], ['9C', '49'], ['9C', '66']];
const left = table(20, 150, [130, 130], ['Class', 'Score'], raw, { size: 18, firstBold: false });
const piv = table(440, 150, [120, 160, 160], ['Class', 'Sum of score', 'Average'], [['9A', '215', '71.67'], ['9B', '224', '74.67'], ['9C', '115', '57.5'], ['Grand total', '554', '69.25']], { size: 18, rowFills: [null, null, null, C.cream] });
let b = T(20, 134, 'Data', { size: 18, weight: 700, fill: C.muted }) + T(440, 134, 'Pivot table: rows = Class', { size: 18, weight: 700, fill: C.muted });
b += left.svg + piv.svg;
b += arrow(284, 185, 436, 185, { w: 3.5 });
const note = wrap('Grand average = 554 ÷ 8 = 69.25. It is not the mean of the three class averages (71.67, 74.67 and 57.5), because the classes have different sizes.', 420, 17);
const ny = 150 + piv.h + 40;
b += `<rect x="440" y="${ny - 28}" width="440" height="${note.length * 24 + 24}" rx="12" fill="#ffffff" stroke="${C.panelEdge}" stroke-width="2.5"/>`;
note.forEach((l, i) => { b += T(456, ny + i * 24, l, { size: 17 }); });

export const figures = [{
  name: '01-pivot-table-check',
  after: '## Summarising and displaying data',
  svg: svg(W, Math.max(150 + left.h, ny + note.length * 24) + 50, 'From data to a pivot table', b),
  alt: 'Eight scores listed by class: 9A 72, 88 and 55; 9B 55, 91 and 78; 9C 49 and 66. A pivot table summarises them: 9A sum 215, average 71.67; 9B sum 224, average 74.67; 9C sum 115, average 57.5; grand total 554, grand average 69.25 (554 divided by 8). The grand average is not the mean of the three class averages because the classes have different sizes.',
  caption: 'A pivot table summarises scores by class. The grand average (554 ÷ 8 = 69.25) is not the mean of the class averages, because the classes differ in size.',
}];
