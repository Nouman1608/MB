// Figure for Edexcel IAL Maths YMA01 P2, Exponentials and logarithms: the notes' two-base equation 3^x = 2^(x+2).
import { C, W, fig, eq, t, arrow, line, dot, curve, clip, dash, halo, pw } from './_edexcel-a-maths-helpers.mjs';
export const slug = 'edexcel-a-level-mathematics-yma01-p2-exponentials-and-logarithms';

function twoBases() {
  const xs = Math.log(4) / Math.log(1.5);
  eq(+xs.toFixed(2), 3.42);
  eq(Math.log(4), 2 * Math.log(2)); eq(Math.log(1.5), Math.log(3) - Math.log(2));
  eq(+(3 ** xs).toFixed(6), +(2 ** (xs + 2)).toFixed(6));
  const ys = 3 ** xs;
  const x0 = 110, y0 = 480, sx = 150, sy = 4.4;
  const X = (x) => x0 + x * sx, Y = (y) => y0 - y * sy;
  const o = [];
  o.push(arrow(X(-0.6), Y(0), X(4.6), Y(0), { w: 3 }));
  o.push(arrow(X(0), Y(-3), X(0), Y(80), { w: 3 }));
  o.push(t(X(4.6), Y(0) - 12, 'x', { size: 22, weight: 700, anchor: 'end' }));
  o.push(t(X(0) + 14, Y(80) + 6, 'y', { size: 22, weight: 700 }));
  const A = (x) => 3 ** x, B = (x) => 2 ** (x + 2);
  o.push(clip(60, 100, 780, 400, curve(A, -0.6, 3.9, X, Y, C.rust, { step: 0.02 }) + curve(B, -0.6, 3.9, X, Y, C.tealDark, { step: 0.02 })));
  o.push(dash(X(xs), Y(ys), X(xs), Y(0), C.ink, 2));
  o.push(dot(X(xs), Y(ys), C.mustard, 10));
  for (const v of [1, 2, 3, 4]) { o.push(line(X(v), Y(0) - 6, X(v), Y(0) + 6, C.ink, 2)); }
  [0, 1, 2, 4].forEach((v) => o.push(t(X(v), Y(0) + 30, String(v), { size: 17, anchor: 'middle' })));
  o.push(t(X(3), Y(0) + 30, '3', { size: 17, anchor: 'middle' }));
  o.push(t(X(xs) + 10, Y(0) + 58, 'x = 3.42', { size: 19, weight: 700 }));
  o.push(t(X(3.9) + 10, Y(A(3.9)) + 6, pw('y = 3^x'), { size: 20, weight: 700, fill: C.rust }));
  o.push(t(X(3.9) + 12, Y(B(3.9)) + 30, pw('y = 2^(x + 2)'), { size: 20, weight: 700, fill: C.tealDark }));
  o.push(t(60, 580, pw('3^x = 2^(x + 2)  →  x log 3 = (x + 2) log 2'), { size: 20 }));
  o.push(t(60, 614, pw('x(log 3 − log 2) = 2 log 2  →  x = log 4 ÷ log 1.5'), { size: 20 }));
  o.push(t(60, 652, 'x = 3.42 (3 s.f.): the point where the two curves meet.', { size: 21, weight: 700, fill: C.tealDark }));
  return fig(690, pw('Solving 3^x = 2^(x + 2)'), o.join(''));
}

export const figures = [
  { name: '01-two-bases-graph', after: '## Solving aˣ = b', svg: twoBases(),
    alt: 'The graphs of y = 3^x and y = 2^(x + 2), which meet where x = 3.42. Taking logs gives x log 3 = (x + 2) log 2, so x(log 3 − log 2) = 2 log 2 and x = log 4 ÷ log 1.5 = 3.42 to three significant figures.',
    caption: 'Solving 3^x = 2^(x + 2) with logs: x = log 4 ÷ log 1.5 = 3.42, where the two curves meet.' },
];
