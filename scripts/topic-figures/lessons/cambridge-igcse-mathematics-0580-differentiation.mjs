// Cambridge IGCSE Mathematics 0580 differentiation: the notes' worked recall y = 2x^3 + 3x^2 - 12x.
import { C, S, fig, t, plane, curve, dot, halo, steps, ck, clip } from './_igcse-maths-cam-helpers.mjs';
export const slug = 'cambridge-igcse-mathematics-0580-differentiation';
export const needles = ['2x³ + 3x² − 12x', '(−2, 20)'];
// nudge tick labels that a curve would otherwise run through (edits keyed 'text|anchor')
const relabel = (lab, edits) => lab.replace(/<text x="([^"]+)" y="([^"]+)"([^>]*?)text-anchor="([^"]+)"([^>]*)>([^<]*)<[/]text>/g, (m, x, y, pre, anc, post, c) => { const e = edits[c + '|' + anc]; return e ? `<text x="${+x + (e.dx || 0)}" y="${+y + (e.dy || 0)}"${pre}text-anchor="${e.anchor || anc}"${post}>${c}</text>` : m; });
const f = (x) => 2 * x ** 3 + 3 * x ** 2 - 12 * x, d1 = (x) => 6 * x * x + 6 * x - 12, d2 = (x) => 12 * x + 6;
ck(d1(-2), 0); ck(d1(1), 0); ck(f(-2), 20); ck(f(1), -7); ck(d2(-2), -18); ck(d2(1), 18);
// numeric derivative agrees with 6x^2+6x-12
for (const x of [-3, -0.5, 0.7, 1.9]) { const h = 1e-6; if (Math.abs((f(x + h) - f(x - h)) / (2 * h) - d1(x)) > 1e-4) throw new Error('derivative'); }
const g = plane({ ox: 280, oy: 330, sx: 46, sy: 8.5, xmin: -3.4, xmax: 2.2, ymin: -10, ymax: 25, lx: 1, ly: 10, gx: 1, gy: 5, size: 15 });
const X = g.X, Y = g.Y;
const o = [g.svg];
o.push(clip(X(-3.4), Y(25), 5.6 * 46, 35 * 8.5, curve(f, -3.4, 2.2, X, Y, C.rust, { step: 0.01 })));
o.push(dot(X(-2), Y(20), C.mustard, 8), dot(X(1), Y(-7), C.mustard, 8));
o.push(relabel(g.lab, { '−3|middle': { dx: 10 }, '10|end': { dx: 20, anchor: 'start' } }));
o.push(halo(X(-2) - 14, Y(20) - 4, 'maximum (−2, 20)', { size: 17, weight: 700, anchor: 'end' }));
o.push(halo(X(1) + 12, Y(-7) + 26, 'minimum (1, −7)', { size: 17, weight: 700, anchor: 'start' }));
o.push(halo(X(-3.4) + 6, Y(25) - 12, 'y = 2x³ + 3x² − 12x', { size: 17, weight: 700, fill: C.rust, anchor: 'start' }));
o.push(steps(500, 110, 370, 'Stationary points', [
  'dy/dx = 6x² + 6x − 12', '= 6(x + 2)(x − 1)', ['x = −2: y = 20 → (−2, 20)', {}], ['x = 1: y = −7 → (1, −7)', {}],
  'd²y/dx² = 12x + 6', ['x = −2: −18 &lt; 0, maximum', { weight: 700, fill: C.rust }], ['x = 1: 18 > 0, minimum', { weight: 700, fill: C.rust }],
], { size: 19 }).svg);
export const figures = [fig('01-stationary-points-cubic', '## Stationary (turning) points',
  S(470, 'Stationary points of a cubic', o.join('\n')),
  'Graph of y equals 2x cubed plus 3x squared minus 12x with a maximum marked at (−2, 20) and a minimum marked at (1, −7), beside the working: dy/dx = 6(x + 2)(x − 1), d2y/dx2 = 12x + 6, which is −18 at x = −2 and 18 at x = 1.',
  'y = 2x³ + 3x² − 12x: dy/dx = 0 at x = −2 and x = 1; the second derivative 12x + 6 gives a maximum at (−2, 20) and a minimum at (1, −7).')];
