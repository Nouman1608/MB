// Cambridge O Level Mathematics 4024 4.6 Angles: co-interior angles (2x + 10) and (3x - 5), x = 35 (notes example).
import { assert, C, svg, panel, t, line, wedge, pol, arrow, poly, W, fig, near, rad } from './_o-maths-helpers.mjs';
export const slug = 'cambridge-o-level-mathematics-4024-angles';
export const notesAfter = '## Method box: an angle chase';
export const needles = ['(2x + 10)', '(3x − 5)', 'x = 35'];

const x = 35, abc = 2 * x + 10, bcd = 3 * x - 5;
assert.equal(abc, 80); assert.equal(bcd, 100); assert.equal(abc + bcd, 180);
const B = [520, 200], L = 250;
// BC leaves B at math angle 180 + abc (down and slightly left)
const dirBC = 180 + abc; // 260
const Cc = [B[0] + L * Math.cos(rad(dirBC)), B[1] - L * Math.sin(rad(dirBC))];
const Aa = [B[0] - 360, B[1]], Dd = [Cc[0] - 360, Cc[1]];
// verify angles from coordinates
const ang = (P, Q, R) => { const a = [Q[0] - P[0], Q[1] - P[1]], b = [R[0] - P[0], R[1] - P[1]]; return (Math.acos((a[0] * b[0] + a[1] * b[1]) / (Math.hypot(...a) * Math.hypot(...b))) * 180) / Math.PI; };
assert.ok(near(ang(B, Aa, Cc), 80, 1e-6)); assert.ok(near(ang(Cc, B, Dd), 100, 1e-6));
const o = [];
const ext = 60;
o.push(line(Aa[0], Aa[1], B[0] + 70, B[1], C.ink, 4));
o.push(line(Dd[0], Dd[1], Cc[0] + 70, Cc[1], C.ink, 4));
const tx = B[0] - 150 * Math.cos(rad(dirBC)) * 0, ty = 0;
// transversal extended a little beyond B and C
const dBC = [Math.cos(rad(dirBC)), -Math.sin(rad(dirBC))];
o.push(line(B[0] - dBC[0] * 50, B[1] - dBC[1] * 50, Cc[0] + dBC[0] * 50, Cc[1] + dBC[1] * 50, C.tealDark, 4));
// parallel marks (double chevron arrow on each line)
for (const [px, py] of [[Aa[0] + 120, Aa[1]], [Dd[0] + 120, Dd[1]]]) o.push(`<path d="M${px},${py - 11} L${px + 14},${py} L${px},${py + 11} M${px + 14},${py - 11} L${px + 28},${py} L${px + 14},${py + 11}" fill="none" stroke="${C.ink}" stroke-width="3" stroke-linecap="round"/>`);
// angle ABC at B between direction to A (180) and BC (260)
o.push(wedge(B[0], B[1], 70, 180, dirBC, C.cream, C.olive));
// angle BCD at C between CD (180) and CB (dirBC - 180 = 80)
o.push(wedge(Cc[0], Cc[1], 70, 80, 180, C.tealLight, C.tealDark));
const m1 = pol(B[0], B[1], 105, (180 + dirBC) / 2), m2 = pol(Cc[0], Cc[1], 105, (80 + 180) / 2);
o.push(t(m1[0] - 10, m1[1] + 6, '(2x + 10)\u00b0', { size: 20, weight: 700, fill: C.olive, anchor: 'middle' }));
o.push(t(m2[0] - 10, m2[1] + 6, '(3x \u2212 5)\u00b0', { size: 20, weight: 700, fill: C.tealDark, anchor: 'middle' }));
o.push(t(B[0] + 14, B[1] - 14, 'B', { size: 22, weight: 700 }));
o.push(t(Cc[0] + 14, Cc[1] + 30, 'C', { size: 22, weight: 700 }));
o.push(t(Aa[0] - 26, Aa[1] + 8, 'A', { size: 22, weight: 700, anchor: 'middle' }));
o.push(t(Dd[0] - 26, Dd[1] + 8, 'D', { size: 22, weight: 700, anchor: 'middle' }));
o.push(panel(40, 520, 820, 150));
o.push(t(70, 565, 'Co-interior angles (same side of the transversal, between the lines) sum to 180\u00b0:', { size: 19, weight: 700 }));
o.push(t(70, 603, '(2x + 10) + (3x \u2212 5) = 180,   5x + 5 = 180,   x = 35', { size: 22 }));
o.push(t(70, 637, 'Angle ABC = 80\u00b0 and angle BCD = 100\u00b0', { size: 22, weight: 700, fill: C.olive }));
export const figures = [fig('01-co-interior-algebra', '## Angles in parallel lines',
  svg(W, 710, 'Co-interior angles with algebra', o.join('\n'), 'AB parallel to CD, with BC as the transversal'),
  'Two parallel lines AB and CD marked with arrowheads, cut by the transversal BC. Co-interior angle ABC is (2x + 10) degrees and angle BCD is (3x minus 5) degrees. Solving gives x equals 35, so the angles are 80 and 100 degrees.',
  'AB is parallel to CD, so the co-interior angles add to 180°: (2x + 10) + (3x − 5) = 180 gives x = 35, so ABC = 80° and BCD = 100°.')];
