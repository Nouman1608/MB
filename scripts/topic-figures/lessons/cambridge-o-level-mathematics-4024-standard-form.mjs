// Cambridge O Level Mathematics 4024 standard form: 450 000 = 4.5 × 10⁵ and 0.00072 = 7.2 × 10⁻⁴ (notes table).
import { assert, C, svg, panel, t, pw, W, fig } from './_o-maths-helpers.mjs';
export const slug = 'cambridge-o-level-mathematics-4024-standard-form';
export const notesAfter = '## Converting into standard form';
export const needles = ['450 000', '0.00072'];

assert.equal(4.5e5, 450000); assert.equal(7.2e-4, 0.00072);
const cell = 58, x0 = 70;
const o = [];
function rowOf(y, digits, fromGap, toGap, col, steps, result, mk = 'ahR') {
  // gaps are indexed 0..digits.length: gap k is the point position after digit k-1.
  digits.forEach((d, i) => {
    o.push(`<rect x="${x0 + i * cell}" y="${y}" width="${cell}" height="${cell}" fill="#ffffff" stroke="${C.panelEdge}" stroke-width="2.5"/>`);
    o.push(t(x0 + i * cell + cell / 2, y + 40, d, { size: 30, weight: 700, anchor: 'middle' }));
  });
  const gx = (k) => x0 + k * cell;
  o.push(`<circle cx="${gx(fromGap)}" cy="${y + cell + 4}" r="7" fill="#ffffff" stroke="${C.ink}" stroke-width="3"/>`);
  o.push(`<circle cx="${gx(toGap)}" cy="${y + cell + 4}" r="8" fill="${col}" stroke="${C.ink}" stroke-width="2.5"/>`);
  const lo = Math.min(gx(fromGap), gx(toGap)), hi = Math.max(gx(fromGap), gx(toGap)), mid = (lo + hi) / 2;
  const d = fromGap > toGap ? `M${hi - 6},${y + cell + 14} Q${mid},${y + cell + 44} ${lo + 8},${y + cell + 16}` : `M${lo + 6},${y + cell + 14} Q${mid},${y + cell + 44} ${hi - 8},${y + cell + 16}`;
  o.push(`<path d="${d}" fill="none" stroke="${col}" stroke-width="3.5" marker-end="url(#${mk})"/>`);
  o.push(t(mid, y + cell + 70, steps, { size: 19, weight: 700, anchor: 'middle', fill: col }));
  o.push(t(470, y + 40, '=', { size: 30, weight: 700 }));
  o.push(result);
}
rowOf(170, [4, 5, 0, 0, 0, 0], 6, 1, C.rust, 'point after 4; 5 places left', pw(510, 210, ['4.5 × 10', ['', '5']], { size: 34, weight: 700, fill: C.rust }).svg);
rowOf(380, [0, 0, 0, 0, 7, 2], 1, 5, C.tealDark, 'point after 7; 4 places right', pw(510, 420, ['7.2 × 10', ['', '−4']], { size: 34, weight: 700, fill: C.tealDark }).svg, 'ahT');
o.push(t(70, 160, '450 000', { size: 22, weight: 700, fill: C.rust }));
o.push(t(70, 370, '0.00072', { size: 22, weight: 700, fill: C.tealDark }));
o.push(`<circle cx="620" cy="160" r="0" fill="none"/>`);
o.push(panel(60, 540, 780, 100));
o.push(t(90, 580, 'Open circle: where the decimal point starts. Filled circle: where it moves to,', { size: 18, fill: C.ink }));
o.push(t(90, 612, 'so that 1 ⩽ A < 10. Numbers of 10 or more have a positive n; numbers below 1 a negative n.', { size: 18, fill: C.ink }));
export const figures = [fig('01-moving-the-point', '## Converting into standard form',
  svg(W, 680, 'Converting into standard form', o.join('\n').replace('1 ⩽ A < 10', '1 ⩽ A &lt; 10'), 'Move the decimal point so that 1 ⩽ A &lt; 10'),
  'Two number strips. For 450 000 the decimal point moves 5 places left to sit after the 4, giving 4.5 times 10 to the power 5. For 0.00072 the decimal point moves 4 places right to sit after the 7, giving 7.2 times 10 to the power minus 4.',
  '450 000 = 4.5 × 10⁵ (point after 4, 5 places left) and 0.00072 = 7.2 × 10⁻⁴ (point after 7, 4 places right).')];
