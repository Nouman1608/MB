// Cambridge IGCSE Mathematics 0580 surface area and volume: the notes' cone worked reminder (r = 5, h = 12, l = 13).
import { C, S, fig, t, poly, line, rightMark, halo, steps, ck, along } from './_igcse-maths-cam-helpers.mjs';
export const slug = 'igcse-mathematics-0580-surface-area-and-volume';
export const needles = ['r = 5', 'h = 12', '13'];
const r = 5, h = 12, l = Math.sqrt(r * r + h * h); ck(l, 13);
ck((1 / 3) * 25 * 12, 100); ck(5 * 13, 65); ck(65 + 25, 90);
const k = 24, bx = 120, by = 400; // base centre-left origin
const Ap = [bx, by - h * k], Bc = [bx, by], Rt = [bx + r * k, by];
const o = [];
o.push(poly([Ap, Bc, Rt], C.tealLight, C.tealDark, 4));
o.push(rightMark(Bc, Ap, Rt, 18));
o.push(line(Ap[0], Ap[1], Bc[0], Bc[1], C.ink, 3));
o.push(halo(bx - 14, (by + Ap[1]) / 2 + 6, 'h = 12', { size: 18, weight: 700, anchor: 'end', fill: C.ink }));
o.push(halo((bx + Rt[0]) / 2, by + 28, 'r = 5', { size: 18, weight: 700, anchor: 'middle', fill: C.olive }));
o.push(along(Ap, Rt, 'l = 13', 20, Bc, { fill: C.rust, size: 18 }));
o.push(steps(310, 130, 560, 'Cone: r = 5 cm, h = 12 cm', [
  ['l = √(25 + 144) = 13 cm', { fill: C.rust, weight: 700 }],
  ['V = (1/3)π × 25 × 12 = 100π cm³', {}],
  ['Curved area = π × 5 × 13 = 65π cm²', {}],
  ['Total = 65π + 25π = 90π cm²', { weight: 700 }],
  ['Volume uses h; curved area uses l.', { size: 17, fill: C.muted }],
], { size: 20 }).svg);
export const figures = [fig('01-cone-slant-height', '## Cones',
  S(450, 'Height or slant height?', o.join('\n')),
  'A right-angled triangle with vertical height 12, base radius 5 and slant height 13 for a cone, beside the working: slant height 13 cm, volume 100 pi cm cubed, curved area 65 pi cm squared and total area 90 pi cm squared.',
  'Cone with r = 5 cm and h = 12 cm: l = 13 cm, V = 100π cm³, curved area 65π cm², total 90π cm².')];
