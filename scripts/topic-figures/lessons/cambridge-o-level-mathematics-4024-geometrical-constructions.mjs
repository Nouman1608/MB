// Cambridge O Level Mathematics 4024 4.1 Geometrical constructions: square-based pyramid b = 8, slant height l = 5, vertical height h = 3 (notes example).
import { assert, C, svg, panel, t, poly, line, dash, rightMark, W, fig, near, dist, pw } from './_o-maths-helpers.mjs';
export const slug = 'cambridge-o-level-mathematics-4024-geometrical-constructions';
export const notesAfter = '## Slant height and vertical height';
export const needles = ['b = 8', 'l = 5'];

const b = 8, l = 5, h = Math.sqrt(l * l - (b / 2) ** 2);
assert.ok(near(h, 3));
const s = 42, cx = 270, base = 440;
const A = [cx - (b / 2) * s, base], B = [cx + (b / 2) * s, base], P = [cx, base - h * s], M = [cx, base];
assert.ok(near(dist(P, A) / s, l)); assert.ok(near(dist(P, B) / s, l)); assert.ok(near(dist(A, B) / s, b));
const o = [];
o.push(poly([A, B, P], C.tealLight, C.ink, 4));
o.push(dash(P[0], P[1], M[0], M[1], C.rust, 3.5));
o.push(rightMark(M, [1, 0], [0, -1], 18, C.rust));
o.push(t(cx - 16, (P[1] + base) / 2 + 8, 'h', { size: 26, weight: 700, anchor: 'end', fill: C.rust, italic: true }));
o.push(t((A[0] + P[0]) / 2 - 18, (A[1] + P[1]) / 2 - 6, 'l', { size: 26, weight: 700, anchor: 'end', italic: true, fill: C.tealDark }));
o.push(t(cx, base + 40, 'b', { size: 26, weight: 700, anchor: 'middle', italic: true }));
o.push(`<line x1="${A[0]}" y1="${base + 14}" x2="${B[0]}" y2="${base + 14}" stroke="${C.ink}" stroke-width="2"/>`);
o.push(t(P[0], P[1] - 16, 'apex', { size: 18, anchor: 'middle', fill: C.muted }));
o.push(t(cx, base + 76, 'Cross-section through the apex and two opposite edge midpoints', { size: 16, anchor: 'middle', fill: C.muted }));
o.push(panel(540, 160, 320, 300));
let r = pw(560, 205, [['h', '2'], ' + ', ['(b/2)', '2'], ' = ', ['l', '2']], { size: 22, weight: 700 });
o.push(r.svg);
o.push(t(560, 255, 'b = 8, l = 5:', { size: 21 }));
r = pw(560, 300, [['h', '2'], ' = ', ['5', '2'], ' − ', ['4', '2'], ' = 25 − 16 = 9'], { size: 21 });
o.push(r.svg);
o.push(t(560, 350, 'h = 3', { size: 26, weight: 700, fill: C.tealDark }));
o.push(t(560, 395, 'Half the base, 4, is a leg and', { size: 17, fill: C.muted }));
o.push(t(560, 419, 'the slant height, 5, is the', { size: 17, fill: C.muted }));
o.push(t(560, 443, 'hypotenuse.', { size: 17, fill: C.muted }));
export const figures = [fig('01-pyramid-heights', '## Nets',
  svg(W, 560, 'Slant height and vertical height of a pyramid', o.join('\n'), 'Square-based pyramid with base side 8 and slant height 5 (drawn to scale)'),
  'A triangle showing a cross-section of a square-based pyramid: base b of 8, sloping sides l of 5 and a dashed vertical height h of 3 meeting the base at a right angle. Working: h squared equals 5 squared minus 4 squared, which is 9, so h is 3.',
  'Square-based pyramid with base side b = 8 and slant height l = 5: h² + (b/2)² = l² gives h² = 25 − 16 = 9, so h = 3.')];
