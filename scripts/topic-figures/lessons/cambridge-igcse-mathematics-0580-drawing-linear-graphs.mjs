// Cambridge IGCSE Mathematics 0580 drawing linear graphs: the notes' table check y = 3x - 4.
import { C, S, fig, t, plane, line, dot, halo, rect, ck, near } from './_igcse-maths-cam-helpers.mjs';
export const slug = 'cambridge-igcse-mathematics-0580-drawing-linear-graphs';
export const needles = ['y = 3x - 4', '-10'];
const xs = [-2, -1, 0, 1, 2], ys = xs.map((x) => 3 * x - 4);
ck(ys.join(','), [-10, -7, -4, -1, 2].join(','));
for (let i = 1; i < ys.length; i++) ck(ys[i] - ys[i - 1], 3);
const o = [];
// table (left)
const tx = 40, ty = 150, cw = 86, rh = 54;
o.push(t(tx, ty - 22, 'y = 3x − 4', { size: 22, weight: 700, fill: C.rust }));
['x', 'y'].forEach((h, r) => {
  o.push(rect(tx, ty + r * rh, 70, rh, C.tealLight, C.ink, 2.5));
  o.push(t(tx + 35, ty + r * rh + rh / 2 + 8, h, { size: 22, weight: 700, anchor: 'middle', italic: true }));
});
xs.forEach((x, i) => [x, ys[i]].forEach((v, r) => {
  o.push(rect(tx + 70 + i * 0, ty + r * rh, 0, 0, 'none'));
}));
// vertical table: x values as rows would be taller; use compact rows instead
o.length = 1;
const rows = [['x', 'y'], ...xs.map((x, i) => [String(x).replace('-', '−'), String(ys[i]).replace('-', '−')])];
rows.forEach((r, i) => r.forEach((v, j) => {
  o.push(rect(tx + j * 82, ty + i * 46, 82, 46, i === 0 ? C.tealLight : '#ffffff', C.ink, 2.5));
  o.push(t(tx + j * 82 + 41, ty + i * 46 + 31, v, { size: 22, weight: 700, anchor: 'middle', italic: i === 0 }));
}));
// step annotations
for (let i = 1; i < ys.length; i++) o.push(t(tx + 176, ty + (i + 1) * 46 + 4, '+3', { size: 17, weight: 700, fill: C.olive }));
o.push(t(tx, ty + 6 * 46 + 34, 'Equal x-steps of 1 give equal', { size: 16, fill: C.muted }));
o.push(t(tx, ty + 6 * 46 + 56, 'y-steps of +3: consistent.', { size: 16, fill: C.muted }));
const g = plane({ ox: 600, oy: 280, sx: 52, sy: 18, xmin: -3, xmax: 3, ymin: -11, ymax: 4, lx: 1, ly: 2, gx: 1, gy: 1, size: 15 });
const X = g.X, Y = g.Y;
o.push(g.svg);
o.push(line(X(-2), Y(3 * -2 - 4), X(2), Y(3 * 2 - 4), C.rust, 4));
o.push(g.lab);
xs.forEach((x, i) => { near(Y(3 * x - 4), Y(ys[i]), 1e-9); o.push(dot(X(x), Y(ys[i]), C.mustard, 7)); });
o.push(halo(X(1) + 16, Y(-1) + 26, '(1, −1)', { size: 16, weight: 700, anchor: 'start' }));
o.push(halo(X(-2) + 16, Y(-10) + 24, '(−2, −10)', { size: 16, weight: 700, anchor: 'start' }));
export const figures = [fig('01-table-and-line', '## Checking a table before you plot',
  S(540, 'A table of values and its straight line', o.join('\n')),
  'A table of values for y equals 3x minus 4 with x from −2 to 2 and y values −10, −7, −4, −1 and 2, rising in steps of 3, beside the straight line through those five points.',
  'Table for y = 3x − 4: x = −2, −1, 0, 1, 2 gives y = −10, −7, −4, −1, 2, steps of +3, and the five points lie on one straight line.')];
