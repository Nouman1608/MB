// Cambridge O Level Mathematics 4024 5.2 Area and perimeter: isosceles trapezium 6 and 14, legs 5 (Pythagoras for the height).
import { assert, C, svg, panel, t, line, dash, poly, rightMark, W, fig, near, dist } from './_o-maths-helpers.mjs';
export const slug = 'cambridge-o-level-mathematics-4024-area-and-perimeter';
export const notesAfter = '## Using Pythagoras for the height';
export const needles = ['6 cm and 14 cm', 'overhang of 4'];

const a = 6, b = 14, leg = 5;
const over = (b - a) / 2; const h = Math.sqrt(leg * leg - over * over);
assert.equal(over, 4); assert.ok(near(h, 3)); assert.ok(near(0.5 * (a + b) * h, 30));
const s = 30, ox = 80, by = 440;
const P = [[ox, by], [ox + b * s, by], [ox + (over + a) * s, by - h * s], [ox + over * s, by - h * s]];
assert.ok(near(dist(P[0], P[3]) / s, leg)); assert.ok(near(dist(P[1], P[2]) / s, leg));
assert.ok(near(dist(P[3], P[2]) / s, a)); assert.ok(near(dist(P[0], P[1]) / s, b));
const o = [];
o.push(poly(P, C.tealLight, C.ink, 4));
o.push(dash(P[3][0], P[3][1], P[3][0], by, C.rust, 3));
o.push(rightMark([P[3][0], by], [1, 0], [0, -1], 16, C.rust));
o.push(t((P[2][0] + P[3][0]) / 2, P[3][1] - 14, '6', { size: 24, weight: 700, anchor: 'middle' }));
o.push(t((P[0][0] + P[1][0]) / 2, by + 36, '14', { size: 24, weight: 700, anchor: 'middle' }));
o.push(t((P[0][0] + P[3][0]) / 2 - 22, (P[0][1] + P[3][1]) / 2 + 6, '5', { size: 24, weight: 700, anchor: 'middle' }));
o.push(t((P[1][0] + P[2][0]) / 2 + 22, (P[1][1] + P[2][1]) / 2 + 6, '5', { size: 24, weight: 700, anchor: 'middle' }));
o.push(t(P[3][0] + 12, (P[3][1] + by) / 2 + 8, 'h', { size: 24, weight: 700, fill: C.rust, italic: true }));
o.push(panel(540, 150, 320, 330));
const rows = [['Overhang at each end', 700], ['(14 − 6) ÷ 2 = 4', 400], ['h² = 5² − 4² = 25 − 16 = 9', 400], ['h = 3', 700], ['Area = ½ × (6 + 14) × 3', 400], ['= 30', 700]];
const ys = [195, 235, 280, 320, 375, 415];
rows.forEach(([txt, w], i) => o.push(t(560, ys[i], txt, { size: i === 0 ? 20 : 21, weight: w, fill: w === 700 && i > 0 ? C.tealDark : C.ink })));
export const figures = [fig('01-isosceles-trapezium-area', "## Using Pythagoras' theorem to find a height",
  svg(W, 540, 'Isosceles trapezium: find the height', o.join('\n'), 'Parallel sides 6 and 14, sloping sides 5 (drawn to scale)'),
  'An isosceles trapezium with parallel sides 6 and 14 and sloping sides 5. A dashed perpendicular height h is drawn, cutting off an overhang of 4 at the bottom left. Pythagoras gives h squared equals 25 minus 16, so h is 3, and the area is half of 6 plus 14 times 3, which is 30.',
  'Isosceles trapezium with parallel sides 6 and 14 and sloping sides 5: overhang 4, h² = 25 − 16 = 9, h = 3, area = ½ × (6 + 14) × 3 = 30.')];
