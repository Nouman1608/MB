// Cambridge O Level Mathematics 4024 non-right-angled triangles: ambiguous case a = 9, b = 12, A = 35 degrees gives B = 49.9 or 130.1 degrees (notes).
import { assert, C, svg, panel, t, line, wedge, W, fig, near, rad, deg } from './_o-maths-helpers.mjs';
export const slug = 'cambridge-o-level-mathematics-4024-non-right-angled-triangles';
export const notesAfter = '## The ambiguous case';
export const needles = ['a = 9', 'b = 12'];

const a = 9, b = 12, A = 35;
const sinB = (b * Math.sin(rad(A))) / a;
const B1 = deg(Math.asin(sinB)), B2 = 180 - B1;
assert.equal(+B1.toFixed(1), 49.9); assert.equal(+B2.toFixed(1), 130.1);
assert.ok(A + B2 < 180);
// geometry: A at origin, baseline along +x, C at distance b = 12 at angle 35; B on the baseline with BC = 9
const s = 26, ox = 90, oy = 400;
const Cm = [b * Math.cos(rad(A)), b * Math.sin(rad(A))];
const off = Math.sqrt(a * a - Cm[1] * Cm[1]);
const xB = [Cm[0] + off, Cm[0] - off]; // far (acute at B) and near (obtuse at B)
const P = (p) => [ox + p[0] * s, oy - p[1] * s];
const Bfar = [xB[0], 0], Bnear = [xB[1], 0];
const ang = (Pp, Q, R) => { const u = [Q[0] - Pp[0], Q[1] - Pp[1]], v = [R[0] - Pp[0], R[1] - Pp[1]]; return deg(Math.acos((u[0] * v[0] + u[1] * v[1]) / (Math.hypot(...u) * Math.hypot(...v)))); };
assert.ok(near(ang(Bfar, [0, 0], Cm), B1, 1e-6)); assert.ok(near(ang(Bnear, [0, 0], Cm), B2, 1e-6));
assert.ok(near(Math.hypot(Cm[0] - Bfar[0], Cm[1]), 9)); assert.ok(near(Math.hypot(Cm[0] - Bnear[0], Cm[1]), 9));
const [pA, pC, pF, pN] = [P([0, 0]), P(Cm), P(Bfar), P(Bnear)];
const o = [];
o.push(`<polygon points="${pA} ${pC} ${pF}" fill="${C.tealLight}" fill-opacity="0.6" stroke="none"/>`);
o.push(line(pA[0] - 10, pA[1], pF[0] + 20, pF[1], C.ink, 4));
o.push(line(pA[0], pA[1], pC[0], pC[1], C.ink, 4));
o.push(line(pC[0], pC[1], pF[0], pF[1], C.blue, 4.5));
o.push(line(pC[0], pC[1], pN[0], pN[1], C.rust, 4.5));
o.push(wedge(pA[0], pA[1], 62, 0, 35, C.cream, C.olive));
o.push(wedge(pF[0], pF[1], 44, 180 - B1, 180, '#cfdcf0', C.blue));
o.push(wedge(pN[0], pN[1], 34, 180 - B2, 180, '#f0d8c8', C.rust));
o.push(t(pA[0] + 34, pA[1] - 6, '35°', { size: 15, weight: 700, fill: C.olive }));
o.push(t(pA[0] - 14, pA[1] + 28, 'A', { size: 22, weight: 700, anchor: 'end' }));
o.push(t(pC[0] - 6, pC[1] - 14, 'C', { size: 22, weight: 700, anchor: 'end' }));
o.push(t(pN[0] - 4, pN[1] + 30, 'B', { size: 20, weight: 700, anchor: 'middle', fill: C.rust }));
o.push(t(pF[0] + 6, pF[1] + 30, 'B', { size: 20, weight: 700, anchor: 'middle', fill: C.blue }));
o.push(t(pN[0], pN[1] + 58, '130.1°', { size: 18, weight: 700, anchor: 'middle', fill: C.rust }));
o.push(t(pF[0], pF[1] + 58, '49.9°', { size: 18, weight: 700, anchor: 'middle', fill: C.blue }));
o.push(t((pA[0] + pC[0]) / 2 - 16, (pA[1] + pC[1]) / 2 - 4, '12', { size: 20, weight: 700, anchor: 'end' }));
o.push(t((pC[0] + pF[0]) / 2 + 16, (pC[1] + pF[1]) / 2 - 8, '9', { size: 20, weight: 700, fill: C.blue }));
o.push(t((pC[0] + pN[0]) / 2 + 22, (pC[1] + pN[1]) / 2 + 14, '9', { size: 20, weight: 700, fill: C.rust }));
o.push(panel(560, 150, 310, 330));
const rows = [['SSA: a = 9, b = 12, A = 35°', 700, 17, C.ink], ['Sine rule gives B = 49.9°', 400, 17, C.blue], ['Test 180° − 49.9° = 130.1°', 400, 17, C.rust], ['35 + 130.1 < 180,', 400, 17, C.ink], ['so both triangles fit:', 400, 17, C.ink], ['B = 49.9° (blue line)', 700, 17, C.blue], ['or B = 130.1° (red line)', 700, 17, C.rust]];
const ys = [190, 236, 276, 322, 348, 400, 436];
rows.forEach(([s2, w, sz, f], i) => o.push(t(580, ys[i].valueOf(), s2.replace('<', '&lt;'), { size: sz, weight: w, fill: f })));
export const figures = [fig('01-ambiguous-case', '### The ambiguous case',
  svg(W, 560, 'The ambiguous case', o.join('\n'), 'Two different triangles fit a = 9, b = 12, A = 35° (drawn to scale)'),
  'Two triangles that share angle A of 35 degrees and side AC of 12. Point B can lie in two places on the base so that BC is 9: one gives angle B of 49.9 degrees (blue) and the other gives angle B of 130.1 degrees (red).',
  'Ambiguous case: with a = 9, b = 12 and A = 35°, the sine rule gives B = 49.9° or B = 130.1°, because 35° + 130.1° is less than 180°, so both triangles fit.')];
