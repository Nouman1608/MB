// Figure for Edexcel IAL Maths YMA01 P1, Integration: the notes' family of curves y = 3x^2 - 4x + c, through (1, 3).
import { C, W, fig, eq, t, arrow, line, dot, curve, clip, pw, halo } from './_edexcel-a-maths-helpers.mjs';
export const slug = 'edexcel-a-level-mathematics-yma01-p1-integration';

function family() {
  const F = (c) => (x) => 3 * x * x - 4 * x + c;
  eq(F(4)(1), 3);
  const x0 = 250, y0 = 520, sx = 90, sy = 24;
  const X = (x) => x0 + x * sx, Y = (y) => y0 - y * sy;
  const o = [];
  o.push(arrow(X(-1.6), Y(0), X(2.7), Y(0), { w: 3 }));
  o.push(arrow(X(0), Y(-4.5), X(0), Y(17.5), { w: 3 }));
  o.push(t(X(2.7), Y(0) - 12, 'x', { size: 22, weight: 700, anchor: 'end' }));
  o.push(t(X(0) + 14, Y(17.5) + 6, 'y', { size: 22, weight: 700 }));
  const body = [-2, 1, 7, 10].map((c) => curve(F(c), -1.5, 2.6, X, Y, C.tealDark, { w: 2.5, dashed: '' })).join('')
    + curve(F(4), -1.5, 2.6, X, Y, C.rust, { w: 5 });
  o.push(clip(60, 110, 450, 520, body));
  o.push(dot(X(1), Y(3), C.mustard, 10));
  o.push(line(540, 490, 576, 490, C.rust, 5)); o.push(t(588, 497, 'c = 4', { size: 18, weight: 700 }));
  o.push(dot(558, 526, C.mustard, 9)); o.push(t(588, 533, 'the point (1, 3)', { size: 18, weight: 700 }));
  o.push(line(540, 562, 576, 562, C.tealDark, 3)); o.push(t(588, 569, 'other values of c', { size: 18 }));
  o.push(t(540, 170, pw('dy/dx = 6x − 4'), { size: 22, weight: 700 }));
  o.push(t(540, 212, pw('y = 3x^2 − 4x + c'), { size: 22, weight: 700, fill: C.tealDark }));
  o.push(t(540, 244, 'a whole family of curves,', { size: 18, fill: C.muted }));
  o.push(t(540, 268, 'each c a vertical translation', { size: 18, fill: C.muted }));
  o.push(t(540, 330, 'Through (1, 3):', { size: 20, weight: 700 }));
  o.push(t(540, 366, '3 = 3 − 4 + c, so c = 4', { size: 21 }));
  o.push(t(540, 410, pw('y = 3x^2 − 4x + 4'), { size: 23, weight: 700, fill: C.rust }));
  o.push(t(540, 442, 'one particular curve', { size: 18, fill: C.muted }));
  return fig(650, 'A curve from its gradient', o.join('\n'));
}

export const figures = [
  { name: '01-family-of-curves', after: '## Finding a curve from its gradient', svg: family(),
    alt: 'A family of parabolas y = 3x² − 4x + c, each a vertical translation of the others, with the highlighted member through the point (1, 3). Since dy/dx = 6x − 4, substituting (1, 3) gives c = 4, so y = 3x² − 4x + 4.',
    caption: 'dy/dx = 6x − 4 gives the family y = 3x² − 4x + c; the point (1, 3) fixes c = 4, one particular curve.' },
];
