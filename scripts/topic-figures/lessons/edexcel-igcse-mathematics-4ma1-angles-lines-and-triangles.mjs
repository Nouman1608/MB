// Edexcel IGCSE Mathematics A (4MA1) 4.1: exterior angle of a triangle (quick result: interior 52 and 71 give exterior 123).
import { assert, C, svg, t, line, poly, wedge, pol, W, fig } from './_edexcel-igcse-maths-4ma1-helpers.mjs';
export const slug = 'edexcel-igcse-mathematics-4ma1-angles-lines-and-triangles';

const deg = (rad) => (rad * 180) / Math.PI;
const angA = 52, angB = 71, angC = 180 - angA - angB;
const A = [200, 500], L = 320;
const B = [A[0] + L, A[1]];
const AC = (L * Math.sin((angB * Math.PI) / 180)) / Math.sin((angC * Math.PI) / 180);
const Cc = [A[0] + AC * Math.cos((angA * Math.PI) / 180), A[1] - AC * Math.sin((angA * Math.PI) / 180)];
// angle at B from coordinates: between B->A (pointing left) and B->C
const bc = [Cc[0] - B[0], Cc[1] - B[1]];
const ba=[A[0]-B[0],A[1]-B[1]];assert.ok(Math.abs(deg(Math.acos((ba[0]*bc[0]+ba[1]*bc[1])/(Math.hypot(...ba)*Math.hypot(...bc))))-angB)<1e-6);
const len = Math.hypot(bc[0], bc[1]);
const E = [Cc[0] + (bc[0] / len) * 140, Cc[1] + (bc[1] / len) * 140];
const dirE = deg(Math.atan2(-(E[1] - Cc[1]), E[0] - Cc[0]));
let dirCA = deg(Math.atan2(-(A[1] - Cc[1]), A[0] - Cc[0]));
if (dirCA < dirE) dirCA += 360;
const ext = (((dirCA - dirE) % 360) + 360) % 360;
assert.ok(Math.abs(ext - 123) < 1e-6, `exterior ${ext}`);
const o = [];
o.push(poly([A, B, Cc], '#ffffff', C.ink, 4));
o.push(line(Cc[0], Cc[1], E[0], E[1], C.ink, 4));
o.push(wedge(A[0], A[1], 62, 0, angA, C.tealLight, C.tealDark));
o.push(wedge(B[0], B[1], 62, 180 - angB, 180, C.tealLight, C.tealDark));
o.push(wedge(Cc[0], Cc[1], 70, dirE, dirCA, C.cream, C.olive));
o.push(t(A[0] + 80, A[1] - 14, '52°', { size: 20, weight: 700, fill: C.tealDark }));
o.push(t(B[0] - 120, B[1] - 14, '71°', { size: 20, weight: 700, fill: C.tealDark }));
const lp = pol(Cc[0], Cc[1], 110, (dirE + dirCA) / 2);
o.push(t(lp[0], lp[1] + 6, '123°', { size: 22, weight: 700, fill: C.olive, anchor: 'middle' }));
o.push(t(A[0] + 400, 220, 'Exterior angle', { size: 22, weight: 700 }));
o.push(t(A[0] + 400, 252, '= sum of the two interior', { size: 18 }));
o.push(t(A[0] + 400, 276, '   opposite angles', { size: 18 }));
o.push(t(A[0] + 400, 322, '52° + 71° = 123°', { size: 24, weight: 700, fill: C.olive }));
o.push(t(A[0] + 400, 362, 'Interior + exterior angle on a', { size: 16, fill: C.muted }));
o.push(t(A[0] + 400, 384, 'straight line = 180°', { size: 16, fill: C.muted }));
export const figures = [fig('01-exterior-angle-of-triangle', '## Triangle facts (4.1 C)',
  svg(W, 560, 'Exterior angle of a triangle', o.join('\n')),
  'A triangle with interior angles 52 degrees and 71 degrees at the base. One side is extended beyond the top vertex, and the exterior angle there is marked 123 degrees, equal to 52 plus 71.',
  'The exterior angle of a triangle equals the sum of the two interior opposite angles: 52° + 71° = 123°.')];
