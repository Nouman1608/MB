// Edexcel IGCSE Mathematics A (4MA1) 1.3: recurring decimal to fraction, the 0.4545... row of the notes' table (Higher).
import { assert, C, svg, t, rect, line, panel, arrow, W, fig } from './_edexcel-igcse-maths-4ma1-helpers.mjs';
export const slug = 'edexcel-igcse-mathematics-4ma1-decimals';

// exact check: 45/99 = 5/11 and 0.4545... = 5/11
assert.equal(45 / 99, 5 / 11);
assert.ok(Math.abs(5 / 11 - 0.454545454545) < 1e-9);
assert.equal(100 * 45 - 45, 99 * 45);
const o = [];
o.push(panel(40, 120, 820, 420));
o.push(t(450, 164, 'Turn 0.4545… into a fraction', { size: 22, weight: 700, anchor: 'middle', fill: C.tealDark }));
o.push(t(450, 194, 'two digits repeat, so multiply by 100', { size: 17, anchor: 'middle', fill: C.muted }));
// aligned rows: left label right-aligned at 330, number starting at 350
const rows = [
  { y: 262, lab: '100x', num: '45.454545…' },
  { y: 322, lab: 'x', num: ' 0.454545…' },
];
// mono-style digits: draw each character at a fixed pitch so the tails line up
const pitch = 25, nx = 360;
const draw = (y, s) => s.split('').map((ch, i) => t(nx + i * pitch, y, ch, { size: 30, weight: 700, anchor: 'middle' })).join('');
o.push(rect(nx + 3 * pitch - 12, 232, 7 * pitch + 6, 100, C.cream, C.olive, 2, 10));
rows.forEach((r) => { o.push(t(330, r.y, r.lab + ' =', { size: 30, weight: 700, anchor: 'end' })); o.push(draw(r.y, r.num.replace(' ', ' '))); });
o.push(line(140, 352, 700, 352, C.ink, 3));
o.push(t(332, 354 + 40, '99x =', { size: 30, weight: 700, anchor: 'end', fill: C.rust }));
o.push(t(nx, 394, '45', { size: 30, weight: 700, fill: C.rust }));
o.push(t(268, 322, '−', { size: 30, weight: 700, anchor: 'end' }));
o.push(t(620, 262, 'the repeating tails match,', { size: 16, fill: C.olive, weight: 700 }));
o.push(t(620, 284, 'so they cancel', { size: 16, fill: C.olive, weight: 700 }));
o.push(t(450, 462, 'x = 45/99 = 5/11', { size: 28, weight: 700, anchor: 'middle', fill: C.tealDark }));
o.push(t(450, 502, 'Higher tier only. For a three-digit repeat multiply by 1000; simplify the fraction at the end.', { size: 16, anchor: 'middle', fill: C.muted }));
export const figures = [fig('01-recurring-decimal-to-fraction', '## Recurring decimals into fractions (Higher tier only)',
  svg(W, 580, 'Recurring decimal to fraction (Higher)', o.join('\n')),
  'Working: 100x = 45.454545… and x = 0.454545… are subtracted, the repeating tails cancel, so 99x = 45 and x = 45/99 = 5/11.',
  'Higher tier only: for 0.4545… multiply by 100, subtract x, and simplify: 99x = 45, so x = 45/99 = 5/11.')];
