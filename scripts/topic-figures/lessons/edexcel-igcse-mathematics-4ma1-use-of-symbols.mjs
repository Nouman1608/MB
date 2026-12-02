// Edexcel IGCSE Mathematics A (4MA1) 2.1: 2x^2, (2x)^2, -x^2 and (-x)^2 when x = -4 (the notes' values 32, 64, -16, 16).
import { assert, C, svg, t, panel, W, fig } from './_edexcel-igcse-maths-4ma1-helpers.mjs';
export const slug = 'edexcel-igcse-mathematics-4ma1-use-of-symbols';

const x = -4;
assert.equal(2 * x ** 2, 32); assert.equal((2 * x) ** 2, 64); assert.equal(-(x ** 2), -16); assert.equal((-x) ** 2, 16);
const cards = [
  { expr: '2x²', means: '2 × x²', work: '2 × (−4)² = 2 × 16', res: '32', col: C.tealDark },
  { expr: '(2x)²', means: '(2 × x)²', work: '(2 × (−4))² = (−8)²', res: '64', col: C.olive },
  { expr: '−x²', means: '−(x²)', work: '−((−4)²) = −16', res: '−16', col: C.rust },
  { expr: '(−x)²', means: '(−x)²', work: '(−(−4))² = 4²', res: '16', col: C.blue },
];
const o = [];
o.push(t(450, 138, 'x = −4: brackets decide what is squared', { size: 22, weight: 700, anchor: 'middle' }));
cards.forEach((c, i) => {
  const px = 25 + i * 218;
  o.push(panel(px, 170, 205, 300));
  o.push(t(px + 102, 232, c.expr, { size: 38, weight: 700, anchor: 'middle', fill: c.col }));
  o.push(t(px + 102, 270, 'means ' + c.means, { size: 16, anchor: 'middle', fill: C.muted }));
  o.push(t(px + 102, 340, c.work, { size: 16, anchor: 'middle' }));
  o.push(t(px + 102, 410, '= ' + c.res, { size: 38, weight: 700, anchor: 'middle', fill: c.col }));
});
o.push(t(450, 520, 'Substitute a negative value in brackets: x² with x = −4 is (−4)² = 16, not −16.', { size: 17, anchor: 'middle', fill: C.muted }));
export const figures = [fig('01-brackets-and-squares', '## Algebra follows the rules of arithmetic',
  svg(W, 550, 'Brackets change the answer', o.join('\n')),
  'Four expressions evaluated at x = −4: 2x² = 32, (2x)² = 64, −x² = −16 and (−x)² = 16, with the working for each.',
  'When x = −4: 2x² = 32, (2x)² = 64, −x² = −16 and (−x)² = 16, so brackets decide what is squared.')];
