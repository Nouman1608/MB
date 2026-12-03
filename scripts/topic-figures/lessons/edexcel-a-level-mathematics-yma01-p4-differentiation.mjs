// Figure for Edexcel IAL Maths YMA01 P4, Differentiation: the notes' parametric example x = 3t^2, y = 2t^3 at t = 2.
import { C, W, fig, eq, t, arrow, line, dot, curve, clip, dash, halo, pw } from './_edexcel-a-maths-helpers.mjs';
export const slug = 'edexcel-a-level-mathematics-yma01-p4-differentiation';

function parametric() {
  const px = (tt) => 3 * tt * tt, py = (tt) => 2 * tt ** 3;
  const m = (tt) => (6 * tt * tt) / (6 * tt);
  eq(m(2), 2); eq(px(2), 12); eq(py(2), 16);
  eq(m(1.5), 1.5);
  const S = 14, x0 = 90, y0 = 400;
  const X = (x) => x0 + x * S, Y = (y) => y0 - y * S;
  const o = [];
  o.push(arrow(X(-1), Y(0), X(16.5), Y(0), { w: 3 }));
  o.push(arrow(X(0), Y(-21.5), X(0), Y(21.5), { w: 3 }));
  o.push(t(X(16.5), Y(0) + 32, 'x', { size: 22, weight: 700, anchor: 'end' }));
  o.push(t(X(0) + 14, Y(21.5) + 8, 'y', { size: 22, weight: 700 }));
  // curve by parameter
  let d = '';
  for (let tt = -2.1; tt <= 2.1 + 1e-9; tt += 0.01) d += (d ? 'L' : 'M') + X(px(tt)).toFixed(1) + ',' + Y(py(tt)).toFixed(1);
  o.push(`<path d="${d}" fill="none" stroke="${C.rust}" stroke-width="4.5" stroke-linejoin="round"/>`);
  // tangent of gradient 2 through (12, 16)
  const tg = (x) => 16 + 2 * (x - 12);
  o.push(line(X(7), Y(tg(7)), X(14.5), Y(tg(14.5)), C.tealDark, 3.5));
  o.push(dot(X(12), Y(16), C.mustard, 10));
  o.push(halo(X(12) - 16, Y(16) - 16, '(12, 16)', { size: 20, weight: 700, anchor: 'end' }));
  o.push(t(560, 190, pw('x = 3t^2, y = 2t^3'), { size: 22, weight: 700 }));
  o.push(t(560, 244, 'dy/dx = (dy/dt) ÷ (dx/dt)', { size: 19 }));
  o.push(t(560, 280, '= 6t² ÷ 6t = t', { size: 19 }));
  o.push(t(560, 340, 'At t = 2:', { size: 19, weight: 700, fill: C.tealDark }));
  o.push(t(560, 372, 'gradient = 2,', { size: 19, weight: 700, fill: C.tealDark }));
  o.push(t(560, 404, 'point (12, 16).', { size: 19, weight: 700, fill: C.tealDark }));
  o.push(line(560, 470, 596, 470, C.rust, 4)); o.push(t(608, 477, 'the curve', { size: 18 }));
  o.push(line(560, 506, 596, 506, C.tealDark, 4)); o.push(t(608, 513, 'tangent at t = 2', { size: 18 }));
  o.push(t(560, 566, 'Equal scales on both axes.', { size: 16, fill: C.muted }));
  return fig(720, 'Parametric differentiation', o.join('\n'));
}

export const figures = [
  { name: '01-parametric-gradient', after: '## Parametric differentiation', svg: parametric(),
    alt: 'The curve x = 3t², y = 2t³ with its tangent at t = 2, the point (12, 16), where the gradient dy/dx = t equals 2, drawn to equal scales.',
    caption: 'For x = 3t², y = 2t³, dy/dx = (6t²) ÷ (6t) = t, so at t = 2 the gradient is 2 and the point is (12, 16).' },
];
