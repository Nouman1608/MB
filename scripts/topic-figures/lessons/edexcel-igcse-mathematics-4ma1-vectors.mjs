// Edexcel IGCSE Mathematics A (4MA1) 5.1 (Higher): the notes' mini-proof, OA = a, OB = b, OC = 3a, OD = 3b, so CD = 3AB.
import { assert, C, svg, t, line, arrow, dot, panel, W, fig } from './_edexcel-igcse-maths-4ma1-helpers.mjs';
export const slug = 'edexcel-igcse-mathematics-4ma1-vectors';

const O = [150, 470], a = [90, -35], b = [30, -100]; // screen vectors (y points down)
const add = (p, v, k = 1) => [p[0] + k * v[0], p[1] + k * v[1]];
const A = add(O, a), B = add(O, b), Cc = add(O, a, 3), D = add(O, b, 3);
const AB = [B[0] - A[0], B[1] - A[1]], CD = [D[0] - Cc[0], D[1] - Cc[1]];
assert.deepEqual(AB, [b[0] - a[0], b[1] - a[1]]);
assert.deepEqual(CD, [3 * AB[0], 3 * AB[1]]);
const o = [];
// the long lines OC and OD (light) then the vectors
o.push(line(A[0], A[1], Cc[0], Cc[1], '#b7c4c2', 3), line(B[0], B[1], D[0], D[1], '#b7c4c2', 3));
o.push(arrow(O[0], O[1], A[0] - 4, A[1] + 1.5, { color: C.tealDark, marker: 'ahT', w: 4 }), arrow(O[0], O[1], B[0] - 1, B[1] + 4, { color: C.rust, marker: 'ahR', w: 4 }));
o.push(arrow(...add(A, AB, 0.08), ...add(A, AB, 0.8), { color: C.blue, w: 4.5 }));
o.push(arrow(...add(Cc, CD, 0.04), ...add(Cc, CD, 0.96), { color: C.blue, w: 4.5 }));
[O, A, B, Cc, D].forEach((p) => o.push(dot(p[0], p[1], C.mustard, 7)));
const L = (p, s, dx, dy, an = 'start') => t(p[0] + dx, p[1] + dy, s, { size: 21, weight: 700, anchor: an });
o.push(L(O, 'O', -14, 24, 'end'), L(A, 'A', 12, 24), L(B, 'B', -14, 4, 'end'), L(Cc, 'C', 14, 22), L(D, 'D', 0, -16, 'middle'));
o.push(t(190, 482, 'a', { size: 22, weight: 700, fill: C.tealDark, anchor: 'middle' }), t(140, 418, 'b', { size: 22, weight: 700, fill: C.rust, anchor: 'end' }));
o.push(t(332, 448, '3a', { size: 22, weight: 700, fill: C.tealDark }), t(205, 305, '3b', { size: 22, weight: 700, fill: C.rust, anchor: 'end' }));
o.push(t(232, 400, 'AB', { size: 18, weight: 700, fill: C.blue }), t(352, 262, 'CD', { size: 18, weight: 700, fill: C.blue }));

o.push(panel(520, 150, 360, 150));
o.push(t(540, 186, "Higher tier only: show CD ∥ AB", { size: 17, weight: 700 }));
o.push(t(540, 216, "→OA = <tspan font-weight=\"700\">a</tspan>, →OB = <tspan font-weight=\"700\">b</tspan>, →OC = <tspan font-weight=\"700\">3a</tspan>, →OD = <tspan font-weight=\"700\">3b</tspan>", { size: 17, weight: 400 }));
o.push(t(540, 246, "→AB = −<tspan font-weight=\"700\">a</tspan> + <tspan font-weight=\"700\">b</tspan> = <tspan font-weight=\"700\">b</tspan> − <tspan font-weight=\"700\">a</tspan>", { size: 17, weight: 700, fill: C.blue }));
o.push(t(540, 276, "→CD = −<tspan font-weight=\"700\">3a</tspan> + <tspan font-weight=\"700\">3b</tspan> = 3(<tspan font-weight=\"700\">b</tspan> − <tspan font-weight=\"700\">a</tspan>) = 3→AB", { size: 17, weight: 700, fill: C.blue }));
const n = { height: 150 };
['→CD is a multiple of →AB, so CD is', 'parallel to AB, and three times as long.', 'Two lines of working, then one sentence', 'giving the conclusion and the reason.'].forEach((s, i) => o.push(t(520, 150 + n.height + 34 + i * 24, s.replace(/(a|b)/g, "$1"), { size: 16, fill: C.muted })));
export const figures = [fig('01-vector-proof-parallel', '## Vector proof',
  svg(W, 560, 'A vector proof: CD is parallel to AB (Higher)', o.join('\n')),
  'Points O, A, B, C and D with OA = a, OB = b, OC = 3a and OD = 3b. The vector AB equals b − a and the vector CD equals 3(b − a), so CD is parallel to AB and three times as long.',
  'Higher tier only: →AB = b − a and →CD = 3(b − a) = 3→AB, so CD is parallel to AB and three times as long.')];
