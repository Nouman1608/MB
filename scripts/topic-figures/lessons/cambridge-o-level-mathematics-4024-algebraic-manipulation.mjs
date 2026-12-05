// Cambridge O Level Mathematics 4024 2.2 Algebraic manipulation: box (area) picture of (x + 2)(x + 1) = x^2 + 3x + 2 (three-bracket step in the notes).
import { assert, C, svg, panel, t, rect, fig, W, near } from './_o-maths-helpers.mjs';
export const slug = 'cambridge-o-level-mathematics-4024-algebraic-manipulation';
export const notesAfter = '## Expansion patterns';
export const needles = ['(x + 2)(x + 1)', 'x² + 3x + 2'];

// independent check of the algebra at several x
for (const x of [-3, 0, 1, 2.5, 7]) { assert.ok(near((x + 2) * (x + 1), x * x + 3 * x + 2)); assert.ok(near((x - 3) * (x * x + 3 * x + 2), x ** 3 - 7 * x - 6)); }
// the four pieces: x by x, x by 1 (two copies: x*1 and 2*x), 2 by 1 ; schematic lengths (x drawn longer than 2 units)
const u = 60, xl = 200; // 1 unit = 60px, x = 200px
const ox = 100, oy = 190;
const wide = [xl, 2 * u], tall = [xl, u]; // columns: x, 2 ; rows: x, 1
const o = [];
const cells = [
  [0, 0, xl, xl, 'x\u00b2', C.tealLight], [xl, 0, 2 * u, xl, '2x', C.cream],
  [0, xl, xl, u, 'x', C.cream], [xl, xl, 2 * u, u, '2', C.sand],
];
for (const [cx, cy, w, h, lab, fill] of cells) {
  o.push(rect(ox + cx, oy + cy, w, h, fill, C.ink, 2.5));
  o.push(t(ox + cx + w / 2, oy + cy + h / 2 + 8, lab, { size: h < 80 ? 24 : 32, weight: 700, anchor: 'middle' }));
}
o.push(t(ox + xl / 2, oy - 16, 'x', { size: 26, weight: 700, anchor: 'middle', italic: true }));
o.push(t(ox + xl + u, oy - 16, '+ 2', { size: 26, weight: 700, anchor: 'middle' }));
o.push(t(ox - 20, oy + xl / 2 + 8, 'x', { size: 26, weight: 700, anchor: 'end', italic: true }));
o.push(t(ox - 20, oy + xl + u / 2 + 8, '+ 1', { size: 26, weight: 700, anchor: 'end' }));
o.push(panel(500, 190, 340, 300));
o.push(t(670, 240, '(x + 2)(x + 1)', { size: 28, weight: 700, anchor: 'middle' }));
o.push(t(670, 290, '= x\u00b2 + x + 2x + 2', { size: 26, anchor: 'middle' }));
o.push(t(670, 340, '= x\u00b2 + 3x + 2', { size: 30, weight: 700, anchor: 'middle', fill: C.tealDark }));
o.push(t(670, 400, 'Then, for three brackets:', { size: 18, anchor: 'middle', fill: C.muted }));
o.push(t(670, 432, '(x \u2212 3)(x\u00b2 + 3x + 2)', { size: 22, anchor: 'middle' }));
o.push(t(670, 466, '= x\u00b3 \u2212 7x \u2212 6', { size: 22, weight: 700, anchor: 'middle' }));
export const figures = [fig('01-expanding-two-brackets', '### Two brackets',
  svg(W, 560, 'Expanding two brackets', o.join('\n'), 'Four pieces of a rectangle give the four products'),
  'A rectangle of width x plus 2 and height x plus 1 split into four pieces: x squared, 2x, x and 2. Beside it, (x plus 2)(x plus 1) equals x squared plus 3x plus 2, and multiplying by (x minus 3) gives x cubed minus 7x minus 6.',
  'Box method: (x + 2)(x + 1) = x² + x + 2x + 2 = x² + 3x + 2, and (x − 3)(x² + 3x + 2) = x³ − 7x − 6. The pieces are not drawn to scale.'
)];
