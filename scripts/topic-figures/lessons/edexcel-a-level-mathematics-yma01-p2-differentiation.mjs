// Figure for Edexcel IAL Maths YMA01 P2, Differentiation: the notes' y = 8x + 2/x, whose maximum lies below its minimum.
import { C, W, fig, eq, t, arrow, line, dot, curve, clip, dash, halo } from './_edexcel-a-maths-helpers.mjs';
export const slug = 'edexcel-a-level-mathematics-yma01-p2-differentiation';

function maxBelowMin() {
  const f = (x) => 8 * x + 2 / x;
  const d1 = (x) => 8 - 2 / (x * x), d2 = (x) => 4 / (x * x * x);
  eq(d1(0.5), 0); eq(d1(-0.5), 0);
  eq(f(0.5), 8); eq(f(-0.5), -8);
  if (!(d2(0.5) > 0 && d2(-0.5) < 0)) throw new Error('nature');
  const x0 = 450, y0 = 340, sx = 200, sy = 11;
  const X = (x) => x0 + x * sx, Y = (y) => y0 - y * sy;
  const o = [];
  o.push(arrow(X(-2.1), Y(0), X(2.1), Y(0), { w: 3 }));
  o.push(dash(X(0), Y(21.5), X(0), Y(-21.5), C.muted, 2.5));
  o.push(t(X(2.1), Y(0) + 30, 'x', { size: 22, weight: 700, anchor: 'end' }));
  o.push(t(X(0) + 12, Y(21.5) + 4, 'asymptote x = 0', { size: 17, fill: C.muted }));
  o.push(clip(60, 110, 780, 460, curve(f, 0.085, 2.1, X, Y, C.rust, { step: 0.005 }) + curve(f, -2.1, -0.085, X, Y, C.rust, { step: 0.005 })));
  o.push(dot(X(0.5), Y(8), C.mustard, 10), dot(X(-0.5), Y(-8), C.mustard, 10));
  o.push(t(X(0.5) + 18, Y(8) + 44, '(½, 8)  minimum', { size: 20, weight: 700 }));
  o.push(t(X(-0.5) - 18, Y(-8) - 36, '(−½, −8)  maximum', { size: 20, weight: 700, anchor: 'end' }));
  o.push(t(60, 628, 'For y = 8x + 2/x the local maximum (−½, −8) lies below', { size: 20 }));
  o.push(t(60, 660, 'the local minimum (½, 8): a maximum is not always the highest point.', { size: 20, weight: 700, fill: C.tealDark }));
  return fig(700, 'A maximum below a minimum', o.join('\n'));
}

export const figures = [
  { name: '01-maximum-below-minimum', after: '## Classifying stationary points', svg: maxBelowMin(),
    alt: 'The graph of y = 8x + 2/x in two branches either side of the asymptote x = 0. The local minimum (½, 8) is on the right-hand branch and the local maximum (−½, −8) is on the left-hand branch, below the minimum.',
    caption: 'For y = 8x + 2/x the local maximum (−½, −8) lies below the local minimum (½, 8).' },
];
