// Edexcel IGCSE Mathematics A (4MA1) 4.4 D: three-figure bearings (the notes' table) and the back bearing 064 <-> 244.
import { assert, C, svg, t, line, arrow, panel, dot, W, fig, f2 } from './_edexcel-igcse-maths-4ma1-helpers.mjs';
export const slug = 'edexcel-igcse-mathematics-4ma1-measures';

assert.equal(64 + 180, 244);
assert.equal(290 - 180, 110);
const rad = (d) => (d * Math.PI) / 180;
const bp = (c, r, b) => [c[0] + r * Math.sin(rad(b)), c[1] - r * Math.cos(rad(b))]; // point at bearing b (clockwise from north)
// clockwise arc from north to bearing b
function barc(c, r, b, col) {
  const p0 = bp(c, r, 0), p1 = bp(c, r, b);
  return `<path d="M${f2(p0[0])},${f2(p0[1])} A${r},${r} 0 ${b > 180 ? 1 : 0} 1 ${f2(p1[0])},${f2(p1[1])}" fill="none" stroke="${col}" stroke-width="3.5"/>`;
}
const o = [];
o.push(panel(20, 110, 410, 470), panel(445, 110, 435, 470));
// left: compass bearings
const c = [235, 345], R = 107;
o.push(t(225, 148, 'Three-figure bearings', { size: 21, weight: 700, anchor: 'middle', fill: C.tealDark }));
const dirs = [[0, 'North'], [45, 'NE 045°'], [90, 'E 090°'], [135, 'SE 135°'], [180, 'S 180°'], [225, 'SW 225°'], [270, 'W 270°'], [315, 'NW 315°']];
dirs.forEach(([b, lab]) => {
  const p = bp(c, R, b);
  o.push(arrow(c[0], c[1], p[0] - Math.sin(rad(b)) * 8, p[1] + Math.cos(rad(b)) * 8, { color: b === 0 ? C.rust : C.ink, marker: b === 0 ? 'ahR' : 'ah', w: 3 }));
  const q = bp(c, R + 18, b);
  const anchor = Math.abs(Math.sin(rad(b))) < 0.01 ? 'middle' : Math.sin(rad(b)) > 0 ? 'start' : 'end';
  const dy = b === 0 ? -4 : b === 180 ? 20 : 6;
  o.push(t(q[0], q[1] + dy, lab, { size: 17, weight: 700, anchor, fill: b === 0 ? C.rust : C.ink }));
});
o.push(dot(c[0], c[1], C.mustard, 8));
o.push(t(225, 540, 'From north, clockwise, always three figures.', { size: 16, anchor: 'middle', fill: C.muted }));
// right: back bearing
o.push(t(662, 148, 'Back bearing: 064° and 244°', { size: 21, weight: 700, anchor: 'middle', fill: C.tealDark }));
const A = [540, 450], B = bp(A, 210, 64);
o.push(line(A[0], A[1], B[0], B[1], C.ink, 4));
o.push(dash2(A, 150), dash2(B, 130));
function dash2(P, len) { return `<line x1="${P[0]}" y1="${P[1]}" x2="${P[0]}" y2="${P[1] - len}" stroke="${C.rust}" stroke-width="3" stroke-dasharray="7 6"/>`; }
o.push(t(A[0], A[1] - 156, 'N', { size: 18, weight: 700, anchor: 'middle', fill: C.rust }), t(B[0], B[1] - 136, 'N', { size: 18, weight: 700, anchor: 'middle', fill: C.rust }));
o.push(barc(A, 62, 64, C.tealDark), barc(B, 48, 244, C.olive));
const l1 = bp(A, 92, 34), l2 = bp(B, 74, 150);
o.push(t(l1[0] + 4, l1[1] + 4, '064°', { size: 18, weight: 700, fill: C.tealDark }));
o.push(t(l2[0] + 8, l2[1] + 6, '244°', { size: 18, weight: 700, fill: C.olive }));
o.push(dot(A[0], A[1], C.mustard, 8), dot(B[0], B[1], C.mustard, 8));
o.push(t(A[0] - 14, A[1] + 28, 'A', { size: 22, weight: 700, anchor: 'end' }), t(B[0] + 14, B[1] - 6, 'B', { size: 22, weight: 700 }));
o.push(t(465, 188, 'Bearing of B from A = 064°', { size: 17, weight: 700, fill: C.tealDark }));
o.push(t(465, 214, 'Bearing of A from B = 244°', { size: 17, weight: 700, fill: C.olive }));
o.push(t(662, 520, 'Back bearing: add 180° if the bearing is less than', { size: 16, anchor: 'middle', fill: C.muted }));
o.push(t(662, 542, '180°; subtract 180° if it is more.', { size: 16, anchor: 'middle', fill: C.muted }));
export const figures = [fig('01-bearings-and-back-bearings', '## 4.4 D and E: Angles and bearings',
  svg(W, 610, 'Bearings and back bearings', o.join('\n')),
  'A compass with eight arrows labelled North, NE 045, E 090, SE 135, S 180, SW 225, W 270 and NW 315, and a diagram with points A and B where the bearing of B from A is 064 degrees and the back bearing of A from B is 244 degrees, both measured clockwise from a north line.',
  'Bearings are measured clockwise from north in three figures; the back bearing differs by 180°, so 064° and 244° are a pair.')];
