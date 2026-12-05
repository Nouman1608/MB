// Cambridge O Level Mathematics 4024 1.7 Indices I: order of steps for 27^(-2/3) = 1/9 (notes table).
import { assert, C, svg, panel, t, arrow, box, pw, W, fig, near } from './_o-maths-helpers.mjs';
export const slug = 'cambridge-o-level-mathematics-4024-indices-i';
export const notesAfter = '## Order of steps for fractional and negative indices';
export const needles = ['27^(-2/3)', '1/9'];

assert.ok(near(27 ** (-2 / 3), 1 / 9));
assert.equal(Math.round(Math.cbrt(27)), 3); assert.equal(3 ** 2, 9);
const o = [];
const cx = 300;
const stepBox = (y, parts, o2 = {}) => {
  o.push(`<rect x="${cx - 200}" y="${y - 38}" width="400" height="76" rx="12" fill="${o2.fill || '#ffffff'}" stroke="${o2.edge || C.panelEdge}" stroke-width="2.5"/>`);
  o.push(pw(cx, y + 9, parts, { size: 30, weight: 700, anchor: 'middle' }).svg);
};
stepBox(170, [['27', '−2/3']], {});
o.push(arrow(cx, 210, cx, 262, { color: C.tealDark, w: 3.5, marker: 'ahT' }));
stepBox(300, ['1 ÷ ', ['27', '2/3']], {});
o.push(arrow(cx, 340, cx, 392, { color: C.tealDark, w: 3.5, marker: 'ahT' }));
stepBox(430, ['1 ÷ ', ['3', '2']], {});
o.push(arrow(cx, 470, cx, 522, { color: C.tealDark, w: 3.5, marker: 'ahT' }));
stepBox(560, ['1 ÷ 9  =  1/9'], { fill: C.cream, edge: C.olive });
o.push(t(cx + 220, 232, '1. Negative index:', { size: 19, weight: 700, fill: C.tealDark }));
o.push(t(cx + 220, 258, 'take the reciprocal', { size: 18 }));
o.push(t(cx + 220, 362, '2. Denominator 3:', { size: 19, weight: 700, fill: C.tealDark }));
o.push(t(cx + 220, 388, 'cube root, ∛27 = 3', { size: 18 }));
o.push(t(cx + 220, 492, '3. Numerator 2:', { size: 19, weight: 700, fill: C.tealDark }));
o.push(t(cx + 220, 518, 'raise to the power: 3² = 9', { size: 18 }));
export const figures = [fig('01-fractional-negative-index', '## Negative indices',
  svg(W, 630, 'Evaluating a negative fractional index', o.join('\n'), 'Reciprocal, then root, then power'),
  'A flow of steps for 27 to the power of minus two thirds. Take the reciprocal to get 1 divided by 27 to the power two thirds, take the cube root of 27 to get 3, then square to get 9, giving 1 over 9.',
  'Evaluating 27^(−2/3): take the reciprocal, take the cube root (∛27 = 3), then raise to the power 2 (3² = 9), giving 1/9.')];
