// Figure for Edexcel IAL Maths YMA01 P3, Exponentials and logarithms: the notes' ln y against x mini example.
import { C, W, fig, eq, t, arrow, line, dot, dash, halo, poly, pw } from './_edexcel-a-maths-helpers.mjs';
export const slug = 'edexcel-a-level-mathematics-yma01-p3-exponentials-and-logarithms';

function lnGraph() {
  const m = (2.9 - 2.0) / (4 - 1);
  eq(+m.toFixed(9), 0.3);
  const lnk = 2.0 - m * 1;
  eq(+lnk.toFixed(9), 1.7);
  eq(+Math.exp(0.3).toFixed(2), 1.35); eq(+Math.exp(1.7).toFixed(2), 5.47);
  eq(+(2.0 + m * 3).toFixed(9), 2.9);
  const x0 = 130, y0 = 410, sx = 130, sy = 90;
  const X = (x) => x0 + x * sx, Y = (y) => y0 - y * sy;
  const f = (x) => lnk + m * x;
  const o = [];
  o.push(arrow(X(-0.2), Y(0), X(5.2), Y(0), { w: 3 }));
  o.push(arrow(X(0), Y(-0.1), X(0), Y(3.5), { w: 3 }));
  o.push(t(X(5.2), Y(0) + 34, 'x', { size: 22, weight: 700, anchor: 'end' }));
  o.push(t(X(0) + 14, Y(3.5) + 6, 'ln y', { size: 22, weight: 700 }));
  // gradient triangle between the two plotted points
  o.push(dash(X(1), Y(2.0), X(4), Y(2.0), C.muted, 2.5));
  o.push(dash(X(4), Y(2.0), X(4), Y(2.9), C.muted, 2.5));
  o.push(line(X(0), Y(f(0)), X(4.6), Y(f(4.6)), C.rust, 4.5));
  o.push(dot(X(1), Y(2.0), C.mustard, 10), dot(X(4), Y(2.9), C.mustard, 10));
  o.push(dot(X(0), Y(1.7), C.tealDark, 8));
  o.push(halo(X(1) + 6, Y(2.0) - 20, '(1, 2.0)', { size: 20, weight: 700, anchor: 'middle' }));
  o.push(halo(X(4) - 14, Y(2.9) - 18, '(4, 2.9)', { size: 20, weight: 700, anchor: 'end' }));
  o.push(halo(X(2.5), Y(2.0) + 30, '3', { size: 20, weight: 700, anchor: 'middle', fill: C.muted }));
  o.push(halo(X(4) + 12, Y(2.45) + 6, '0.9', { size: 20, weight: 700, fill: C.muted }));
  o.push(halo(X(0) + 14, Y(1.7) + 28, 'ln k = 1.7', { size: 20, weight: 700, fill: C.tealDark }));
  o.push(t(60, 500, 'ln y against x is a straight line.', { size: 20, weight: 700 }));
  o.push(t(60, 546, 'Gradient = 0.9 ÷ 3 = 0.3 = ln b,', { size: 20 }));
  o.push(t(60, 580, pw('so b = e^(0.3) ≈ 1.35.'), { size: 20 }));
  o.push(t(60, 626, 'Then 2.0 = ln k + 0.3 × 1,', { size: 20 }));
  o.push(t(60, 660, pw('so ln k = 1.7 and k = e^(1.7) ≈ 5.47.'), { size: 20 }));
  o.push(t(60, 710, pw('The model is y ≈ 5.47 × 1.35^x.'), { size: 22, weight: 700, fill: C.rust }));
  return fig(750, pw('Reading y = kb^x from ln y against x'), o.join('\n'));
}

export const figures = [
  { name: '01-ln-y-against-x', after: '## Logarithmic graphs', svg: lnGraph(),
    alt: 'A graph of ln y against x: a straight line through (1, 2.0) and (4, 2.9) with gradient 0.9 ÷ 3 = 0.3 = ln b and vertical intercept 1.7 = ln k. So b = e^0.3 ≈ 1.35, k = e^1.7 ≈ 5.47 and the model is y ≈ 5.47 × 1.35^x.',
    caption: 'A straight line of ln y against x through (1, 2.0) and (4, 2.9) gives gradient 0.3 = ln b and intercept 1.7 = ln k, so y ≈ 5.47 × 1.35^x.' },
];
