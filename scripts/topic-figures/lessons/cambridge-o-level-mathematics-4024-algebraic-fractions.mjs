// Cambridge O Level Mathematics 4024 2.3 Algebraic fractions: worked addition with linear denominators and check (from the notes).
import { assert, C, svg, panel, t, row, fig, W, near } from './_o-maths-helpers.mjs';
export const slug = 'cambridge-o-level-mathematics-4024-algebraic-fractions';
export const notesAfter = '## Adding and subtracting: method';
export const needles = ['4/(x − 3)', '5(x + 1)'];

// independent check: 4/(x-3) + 1/(x+2) = 5(x+1)/((x-3)(x+2)) at many x, and the check value at x = 0
for (const x of [-5, -1, 0, 1, 2.5, 4, 7]) {
  assert.ok(near(4 / (x - 3) + 1 / (x + 2), (4 * (x + 2) + (x - 3)) / ((x - 3) * (x + 2))));
  assert.ok(near(4 * (x + 2) + (x - 3), 5 * x + 5));
  assert.ok(near(5 * (x + 1) / ((x - 3) * (x + 2)), 4 / (x - 3) + 1 / (x + 2)));
}
assert.ok(near(4 / (0 - 3) + 1 / (0 + 2), -5 / 6));
assert.ok(near(5 * 1 / ((0 - 3) * (0 + 2)), -5 / 6));

const o = [];
o.push(panel(40, 120, 820, 580));
o.push(t(70, 165, '1. Rewrite over the common denominator', { size: 20, weight: 700, fill: C.tealDark }));
let r = row(70, 235, [{ n: '4', d: 'x \u2212 3' }, ' + ', { n: '1', d: 'x + 2' }, ' = ', { n: '4(x + 2) + (x \u2212 3)', d: '(x \u2212 3)(x + 2)' }], { size: 28 });
o.push(r.svg);
o.push(t(70, 305, '2. Expand and simplify the numerator', { size: 20, weight: 700, fill: C.tealDark }));
r = row(70, 375, [' = ', { n: '5x + 5', d: '(x \u2212 3)(x + 2)' }, ' = ', { n: '5(x + 1)', d: '(x \u2212 3)(x + 2)' }], { size: 28, weight: 700 });
o.push(r.svg);
o.push(`<line x1="70" y1="440" x2="830" y2="440" stroke="${C.panelEdge}" stroke-width="2"/>`);
o.push(t(70, 482, '3. Check by substituting x = 0 (avoid values that make a denominator zero)', { size: 20, weight: 700, fill: C.tealDark }));
o.push(t(70, 556, 'Original:', { size: 22 }));
r = row(200, 550, [ { n: '4', d: '\u22123' }, ' + ', { n: '1', d: '2' }, ' = ', { n: '\u22125', d: '6' }], { size: 26 });
o.push(r.svg);
o.push(t(70, 636, 'Answer:', { size: 22 }));
r = row(200, 630, [ { n: '5(1)', d: '(\u22123)(2)' }, ' = ', { n: '\u22125', d: '6' }, '   \u2713'], { size: 26 });
o.push(r.svg);
export const figures = [fig('01-adding-linear-denominators', '## 2. Adding and subtracting with algebraic denominators',
  svg(W, 740, 'Adding algebraic fractions', o.join('\n'), 'Common denominator, expand, then check'),
  'Worked solution: 4 over (x minus 3) plus 1 over (x plus 2) becomes 4(x plus 2) plus (x minus 3) over (x minus 3)(x plus 2), which simplifies to 5(x plus 1) over (x minus 3)(x plus 2). A check at x equals 0 gives minus 5 over 6 both ways.',
  'Adding with linear denominators: 4/(x − 3) + 1/(x + 2) = 5(x + 1)/[(x − 3)(x + 2)], checked at x = 0 (both sides give −5/6).')];
