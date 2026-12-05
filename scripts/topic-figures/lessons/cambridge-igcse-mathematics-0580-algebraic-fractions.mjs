// Cambridge IGCSE Mathematics 0580 2.3 algebraic fractions: the notes' quick example 1/(x-3) - 6/(x^2-9).
import { C, S, fig, t, panel, eqrow, near } from './_igcse-maths-cam-helpers.mjs';
export const slug = 'cambridge-igcse-mathematics-0580-algebraic-fractions';
export const needles = ['x² − 9', '(x − 3)(x + 3)'];
for (const x of [-7, -1.5, 0, 2, 5, 11]) near(1 / (x - 3) - 6 / (x * x - 9), 1 / (x + 3), 1e-9, 'identity');
for (const x of [-7, -1.5, 0, 2, 5, 11]) near((x + 3 - 6) / ((x - 3) * (x + 3)), 1 / (x + 3), 1e-9, 'combined');
const b = [];
b.push(panel(30, 100, 840, 600));
b.push(t(60, 146, 'Subtracting: 1/(x − 3) − 6/(x² − 9)', { size: 22, weight: 700, fill: C.tealDark }));
const rows = [
  ['Factorise the denominator: x² − 9 = (x − 3)(x + 3)', [['1', 'x − 3'], '−', ['6', '(x − 3)(x + 3)']], null],
  ['LCD = (x − 3)(x + 3); multiply the first numerator by what is missing', [['x + 3', '(x − 3)(x + 3)'], '−', ['6', '(x − 3)(x + 3)']], null],
  ['Combine the numerators over the LCD', [['(x + 3) − 6', '(x − 3)(x + 3)']], null],
  ['Simplify the numerator: (x + 3) − 6 = x − 3', [['x − 3', '(x − 3)(x + 3)']], null],
  ['Cancel the common factor (x − 3)', [['1', 'x + 3']], C.rust],
];
let y = 205;
rows.forEach(([cap, items, col], i) => {
  b.push(t(60, y - 12, `${i + 1}.  ${cap}`, { size: 17, fill: C.muted }));
  b.push(eqrow(110, y + 38, items, { size: 24, fill: col || C.ink, weight: col ? 700 : 400, limit: 840 }).svg);
  y += 98;
});
export const figures = [fig('01-subtract-algebraic-fractions', '## Adding and subtracting',
  S(730, 'Subtracting algebraic fractions', b.join('\n')),
  'Five lines of working show 1 over (x minus 3) minus 6 over (x squared minus 9): factorise the denominator, build the common denominator, combine, simplify the numerator to x minus 3, and cancel to give 1 over (x plus 3).',
  'Worked quick example from the notes: 1/(x − 3) − 6/(x² − 9) simplifies to 1/(x + 3).')];
