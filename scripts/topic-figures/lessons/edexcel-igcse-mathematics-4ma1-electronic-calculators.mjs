// Edexcel IGCSE Mathematics A (4MA1) 1.11 A: wrong entry versus correct result, the five rows of the notes' table.
import { assert, C, svg, t, panel, rect, W, fig } from './_edexcel-igcse-maths-4ma1-helpers.mjs';
export const slug = 'edexcel-igcse-mathematics-4ma1-electronic-calculators';

// recompute every value in the table
const near = (a, b) => Math.abs(a - b) < 1e-3;
assert.ok(near((4.6 ** 2 - 1.8) / (2.3 + Math.sqrt(7.29)), 3.872));
assert.ok(near(4.6 ** 2 - 1.8 / 2.3 + Math.sqrt(7.29), 23.077));
assert.ok(near(32 ** (2 / 5), 4) && near(32 ** 2 / 5, 204.8));
assert.ok(near((-1.4) ** 4, 3.8416) && near(-(1.4 ** 4), -3.8416));
assert.ok(near((8.1e6 / 2.7e-2) / 3e8, 1) && near((8.1e6 / 2.7) * 1e-2, 30000));
assert.ok(near(Math.sin(30), -0.988) && near(Math.sin((30 * Math.PI) / 180), 0.5));
const rows = [
  ['(4.6² − 1.8) / (2.3 + √7.29)', 'no brackets', '23.077…', '3.872'],
  ['32^(2/5)', '32 ^ 2 ÷ 5', '204.8', '4'],
  ['(−1.4)⁴', '−1.4⁴', '−3.8416', '3.8416'],
  ['(8.1 × 10⁶) ÷ (2.7 × 10⁻²)', '8.1 × 10 ^ 6 ÷ 2.7 × 10 ^ −2', '30 000', '3 × 10⁸', 'Higher tier'],
  ['sin 30°', 'radian mode', '−0.988…', '0.5'],
];
const o = [];
const x = { a: 50, b: 330, c: 600, d: 740 };
o.push(t(x.a, 138, 'You intend', { size: 17, weight: 700, fill: C.muted }), t(x.b, 138, 'Wrong entry', { size: 17, weight: 700, fill: C.muted }));
o.push(t(x.c + 60, 138, 'Wrong result', { size: 17, weight: 700, fill: C.rust, anchor: 'middle' }), t(x.d + 70, 138, 'Correct result', { size: 17, weight: 700, fill: C.tealDark, anchor: 'middle' }));
rows.forEach((r, i) => {
  const y = 158 + i * 84;
  o.push(panel(30, y, 840, 70));
  o.push(t(x.a, y + (r[4] ? 34 : 42), r[0], { size: 19, weight: 700 }));
  if (r[4]) o.push(t(x.a, y + 58, '(Higher tier: standard form)', { size: 14, weight: 700, fill: C.olive }));
  o.push(t(x.b, y + 42, r[1], { size: 16 }));
  o.push(rect(x.c, y + 12, 130, 46, '#f6e2d6', C.rust, 2, 10) + t(x.c + 65, y + 42, r[2], { size: 20, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(rect(x.d, y + 12, 120, 46, '#dce9e7', C.tealDark, 2, 10) + t(x.d + 60, y + 42, r[3], { size: 20, weight: 700, anchor: 'middle', fill: C.tealDark }));
});
o.push(t(450, 598, 'Learn the correct column as sanity values: a wrong-column answer shows which habit failed.', { size: 16, anchor: 'middle', fill: C.muted }));
export const figures = [fig('01-wrong-entry-versus-correct', '## Key idea 1: the calculator obeys the order of operations',
  svg(W, 630, 'What a wrong entry gives', o.join('\n')),
  'Five calculator examples, each showing the intended calculation, the wrong entry, the wrong result and the correct result: brackets missing gives 23.077 instead of 3.872, 32 ^ 2 ÷ 5 gives 204.8 instead of 4, −1.4⁴ gives −3.8416 instead of 3.8416, an unbracketed standard form entry gives 30 000 instead of 3 × 10⁸, and radian mode gives −0.988 instead of 0.5 for sin 30°.',
  'Wrong calculator entries and what they give, beside the correct results to learn as sanity values.')];
