// IB AA 5.5: the notes' mini-example, dy/dx = 4x - 3 through (2, 5) gives y = 2x^2 - 3x + 3.
import { C, S, ibfig, t, line, dash, dot, halo, steps, ck, near, curve, frame, rect } from './_ib-aa-helpers.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-5-5';
const F = (x, c) => 2 * x * x - 3 * x + c, dF = (x) => 4 * x - 3;
for (const x of [-1, 0.4, 2, 3.3]) near((F(x + 1e-6, 0) - F(x - 1e-6, 0)) / 2e-6, dF(x), 1e-6); // anti-derivative check
const Cc = 5 - (2 * 4 - 3 * 2); ck(Cc, 3); ck(F(2, Cc), 5);
const g = frame({ ox: 150, oy: 480, sx: 80, sy: 30, xmin: -1, xmax: 3, ymin: -2, ymax: 12, lx: 1, ly: 2, gy: 2 });
const { X, Y } = g;
const o = [g.base];
const cv = (c, col, w, d) => curve((x) => F(x, c), -1, 3, X, Y, col, { w, step: 0.01, dashed: d });
o.push(g.clipped(cv(0, C.rockDark, 3, '9 7') + cv(6, C.rockDark, 3, '9 7') + cv(Cc, C.tealDark, 5)));
o.push(dot(X(2), Y(5), C.mustard, 9));
o.push(g.labels);
o.push(line(X(1.64), Y(4.3), X(2) - 8, Y(5) + 6, C.ink, 2), halo(X(1.6), Y(4.0), '(2, 5)', { size: 18, weight: 700, anchor: 'end' }));
o.push(`<line x1="70" y1="590" x2="110" y2="590" stroke="${C.tealDark}" stroke-width="5"/>` + t(120, 596, 'C = 3 (through (2, 5))', { size: 16 }) + `<line x1="340" y1="590" x2="380" y2="590" stroke="${C.rockDark}" stroke-width="3" stroke-dasharray="9 7"/>` + t(390, 596, 'other values of C', { size: 16 }));
o.push(steps(500, 120, 380, 'Find the curve', [
  ['dy/dx = 4x − 3, through (2, 5)', { size: 17 }],
  ['y = 2x² − 3x + C', { size: 17 }],
  ['5 = 8 − 6 + C, so C = 3', { size: 17 }],
  ['y = 2x² − 3x + 3', { size: 19, weight: 700, fill: C.rust }],
  ['The +C gives a whole family of', { size: 16, fill: C.muted }],
  ['curves; the point picks one.', { size: 16, fill: C.muted }],
], { size: 18 }).svg);
export const figures = [ibfig('01-family-of-curves', '## Boundary conditions: finding C',
  S(620, 'Anti-differentiation and the constant C', o.join('\n')),
  'Graph of the curve y = 2x² − 3x + 3 through the point (2, 5), with two dashed curves of the same shape for other values of C, beside the working that finds C = 3 from dy/dx = 4x − 3.',
  'dy/dx = 4x − 3 gives y = 2x² − 3x + C; the curve passes through (2, 5), so 5 = 8 − 6 + C and C = 3.')];
