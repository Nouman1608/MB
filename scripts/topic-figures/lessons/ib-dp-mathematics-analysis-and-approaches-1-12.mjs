// IB AA 1.12 complex numbers: z = -6 + 8i on an Argand diagram (the notes' table example), equal axes.
import { C, S, ibfig, t, line, dash, dot, halo, panel, ck, near, ok, frame, arc, pol, deg } from './_ib-aa-c1.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-1-12';
const a = -6, b = 8;
const mod = Math.hypot(a, b), arg = Math.atan2(b, a), alpha = Math.atan(Math.abs(b) / Math.abs(a));
ck(mod, 10); near(arg, 2.21, 0.005); near(arg, Math.PI - Math.atan(4 / 3), 1e-12); near(alpha, Math.atan(4 / 3), 1e-12);
const u = 20;
const g = frame({ ox: 280, oy: 330, sx: u, sy: u, xmin: -11, xmax: 11, ymin: -11, ymax: 11, lx: 2, ly: 2, gx: 1, gy: 1, xl: 'Re', yl: 'Im' });
const { X, Y } = g;
const o = [g.base];
// |z| = 10 circle (dashed), reflection guide, segments to z and z*
o.push(`<circle cx="${X(0)}" cy="${Y(0)}" r="${10 * u}" fill="none" stroke="${C.tealDark}" stroke-width="2.5" stroke-dasharray="7 6"/>`);
o.push(dash(X(a), Y(b), X(a), Y(-b), C.muted, 2.5));
o.push(line(X(0), Y(0), X(a), Y(b), C.rust, 4), line(X(0), Y(0), X(a), Y(-b), C.blue, 4));
// arg arc from 0 to arg, radius 6.5 units; alpha arc from arg to pi, radius 3 units
const d = deg(arg), R1 = 6.5 * u, R2 = 3 * u;
o.push(arc(X(0), Y(0), R1, 0, d, C.rust, 3.5), arc(X(0), Y(0), R2, d, 180, C.olive, 3.5));
o.push(dot(X(a), Y(b), C.mustard, 8), dot(X(a), Y(-b), C.mustard, 8));
o.push(g.labels);
const pa = pol(X(0), Y(0), R1 + 20, d / 2);
o.push(halo(pa[0] - 4, pa[1] - 6, 'arg z', { size: 18, weight: 700, fill: C.rust, anchor: 'start' }));
const pl = pol(X(0), Y(0), R2 + 22, (d + 180) / 2);
o.push(halo(pl[0], pl[1] + 6, 'α', { size: 20, weight: 700, fill: C.olive, anchor: 'middle' }));
o.push(halo(X(-4.25), Y(7.4), '|z| = 10', { size: 17, weight: 700, fill: C.rust }));
o.push(halo(X(a) - 20, Y(b) - 14, 'z', { size: 21, weight: 700, anchor: 'end' }));
o.push(halo(X(a) - 20, Y(-b) + 26, 'z*', { size: 21, weight: 700, anchor: 'end' }));
const px = 560;
o.push(panel(px, 120, 320, 390, '#ffffff'));
o.push(t(px + 20, 152, 'z = −6 + 8i', { size: 20, weight: 700, fill: C.tealDark }));
['Re z = −6, Im z = 8', 'z* = −6 − 8i', '|z| = √(36 + 64) = 10', 'tan α = 8/6 = 4/3', 'arg z = π − arctan(4/3) ≈ 2.21'].forEach((s, i) => o.push(t(px + 20, 192 + i * 36, s, { size: 17 })));
o.push(t(px + 20, 388, 'z* is the reflection of z in the real axis.', { size: 16, weight: 700 }));
o.push(t(px + 20, 414, 'Same scale on both axes, so', { size: 16, fill: C.muted }), t(px + 20, 434, 'the angles are drawn true.', { size: 16, fill: C.muted }));
o.push(`<circle cx="${px + 28}" cy="470" r="8" fill="${C.mustard}" stroke="${C.ink}" stroke-width="2"/>`, t(px + 46, 476, 'z and its conjugate z*', { size: 16 }));
export const figures = [ibfig('01-argand-diagram', '## The complex plane',
  S(590, 'z = −6 + 8i on the complex plane', o.join('\n')),
  'Argand diagram with equal scales showing z = −6 + 8i in the second quadrant and its conjugate z* = −6 − 8i as its reflection in the real axis. A dashed circle of radius 10 passes through both points, and arcs mark arg z ≈ 2.21 and the reference angle α.',
  'z = −6 + 8i has |z| = 10 and arg z = π − arctan(4/3) ≈ 2.21; z* = −6 − 8i is its reflection in the real axis.')];
