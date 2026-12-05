// Cambridge IGCSE Mathematics 0580 2.2 algebraic manipulation: completing the square 2x^2 + 8x + 1 (notes example).
import { C, S, fig, t, curve, plane, clip, dot, halo, ck, steps } from './_igcse-maths-cam-helpers.mjs';
export const slug = 'cambridge-igcse-mathematics-0580-algebraic-manipulation';
export const needles = ['2x² + 8x + 1', '2(x + 2)² − 7'];
// nudge tick labels that a curve would otherwise run through (edits keyed 'text|anchor')
const relabel = (lab, edits) => lab.replace(/<text x="([^"]+)" y="([^"]+)"([^>]*?)text-anchor="([^"]+)"([^>]*)>([^<]*)<[/]text>/g, (m, x, y, pre, anc, post, c) => { const e = edits[c + '|' + anc]; return e ? `<text x="${+x + (e.dx || 0)}" y="${+y + (e.dy || 0)}"${pre}text-anchor="${e.anchor || anc}"${post}>${c}</text>` : m; });
const f = (x) => 2 * x * x + 8 * x + 1;
for (const x of [-3, -2, 0, 1.5, 4]) ck(f(x), 2 * (x + 2) ** 2 - 7, 'completed square');
ck(f(-2), -7);
const b = [];
b.push(steps(30, 110, 430, 'Completing the square', [
  '2x² + 8x + 1',
  ['= 2(x² + 4x) + 1', { fill: C.muted }],
  ['= 2[(x + 2)² − 4] + 1', { fill: C.muted }],
  ['= 2(x + 2)² − 7', { weight: 700, fill: C.rust }],
  ['a = 2, p = 2, q = −7', { size: 18 }],
  ['a > 0, so the least value is q = −7,', { size: 18 }],
  ['reached at x = −p = −2.', { size: 18 }],
], { size: 22 }).svg);
const g = plane({ ox: 680, oy: 390, sx: 36, sy: 12, xmin: -5, xmax: 2, ymin: -12, ymax: 20, lx: 1, ly: 4, gx: 1, gy: 4 });
b.push(g.svg);
b.push(clip(g.X(-5), g.Y(20), 7 * 36, 32 * 12, curve(f, -5, 2, g.X, g.Y, C.rust, { step: 0.02 })));
b.push(dot(g.X(-2), g.Y(-7), C.mustard, 9));
b.push(relabel(g.lab, { '−4|middle': { dx: -14 }, '−4|end': { dx: 20, anchor: 'start' }, '0|end': { dx: 22, anchor: 'start' } }));
b.push(`<line x1="${g.X(-2)}" y1="${g.Y(-7) + 12}" x2="${g.X(-2)}" y2="${g.Y(-8.6)}" stroke="#1e2a44" stroke-width="2"/>`);
b.push(halo(g.X(-2.55), g.Y(-10) + 6, 'minimum (−2, −7)', { size: 17, weight: 700, anchor: 'middle' }));
b.push(t(g.X(-5) + 4, g.Y(20) - 30, 'y = 2x² + 8x + 1', { size: 18, weight: 700, fill: C.rust }));
export const figures = [fig('01-completing-square-minimum', '## Completing the square (Extended)',
  S(580, 'Completing the square', b.join('\n')),
  'Working that turns 2x squared plus 8x plus 1 into 2 times (x plus 2) squared minus 7, beside a U-shaped graph whose lowest point is marked at x equal to minus 2, y equal to minus 7.',
  'Completing the square: 2x² + 8x + 1 = 2(x + 2)² − 7, so the least value is −7, reached at x = −2.')];
