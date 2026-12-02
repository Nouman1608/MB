// Figure for Edexcel IAL Maths YMA01 P3, Numerical methods: the notes' worked mini example, x = sqrt(x + 3) from x0 = 2 (staircase).
import { C, W, fig, eq, t, arrow, line, dot, curve, clip, dash, halo, poly, pw } from './_edexcel-a-maths-helpers.mjs';
export const slug = 'edexcel-a-level-mathematics-yma01-p3-numerical-methods';

function staircase() {
  const g = (x) => Math.sqrt(x + 3);
  const xs = [2];
  for (let i = 0; i < 3; i++) xs.push(g(xs[i]));
  eq(+xs[1].toFixed(4), 2.2361); eq(+xs[2].toFixed(4), 2.2882); eq(+xs[3].toFixed(4), 2.2996);
  const alpha = (1 + Math.sqrt(13)) / 2;
  eq(+alpha.toFixed(4), 2.3028);
  eq(alpha * alpha - alpha - 3, 0);
  const lo = 1.98, hi = 2.32, S = 1400;
  const x0 = 100, yb = 640;
  const X = (x) => x0 + (x - lo) * S, Y = (y) => yb - (y - lo) * S;
  const o = [];
  o.push(arrow(X(lo) - 20, Y(lo), X(hi) + 20, Y(lo), { w: 3 }));
  o.push(arrow(X(lo), Y(lo) + 20, X(lo), Y(hi) - 20, { w: 3 }));
  o.push(t(X(hi) + 20, Y(lo) + 34, 'x', { size: 22, weight: 700, anchor: 'end' }));
  o.push(t(X(lo) + 14, Y(hi) - 14, 'y', { size: 22, weight: 700 }));
  o.push(clip(X(lo), Y(hi), (hi - lo) * S, (hi - lo) * S, line(X(lo), Y(lo), X(hi), Y(hi), C.tealDark, 3.5) + curve(g, lo, hi, X, Y, C.rust, { w: 4, step: 0.002 })));
  // staircase
  let pts = [[X(xs[0]), Y(lo)]];
  for (let i = 0; i < 3; i++) { pts.push([X(xs[i]), Y(xs[i + 1])]); pts.push([X(xs[i + 1]), Y(xs[i + 1])]); }
  o.push(`<path d="M${pts.map((p) => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join('L')}" fill="none" stroke="${C.ink}" stroke-width="2.5" stroke-dasharray="7 5"/>`);
  for (let i = 0; i < 4; i++) o.push(dot(X(xs[i]), Y(xs[i]), i === 0 ? C.mustard : C.cream, 8));
  o.push(halo(X(xs[0]), Y(lo) + 34, 'x₀ = 2', { size: 19, weight: 700, anchor: 'middle' }));
  o.push(halo(X(xs[1]) + 4, Y(xs[1]) + 34, 'x₁', { size: 19, weight: 700, anchor: 'middle' }));
  o.push(halo(X(xs[2]) - 6, Y(xs[2]) + 34, 'x₂', { size: 19, weight: 700, anchor: 'middle' }));
  // labels for curves
  o.push(t(X(2.06), Y(g(2.06)) - 56, pw('y = √(x + 3)'), { size: 20, weight: 700, fill: C.rust }));
  o.push(t(X(2.2), Y(2.2) + 72, 'y = x', { size: 20, weight: 700, fill: C.tealDark }));
  // right column
  const cx = 620;
  o.push(t(cx, 190, pw('x² − x − 3 = 0 as x = √(x + 3)').replace('x² ', 'x² '), { size: 20, weight: 700 }));
  o.push(t(cx, 232, 'with x₀ = 2:', { size: 19 }));
  o.push(t(cx, 270, 'x₁ = √5 = 2.2361', { size: 19 }));
  o.push(t(cx, 304, 'x₂ = 2.2882', { size: 19 }));
  o.push(t(cx, 338, 'x₃ = 2.2996', { size: 19 }));
  o.push(t(cx, 396, 'The values increase towards', { size: 19, weight: 700, fill: C.tealDark }));
  o.push(t(cx, 426, 'the positive root', { size: 19, weight: 700, fill: C.tealDark }));
  o.push(t(cx, 456, '(1 + √13)/2 = 2.3028:', { size: 19, weight: 700, fill: C.tealDark }));
  o.push(t(cx, 486, 'a staircase pattern.', { size: 19, weight: 700, fill: C.tealDark }));
  return fig(720, 'A staircase iteration', o.join('\n'), 'Zoomed in near the root: both axes start at 1.98 and use equal scales');
}

export const figures = [
  { name: '01-staircase-iteration', after: '## Iteration: xₙ₊₁ = g(xₙ)', svg: staircase(),
    alt: 'The graphs of y = √(x + 3) and y = x near their meeting point, with the iteration x₀ = 2, x₁ = 2.2361, x₂ = 2.2882, x₃ = 2.2996 drawn as a staircase from one side towards the root (1 + √13)/2 = 2.3028.',
    caption: 'Iterating x = √(x + 3) from x₀ = 2 gives a staircase towards the positive root of x² − x − 3 = 0, which is 2.3028.' },
];
