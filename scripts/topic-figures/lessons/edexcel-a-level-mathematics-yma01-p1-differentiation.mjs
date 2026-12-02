// Figure for Edexcel IAL Maths YMA01 P1, Differentiation: the notes' tangent and normal reminder, y = x^2 - 4 sqrt(x) at x = 4.
import { C, W, fig, eq, t, line, dot, curve, clip, pw, poly } from './_edexcel-a-maths-helpers.mjs';
export const slug = 'edexcel-a-level-mathematics-yma01-p1-differentiation';

function tangentNormal() {
  const f = (x) => x * x - 4 * Math.sqrt(x);
  const df = (x) => 2 * x - 2 / Math.sqrt(x);
  eq(f(4), 8); eq(df(4), 7);
  // tangent y = 7x - 20 ; normal x + 7y - 60 = 0
  const tg = (x) => 7 * x - 20, nm = (x) => (60 - x) / 7;
  eq(tg(4), 8); eq(nm(4), 8);
  eq(7 * (-1 / 7), -1);
  const S = 30;
  const X = (x) => 60 + (x - 0.5) * S, Y = (y) => 640 - (y - 1) * S;
  const o = [];
  o.push(line(X(3.05), Y(tg(3.05)), X(4.95), Y(tg(4.95)), C.rust, 4));
  o.push(line(X(0.5), Y(nm(0.5)), X(7), Y(nm(7)), C.tealDark, 4));
  // right-angle mark at (4, 8), equal scales so the angle is truly 90 degrees
  const ux = [1 / Math.hypot(1, 7), 7 / Math.hypot(1, 7)], un = [7 / Math.hypot(1, 7), -1 / Math.hypot(1, 7)]; // along tangent (x right, y up), along normal
  const k = 14;
  const P = [X(4), Y(8)];
  const a = [P[0] + ux[0] * k, P[1] - ux[1] * k], b = [P[0] + un[0] * k, P[1] - un[1] * k], c = [a[0] + b[0] - P[0], a[1] + b[1] - P[1]];
  o.push(poly([a, c, b], C.ink, 2));
  o.push(dot(P[0], P[1], C.mustard, 9));
  o.push(t(P[0] - 14, P[1] + 40, '(4, 8)', { size: 19, weight: 700, anchor: 'end' }));
  o.push(t(60, 676, 'Equal scales on both axes; the axes and the curve are not drawn.', { size: 16, fill: C.muted }));
  // right column
  const x0 = 340;
  o.push(t(x0, 150, pw('y = x^2 − 4√x at x = 4'), { size: 24, weight: 700 }));
  const steps = [
    ['1.  dy/dx = 2x − 2x^(−1/2), so m = 8 − 1 = 7', C.ink],
    ['2.  y = 16 − 8 = 8, taken from the curve', C.ink],
    ['3.  Tangent: y − 8 = 7(x − 4), so y = 7x − 20', C.rust],
    ['4.  Normal: y − 8 = −(1/7)(x − 4),', C.tealDark],
    ['     so x + 7y − 60 = 0', C.tealDark],
  ];
  steps.forEach((s, i) => o.push(t(x0, 214 + i * 46, pw(s[0]), { size: 21, weight: i >= 2 ? 700 : 400, fill: s[1] })));
  o.push(line(x0, 540, x0 + 36, 540, C.rust, 4)); o.push(t(x0 + 50, 547, 'the tangent at (4, 8), gradient 7', { size: 19 }));
  o.push(line(x0, 580, x0 + 36, 580, C.tealDark, 4)); o.push(t(x0 + 50, 587, 'the normal at (4, 8), gradient −1/7', { size: 19 }));
  return fig(700, 'Tangent and normal at a point', o.join('\n'));
}

export const figures = [
  { name: '01-tangent-and-normal', after: '## Gradients, tangents and normals (4.3)', svg: tangentNormal(),
    alt: 'The tangent of gradient 7 (y = 7x − 20) and the normal of gradient −1/7 (x + 7y − 60 = 0) to the curve y = x² − 4√x at the point (4, 8), drawn to equal scales and meeting at a right angle, with the four working steps listed alongside.',
    caption: 'The tangent and normal to y = x² − 4√x at x = 4: m = 7, tangent y = 7x − 20, normal x + 7y − 60 = 0.' },
];
