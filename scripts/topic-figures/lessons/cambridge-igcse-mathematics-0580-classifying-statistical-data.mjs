// Cambridge IGCSE Mathematics 0580 9.1 classifying statistical data: the notes' tea/coffee two-way table.
import { C, S, fig, t, rect, key, ck, steps } from './_igcse-maths-cam-helpers.mjs';
export const slug = 'cambridge-igcse-mathematics-0580-classifying-statistical-data';
export const needles = ['60 people choose tea or coffee', '40% of the women choose tea'];
const total = 60, women = 35, menCoffee = 18;
const men = total - women, womenTea = 0.4 * women, womenCoffee = women - womenTea, menTea = men - menCoffee;
ck(men, 25); ck(womenTea, 14); ck(womenCoffee, 21); ck(menTea, 7);
const tea = menTea + womenTea, coffee = menCoffee + womenCoffee; ck(tea, 21); ck(coffee, 39); ck(tea + coffee, total);
const o = [];
const x0 = 40, y0 = 170, cw = 130, rh = 70;
const cols = ['', 'Tea', 'Coffee', 'Total'], rows = ['Men', 'Women', 'Total'];
const GIVEN = C.cream, WORKED = C.tealLight;
const cells = [[menTea, menCoffee, men], [womenTea, womenCoffee, women], [tea, coffee, total]];
const given = [[0, 1, 0], [0, 0, 1], [0, 0, 1]];
cols.forEach((c, j) => o.push(t(x0 + j * cw + cw / 2, y0 - 16, c, { size: 21, weight: 700, anchor: 'middle' })));
rows.forEach((r, i) => {
  o.push(t(x0 - 10, y0 + i * rh + rh / 2 + 8, r, { size: 21, weight: 700, anchor: 'end' }));
});
// shift grid right to leave room for row labels
const gx = x0 + 70;
o.length = 0;
cols.slice(1).forEach((c, j) => o.push(t(gx + j * cw + cw / 2, y0 - 16, c, { size: 21, weight: 700, anchor: 'middle' })));
rows.forEach((r, i) => o.push(t(gx - 12, y0 + i * rh + rh / 2 + 8, r, { size: 21, weight: 700, anchor: 'end' })));
cells.forEach((row, i) => row.forEach((v, j) => {
  o.push(rect(gx + j * cw, y0 + i * rh, cw, rh, given[i][j] ? GIVEN : WORKED, C.ink, 2.5));
  o.push(t(gx + j * cw + cw / 2, y0 + i * rh + rh / 2 + 10, String(v), { size: 30, weight: 700, anchor: 'middle' }));
}));
o.push(key(gx - 10, y0 + 3 * rh + 50, [[GIVEN, 'given in the question'], [WORKED, 'worked out']], { size: 17 }));
o.push(steps(545, 120, 325, 'The working', [
  'Men = 60 − 35 = 25', 'Women tea = 40% of 35 = 14', 'Women coffee = 35 − 14 = 21', 'Men tea = 25 − 18 = 7',
  ['Check: 21 + 39 = 60', { fill: C.muted, size: 18 }],
], { size: 20 }).svg);
o.push(t(40, y0 + 3 * rh + 100, '60 people choose tea or coffee; 35 are women; 18 men choose coffee.', { size: 16, fill: C.muted }));
export const figures = [fig('01-two-way-table', '## Two-way tables from raw records',
  S(500, 'Completing a two-way table', o.join('\n')),
  'A completed two-way table for 60 people choosing tea or coffee. Men: 7 tea, 18 coffee, 25 total. Women: 14 tea, 21 coffee, 35 total. Totals: 21 tea, 39 coffee, 60 people. Cells given in the question are shaded differently from those worked out.',
  'Two-way table for 60 people: men 7 tea and 18 coffee (25), women 14 tea and 21 coffee (35), totals 21 tea and 39 coffee (60).')];
