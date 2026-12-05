// Cambridge O Level Mathematics 4024 4.8 Circle theorems II: chord problem r = 13, AB = 24, d = 5 (notes table).
import { assert, C, svg, panel, t, line, dash, circle, rightMark, W, fig, near, dist } from './_o-maths-helpers.mjs';
export const slug = 'cambridge-o-level-mathematics-4024-circle-theorems-ii';
export const notesAfter = '## Method box: chord problems';
export const needles = ['r = 13', 'AB = 24'];

const r = 13, AB = 24, half = AB / 2, d = Math.sqrt(r * r - half * half);
assert.ok(near(d, 5)); assert.equal(r * r, d * d + half * half);
const s = 15, O = [300, 300];
const rr = r * s;
const my = O[1] + d * s;
const A = [O[0] - half * s, my], B = [O[0] + half * s, my], M = [O[0], my];
assert.ok(near(dist(O, A), rr)); assert.ok(near(dist(O, B), rr)); assert.ok(near(dist(A, B) / s, AB));
const o = [];
o.push(circle(O[0], O[1], rr, C.tealLight, C.ink, 4));
o.push(line(A[0], A[1], B[0], B[1], C.ink, 4));
o.push(line(O[0], O[1], A[0], A[1], C.tealDark, 3.5));
o.push(line(O[0], O[1], B[0], B[1], C.tealDark, 3.5));
o.push(dash(O[0], O[1], M[0], M[1], C.rust, 3.5));
o.push(rightMark(M, [-1, 0], [0, -1], 16, C.rust));
o.push(`<circle cx="${O[0]}" cy="${O[1]}" r="5" fill="${C.ink}"/>`);
o.push(t(O[0] + 12, O[1] - 10, 'O', { size: 22, weight: 700 }));
o.push(t(A[0] - 10, A[1] + 28, 'A', { size: 22, weight: 700, anchor: 'end' }));
o.push(t(B[0] + 10, B[1] + 28, 'B', { size: 22, weight: 700 }));
o.push(t(M[0] + 12, M[1] + 28, 'M', { size: 22, weight: 700 }));
o.push(t((O[0] + A[0]) / 2 - 12, (O[1] + A[1]) / 2 - 4, '13', { size: 22, weight: 700, anchor: 'end', fill: C.tealDark }));
o.push(t(O[0] - 12, (O[1] + M[1]) / 2 + 6, 'd', { size: 22, weight: 700, anchor: 'end', fill: C.rust, italic: true }));
o.push(t((A[0] + M[0]) / 2, my + 56, '12', { size: 22, weight: 700, anchor: 'middle' }));
o.push(t((B[0] + M[0]) / 2, my + 56, '12', { size: 22, weight: 700, anchor: 'middle' }));
o.push(t(O[0], my + 92, 'AB = 24', { size: 20, weight: 700, anchor: 'middle', fill: C.muted }));
o.push(panel(560, 190, 300, 330));
const rows = [['Right-angled triangle OMA', 700, 19], ['r² = d² + (AB ÷ 2)²', 400, 21], ['13² = d² + 12²', 400, 21], ['d² = 169 − 144 = 25', 400, 21], ['d = √25 = 5', 700, 24]];
rows.forEach(([txt, w, sz], i) => o.push(t(580, 238 + i * 52, txt, { size: sz, weight: w, fill: i === 4 ? C.tealDark : C.ink })));
o.push(t(580, 492, "Radius 13 is the hypotenuse", { size: 17, fill: C.muted }));
export const figures = [fig('01-chord-distance', '## Property 1: the perpendicular bisector of a chord passes through the centre',
  svg(W, 640, 'Distance from the centre to a chord', o.join('\n'), 'Radius 13 and chord AB = 24 (drawn to scale)'),
  'A circle with centre O of radius 13 and a chord AB of length 24. The perpendicular OM from the centre meets the chord at its midpoint M, with AM and MB each 12. Pythagoras in triangle OMA gives d squared equals 169 minus 144, so the distance d is 5.',
  'Chord problem: r = 13 and AB = 24, so AM = 12 and d = √(13² − 12²) = √25 = 5.')];
