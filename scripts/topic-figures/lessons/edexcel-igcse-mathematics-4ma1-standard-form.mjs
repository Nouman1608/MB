// Edexcel IGCSE Mathematics A (4MA1) 1.9: moving the decimal point (notes' table: 3 080 000 = 3.08 x 10^6, 0.000 507 = 5.07 x 10^-4).
import { assert, C, svg, t, line, rect, panel, W, fig } from './_edexcel-igcse-maths-4ma1-helpers.mjs';
export const slug = 'edexcel-igcse-mathematics-4ma1-standard-form';

assert.ok(Math.abs(3.08e6 - 3080000) < 1e-6);
assert.ok(Math.abs(5.07e-4 - 0.000507) < 1e-15);
const o = [];
const bw = 58;
function row(top, head, digits, pointAfter, targetAfter, result, moved, hl) {
  o.push(panel(40, top, 820, 245));
  o.push(t(450, top + 36, head, { size: 21, weight: 700, anchor: 'middle', fill: C.tealDark }));
  const x0 = 90, by = top + 135;
  digits.forEach((d, i) => o.push(rect(x0 + i * bw, by, bw, 56, i >= hl[0] && i <= hl[1] ? C.cream : '#ffffff', C.ink, 2.5), t(x0 + (i + 0.5) * bw, by + 38, d, { size: 28, weight: 700, anchor: 'middle' })));
  const px = x0 + (pointAfter + 1) * bw, tx = x0 + (targetAfter + 1) * bw;
  o.push(`<circle cx="${px}" cy="${by}" r="7" fill="${C.rust}"/>`);
  o.push(`<circle cx="${tx}" cy="${by}" r="10" fill="${C.mustard}" stroke="${C.ink}" stroke-width="2.5"/>`);
  const mid = (px + tx) / 2, hh = 34;
  o.push(`<path d="M${px},${by - 6} C${px},${by - hh - 10} ${tx},${by - hh - 10} ${tx},${by - 6}" fill="none" stroke="${C.rust}" stroke-width="3.5"/>`);
  o.push(t(mid, by - hh - 20, moved, { size: 18, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(t(640, by + 38, '=  ' + result, { size: 28, weight: 700, fill: C.tealDark }));
}
o.push(t(450, 134, 'a × 10ⁿ, with 1 ≤ a &lt; 10 and n an integer', { size: 22, weight: 700, anchor: 'middle' }));
row(150, '3 080 000: the point moves 6 places left', ['3', '0', '8', '0', '0', '0', '0'], 6, 0, '3.08 × 10⁶', '6 places left', [0, 2]);
row(420, '0.000 507: the point moves 4 places right', ['0', '0', '0', '0', '5', '0', '7'], 0, 4, '5.07 × 10⁻⁴', '4 places right', [4, 6]);
o.push(t(450, 696, 'Positive n: a number of 10 or more. Negative n: a number between 0 and 1.', { size: 17, anchor: 'middle', fill: C.muted }));
export const figures = [fig('01-moving-the-point', '## Converting to and from standard form',
  svg(W, 725, 'Writing a number in standard form', o.join('\n')),
  'Two digit rows. In 3 080 000 the decimal point moves 6 places left to give 3.08 × 10⁶. In 0.000 507 the decimal point moves 4 places right to give 5.07 × 10⁻⁴.',
  'Standard form a × 10ⁿ with 1 ≤ a < 10: 3 080 000 = 3.08 × 10⁶ (point 6 places left) and 0.000 507 = 5.07 × 10⁻⁴ (point 4 places right).')];
