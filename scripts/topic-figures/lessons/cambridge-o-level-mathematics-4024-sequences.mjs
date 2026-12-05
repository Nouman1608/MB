// Cambridge O Level Mathematics 4024 sequences: quadratic 2, 9, 22, 41, 66 with Tn = 3n² − 2n + 1 (notes example).
import { assert, C, svg, panel, t, W, fig } from './_o-maths-helpers.mjs';
export const slug = 'cambridge-o-level-mathematics-4024-sequences';
export const notesAfter = '## Quadratic: method';
export const needles = ['2, 9, 22, 41, 66', '3n² − 2n + 1'];

const T = [2, 9, 22, 41, 66];
const d1 = T.slice(1).map((v, i) => v - T[i]), d2 = d1.slice(1).map((v, i) => v - d1[i]);
assert.deepEqual(d1, [7, 13, 19, 25]); assert.deepEqual(d2, [6, 6, 6]);
const a = d2[0] / 2; assert.equal(a, 3);
const rem = T.map((v, i) => v - a * (i + 1) ** 2); assert.deepEqual(rem.slice(0, 4), [-1, -3, -5, -7]);
assert.deepEqual(rem.map((v, i) => v - (-2 * (i + 1) + 1)), [0, 0, 0, 0, 0]);
T.forEach((v, i) => assert.equal(v, 3 * (i + 1) ** 2 - 2 * (i + 1) + 1));
const mn = (v) => String(v).replace('-', '\u2212');
const X = (i) => 130 + 150 * i;
const o = [];
const bubble = (cx, cy, s, col, r = 32) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#ffffff" stroke="${col}" stroke-width="3"/>` + t(cx, cy + 8, s, { size: 24, weight: 700, anchor: 'middle', fill: col });
o.push(t(40, 168, 'terms', { size: 18, weight: 700, fill: C.blue }));
T.forEach((v, i) => o.push(bubble(X(i), 215, v, C.blue)));
o.push(t(40, 285, 'first differences', { size: 18, weight: 700, fill: C.rust }));
d1.forEach((v, i) => o.push(bubble((X(i) + X(i + 1)) / 2, 330, v, C.rust)));
o.push(t(40, 405, 'second differences', { size: 18, weight: 700, fill: C.tealDark }));
d2.forEach((v, i) => o.push(bubble((X(i) + X(i + 2)) / 2, 450, v, C.tealDark)));
o.push(panel(60, 510, 780, 225));
o.push(t(90, 555, 'Second difference ÷ 2 = a, so a = 6 ÷ 2 = 3', { size: 22 }));
o.push(t(90, 600, 'Term − 3n²:  −1, −3, −5, −7, …  which is  −2n + 1', { size: 22 }));
o.push(t(90, 660, 'Tₙ = 3n² − 2n + 1', { size: 28, weight: 700, fill: C.tealDark }));
o.push(t(90, 705, 'The second differences are constant, so the sequence is quadratic.', { size: 18, fill: C.muted }));
export const figures = [fig('01-quadratic-sequence', '## Quadratic sequences',
  svg(W, 760, 'Finding the nth term of a quadratic sequence', o.join('\n'), '2, 9, 22, 41, 66'),
  'A difference diagram for the sequence 2, 9, 22, 41, 66. The first differences are 7, 13, 19 and 25, and the second differences are all 6. Half of 6 is 3, so the term includes 3n squared. Subtracting 3n squared leaves minus 1, minus 3, minus 5, minus 7, which is minus 2n plus 1. The nth term is 3n squared minus 2n plus 1.',
  'For 2, 9, 22, 41, 66 the first differences are 7, 13, 19, 25 and the second differences are all 6, so a = 3 and Tₙ = 3n² − 2n + 1.')];
