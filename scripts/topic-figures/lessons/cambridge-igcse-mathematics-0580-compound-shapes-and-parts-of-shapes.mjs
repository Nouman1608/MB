// Cambridge IGCSE Mathematics 0580 5.4 compound shapes: the notes' frustum reminder (big cone r 6, h 8; top cone h 4 removed).
import { C, S, fig, t, poly, line, steps, ck, near, key, dist, along } from './_igcse-maths-cam-helpers.mjs';
export const slug = 'cambridge-igcse-mathematics-0580-compound-shapes-and-parts-of-shapes';
export const needles = ['84π cm³', '45π cm²'];
const R = 6, H = 8, h = 4, sf = h / H, r = R * sf;
ck(sf, 0.5); ck(r, 3); ck(Math.hypot(R, H), 10); ck(Math.hypot(r, h), 5);
ck((1 / 3) * R * R * H, 96); ck((1 / 3) * r * r * h, 12); ck(96 - 12, 84); ck(R * 10 - r * 5, 45);
const k = 22, cx = 210, yb = 370;
const A = [cx - R * k, yb], B = [cx + R * k, yb], Apex = [cx, yb - H * k];
const L = [cx - r * k, yb - h * k], Rr = [cx + r * k, yb - h * k]; // cut at height 4 above the base: removed cone has h = 4
near(dist(A, Apex) / k, 10, 1e-9); near(dist(L, Apex) / k, 5, 1e-9); near(dist(L, Rr) / k, 6, 1e-9);
const o = [];
o.push(poly([A, B, Rr, L], C.tealLight, C.ink, 4));
o.push(poly([L, Rr, Apex], C.cream, C.ink, 4));
o.push(line(cx, yb, B[0], yb, C.rust, 4)); o.push(line(cx, L[1], Rr[0], L[1], C.rust, 4));
o.push(`<circle cx="${cx}" cy="${yb}" r="4" fill="${C.ink}"/><circle cx="${cx}" cy="${L[1]}" r="4" fill="${C.ink}"/>`);
o.push(t(cx + R * k / 2, yb + 30, 'r = 6 cm', { size: 18, weight: 700, anchor: 'middle', fill: C.rust }));
o.push(t(cx + r * k / 2, L[1] + 28, 'r = 3 cm', { size: 18, weight: 700, anchor: 'middle', fill: C.rust }));
const dim = (x, y1, y2, s) => line(x, y1, x, y2, C.ink, 2.5) + line(x - 6, y1, x + 6, y1, C.ink, 2.5) + line(x - 6, y2, x + 6, y2, C.ink, 2.5) + t(x + 12, (y1 + y2) / 2 + 6, s, { size: 18, weight: 700 });
o.push(dim(cx + R * k + 36, Apex[1], yb, '8 cm'));
o.push(dim(cx + r * k + 40, Apex[1], L[1], '4 cm'));
o.push(along(Apex, Rr, 'slant 5', 20, [cx - 40, yb], { fill: C.olive }));
o.push(along(Apex, A, 'big cone: slant 10', 20, [cx + 40, yb], { fill: C.olive }));
o.push(key(40, 108, [[C.tealLight, 'frustum'], [C.cream, 'small cone removed']], { size: 17 }));
o.push(steps(480, 150, 390, 'Big cone − small cone', [
  'Big cone: r = 6, h = 8, slant 10', 'Scale factor ½: r = 3, h = 4, slant 5', ['Volume', { weight: 700 }], '(1/3)π(36)(8) − (1/3)π(9)(4)', ['= 96π − 12π = 84π cm³', { weight: 700, fill: C.rust }],
  ['Curved surface', { weight: 700 }], 'π(6)(10) − π(3)(5)', ['= 45π cm²', { weight: 700, fill: C.rust }],
], { size: 18 }).svg);
export const figures = [fig('01-frustum-cone-difference', '## The frustum (Extended)',
  S(470, 'Volume and curved area of a frustum', o.join('\n')),
  'Side view of a cone of base radius 6 centimetres, height 8 centimetres and slant height 10 centimetres, with a small cone of height 4 centimetres, radius 3 centimetres and slant height 5 centimetres cut off the top. The remaining frustum has volume 96 pi minus 12 pi, which is 84 pi cubic centimetres, and curved area 45 pi square centimetres.',
  'Frustum made by removing the top cone (h = 4 cm, r = 3 cm) from a cone with r = 6 cm and h = 8 cm: volume 96π − 12π = 84π cm³, curved surface 45π cm².')];
