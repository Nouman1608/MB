// OCR GCSE Maths J560 9.01 Plane isometric transformations: reflection images of a point and the coordinate rules.
import { C, t, ln, dsh, circ, make, card } from '../ocr-gcse-maths-j560-helpers.mjs';
export const slug = 'ocr-gcse-mathematics-j560-plane-isometric-transformations';
const o = [];
const U = 42, OX = 235, OY = 345; // origin and pixels per unit; the grid runs from -4 to 4
const X = (v) => OX + v * U, Y = (v) => OY - v * U;
o.push(`<rect x="25" y="125" width="420" height="440" rx="14" fill="#ffffff" stroke="${C.panelEdge}" stroke-width="2.5"/>`);
for (let k = -4; k <= 4; k++) { o.push(ln(X(k), Y(-4), X(k), Y(4), '#e3ebe9', 2), ln(X(-4), Y(k), X(4), Y(k), '#e3ebe9', 2)); }
o.push(ln(X(-4.3), OY, X(4.3), OY, C.ink, 3), ln(OX, Y(-4.3), OX, Y(4.3), C.ink, 3));
o.push(t(X(4.3) - 4, OY + 24, 'x', { size: 20, weight: 700, anchor: 'end' }), t(OX + 14, Y(4.3) + 6, 'y', { size: 20, weight: 700 }));
// mirror lines y = x and y = -x
o.push(dsh(X(-4), Y(-4), X(4), Y(4), C.rust, 3), dsh(X(-4), Y(4), X(4), Y(-4), C.blue, 3));
o.push(t(X(4) + 34, Y(4) - 10, 'y = x', { size: 18, weight: 700, fill: C.rust, anchor: 'end' }), t(X(4) + 34, Y(-4) + 28, 'y = −x', { size: 18, weight: 700, fill: C.blue, anchor: 'end' }));
const P = [3, 2];
const imgs = [
  [[3, -2], '(x, −y)', C.tealDark, 'start', [13, 6]],
  [[-3, 2], '(−x, y)', C.tealDark, 'end', [-13, 6]],
  [[2, 3], '(y, x)', C.rust, 'end', [-14, 6]],
  [[-2, -3], '(−y, −x)', C.blue, 'middle', [0, 32]],
];
imgs.forEach(([p, lab, col, an, [dx, dy]]) => { o.push(circ(X(p[0]), Y(p[1]), 8, col === C.tealDark ? C.teal : '#fff', col, 3), t(X(p[0]) + dx, Y(p[1]) + dy, lab, { size: 18, weight: 700, anchor: an, fill: col })); });
o.push(circ(X(P[0]), Y(P[1]), 9, C.mustard), t(X(P[0]) + 14, Y(P[1]) + 6, '(x, y)', { size: 18, weight: 700, anchor: 'start' }));
o.push(t(40, 556, 'Reflections of the point (x, y)', { size: 17, anchor: 'start', fill: C.muted }));
// rule cards
o.push(card(465, 125, 410, 235, 'Reflection: (x, y) →'));
[['x-axis', '(x, −y)'], ['y-axis', '(−x, y)'], ['y = x', '(y, x)'], ['y = −x', '(−y, −x)']].forEach(([a, b], i) => { o.push(t(490, 215 + i * 36, a, { size: 20 }), t(700, 215 + i * 36, b, { size: 21, weight: 700 })); });
o.push(card(465, 380, 410, 185, 'Rotation about O: (x, y) →', { headFill: C.rust }));
[['90° clockwise', '(y, −x)'], ['90° anticlockwise', '(−y, x)'], ['180°', '(−x, −y)']].forEach(([a, b], i) => { o.push(t(490, 470 + i * 36, a, { size: 20 }), t(740, 470 + i * 36, b, { size: 21, weight: 700 })); });
export const figures = [{
  name: '01-reflection-rules', after: '## Reflections',
  svg: make('iso', 590, 'Coordinate rules for transformations', o),
  alt: 'A coordinate grid with a point (x, y) and its reflections: in the x-axis (x, −y), in the y-axis (−x, y), in the line y = x (y, x), and in the line y = −x (−y, −x). Beside it, the rules for reflections, and for rotations about the origin: 90 degrees clockwise (y, −x), 90 degrees anticlockwise (−y, x), and 180 degrees (−x, −y).',
  caption: 'Coordinate rules: reflection in y = x swaps the coordinates; a 90° rotation about the origin swaps them and changes one sign.',
}];
