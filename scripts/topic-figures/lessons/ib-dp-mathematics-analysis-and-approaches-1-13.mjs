// IB AA 1.13 polar/Euler form: rotating 5 - i by pi/3 anticlockwise (notes' model calculation), equal axes.
import { C, S, ibfig, t, line, dash, dot, halo, panel, ck, near, ok, frame, arc, pol, deg } from './_ib-aa-c1.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-1-13';
const z = [5, -1], th = Math.PI / 3, cs = [Math.cos(th), Math.sin(th)];
ck(cs[0], 0.5); near(cs[1], Math.sqrt(3) / 2, 1e-12);
const w = [z[0] * cs[0] - z[1] * cs[1], z[0] * cs[1] + z[1] * cs[0]]; // (5 - i)(1/2 + (sqrt3/2) i)
near(w[0], 5 / 2 + Math.sqrt(3) / 2, 1e-12); near(w[1], (5 * Math.sqrt(3)) / 2 - 1 / 2, 1e-12);
near(Math.hypot(...z), Math.sqrt(26), 1e-12); near(Math.hypot(...w), Math.sqrt(26), 1e-12);
const az = Math.atan2(z[1], z[0]), aw = Math.atan2(w[1], w[0]); near(aw - az, th, 1e-12);
const u = 50;
const g = frame({ ox: 160, oy: 415, sx: u, sy: u, xmin: -2, xmax: 7, ymin: -2, ymax: 6, lx: 1, ly: 1, xl: 'Re', yl: 'Im' });
const { X, Y } = g;
const o = [g.base];
const r = Math.sqrt(26) * u, dz = deg(az), dw = deg(aw);
// circle arc through z and w: the path of the rotation
o.push(g.clipped(arc(X(0), Y(0), r, dz, dw, C.tealDark, 3.5)));
o.push(line(X(0), Y(0), X(z[0]), Y(z[1]), C.blue, 4), line(X(0), Y(0), X(w[0]), Y(w[1]), C.rust, 4));
// angle pi/3 at origin between the two rays
o.push(arc(X(0), Y(0), 2 * u, dz, dw, C.olive, 3.5));
o.push(dot(X(z[0]), Y(z[1]), C.mustard, 8), dot(X(w[0]), Y(w[1]), C.mustard, 8));
o.push(g.labels);
const pm = pol(X(0), Y(0), 2 * u + 26, (dz + dw) / 2);
o.push(halo(pm[0] - 4, pm[1] + 6, 'π/3', { size: 19, weight: 700, fill: C.olive, anchor: 'start' }));
o.push(halo(X(z[0]) + 14, Y(z[1]) + 22, 'z = 5 − i', { size: 18, weight: 700, fill: C.blue, anchor: 'start' }));
o.push(halo(X(w[0]) + 14, Y(w[1]) - 12, 'w = z cis(π/3)', { size: 18, weight: 700, fill: C.rust, anchor: 'start' }));
const px = 560;
o.push(panel(px, 120, 320, 390, '#ffffff'));
o.push(t(px + 20, 152, 'Rotate 5 − i by π/3', { size: 19, weight: 700, fill: C.tealDark }));
['cis(π/3) = 1/2 + (√3/2)i', 'w = (5 − i)(1/2 + (√3/2)i)', 'w = (5/2 + √3/2)', '      + ((5√3)/2 − 1/2)i', '|z| = |w| = √26'].forEach((s, i) => o.push(t(px + 20, 192 + i * 36, s, { size: 17, weight: i === 4 ? 700 : 400 })));
o.push(t(px + 20, 392, 'The modulus stays √26;', { size: 16 }), t(px + 20, 414, 'only the direction changes.', { size: 16 }));
o.push(`<line x1="${px + 20}" y1="450" x2="${px + 54}" y2="450" stroke="${C.tealDark}" stroke-width="3.5"/>`, t(px + 64, 456, 'path of the rotation', { size: 16 }));
o.push(`<line x1="${px + 20}" y1="480" x2="${px + 54}" y2="480" stroke="${C.olive}" stroke-width="3.5"/>`, t(px + 64, 486, 'angle π/3', { size: 16 }));
export const figures = [ibfig('01-rotation-by-cis', '## Geometric interpretation',
  S(580, 'Multiplying by cis(π/3) rotates by π/3', o.join('\n')),
  'Argand diagram on equal axes showing z = 5 − i and w = z cis(π/3). Both points lie on a circle about the origin of radius √26, and the angle between the two lines from the origin is π/3.',
  'Rotating 5 − i by π/3 anticlockwise about the origin: w = (5/2 + √3/2) + ((5√3)/2 − 1/2)i, and the modulus stays √26.')];
