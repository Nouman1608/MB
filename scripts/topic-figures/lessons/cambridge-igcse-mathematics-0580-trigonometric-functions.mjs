// Cambridge IGCSE Mathematics 0580 trigonometric functions: the notes' calculator reminder 8cos x - 3 = 2cos x + 2.
import { C, S, fig, t, plane, line, dot, halo, steps, ck, near, curve, clip, deg } from './_igcse-maths-cam-helpers.mjs';
export const slug = 'cambridge-igcse-mathematics-0580-trigonometric-functions';
export const needles = ['8 cos x − 3 = 2 cos x + 2', '33.6', '326.4'];
// nudge tick labels that a curve would otherwise run through (edits keyed 'text|anchor')
const relabel = (lab, edits) => lab.replace(/<text x="([^"]+)" y="([^"]+)"([^>]*?)text-anchor="([^"]+)"([^>]*)>([^<]*)<[/]text>/g, (m, x, y, pre, anc, post, c) => { const e = edits[c + '|' + anc]; return e ? `<text x="${+x + (e.dx || 0)}" y="${+y + (e.dy || 0)}"${pre}text-anchor="${e.anchor || anc}"${post}>${c}</text>` : m; });
const cv = 5 / 6; ck(8 * cv - 3, 2 * cv + 2);
const a = deg(Math.acos(cv)); near(a, 33.557, 1e-3); const b = 360 - a; near(a, 33.6, 0.05); near(b, 326.4, 0.05);
const g = plane({ ox: 70, oy: 250, sx: 1.55, sy: 110, xmin: 0, xmax: 360, ymin: -1.2, ymax: 1.2, lx: 90, ly: 1, gx: 90, gy: 0.5, size: 15, xl: 'x°', xdy: 24 });
const X = g.X, Y = g.Y;
const o = [g.svg];
o.push(line(X(0), Y(cv), X(360), Y(cv), C.tealDark, 3));
o.push(curve((x) => Math.cos(x * Math.PI / 180), 0, 360, X, Y, C.rust, { step: 1, w: 4 }));
o.push(relabel(g.lab, { '90|middle': { dx: -16 }, '270|middle': { dx: 20 } }));
o.push(dot(X(a), Y(cv), C.mustard, 8), dot(X(b), Y(cv), C.mustard, 8));
o.push(halo(X(a) + 12, Y(cv) - 18, '33.6°', { size: 17, weight: 700, anchor: 'start' }));
o.push(halo(X(b) - 12, Y(cv) - 18, '326.4°', { size: 17, weight: 700, anchor: 'end' }));
o.push(halo(X(180), Y(cv) - 14, 'y = 0.8333…', { size: 16, weight: 700, anchor: 'middle', fill: C.tealDark }));
o.push(halo(X(180), Y(-0.45), 'y = cos x', { size: 17, weight: 700, anchor: 'middle', fill: C.rust }));
o.push(steps(40, 405, 820, 'Calculator: 8 cos x − 3 = 2 cos x + 2', [
  ['6 cos x = 5, so cos x = 0.8333…, α = 33.557…°, x = 33.6° or 326.4°', { weight: 700, fill: C.rust, size: 19 }],
], { size: 19 }).svg);
export const figures = [fig('01-cos-equation', '## Solving equations: the full method',
  S(530, 'Solving 8 cos x − 3 = 2 cos x + 2', o.join('\n')),
  'The graph of y = cos x for 0 to 360 degrees with the horizontal line y = 0.8333 cutting the curve at x = 33.6 degrees and x = 326.4 degrees.',
  'cos x = 0.8333… meets the cosine curve at x = 33.6° and x = 326.4°.')];
