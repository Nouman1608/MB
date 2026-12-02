// Figure for Edexcel IAL Maths YMA01 S1, Correlation and regression: the notes' mini example from summary statistics to a line.
import { C, W, fig, eq, t, arrow, line, dot, dash, halo, pw } from './_edexcel-a-maths-helpers.mjs';
export const slug = 'edexcel-a-level-mathematics-yma01-s1-correlation-and-regression';

function regression() {
  const n = 8, sx = 40, sy = 96, sxx = 240, syy = 1250, sxy = 534;
  const Sxx = sxx - (sx * sx) / n, Syy = syy - (sy * sy) / n, Sxy = sxy - (sx * sy) / n;
  eq(Sxx, 40); eq(Syy, 98); eq(Sxy, 54);
  const r = Sxy / Math.sqrt(Sxx * Syy), b = Sxy / Sxx, xbar = sx / n, ybar = sy / n, a = ybar - b * xbar;
  eq(+r.toFixed(3), 0.862); eq(b, 1.35); eq(xbar, 5); eq(ybar, 12); eq(+a.toFixed(9), 5.25);
  eq(+(a + b * xbar).toFixed(9), 12);
  const x0 = 110, y0 = 480, sc = 52, sv = 20;
  const X = (x) => x0 + x * sc, Y = (y) => y0 - y * sv;
  const f = (x) => a + b * x;
  const o = [];
  o.push(arrow(X(-0.4), Y(0), X(8.4), Y(0), { w: 3 }));
  o.push(arrow(X(0), Y(-0.6), X(0), Y(18.4), { w: 3 }));
  o.push(t(X(8.4), Y(0) + 34, 'x', { size: 22, weight: 700, anchor: 'end' }));
  o.push(t(X(0) + 14, Y(18.4) + 6, 'y', { size: 22, weight: 700 }));
  o.push(line(X(0), Y(f(0)), X(8), Y(f(8)), C.rust, 4.5));
  o.push(dash(X(5), Y(0), X(5), Y(12), C.muted, 2), dash(X(0), Y(12), X(5), Y(12), C.muted, 2));
  o.push(dot(X(5), Y(12), C.mustard, 11), dot(X(0), Y(5.25), C.tealDark, 8));
  o.push(halo(X(5) + 18, Y(12) + 40, '(x̄, ȳ) = (5, 12)', { size: 20, weight: 700 }));
  o.push(halo(X(0) + 16, Y(5.25) + 34, 'a = 5.25', { size: 20, weight: 700, fill: C.tealDark }));
  o.push(t(X(5), Y(0) + 30, '5', { size: 18, anchor: 'middle' }));
  o.push(t(X(0) - 12, Y(12) + 6, '12', { size: 18, anchor: 'end' }));
  const cx = 600;
  o.push(line(cx, 150, cx + 36, 150, C.rust, 5)); o.push(t(cx + 48, 157, 'y = 5.25 + 1.35x', { size: 20, weight: 700, fill: C.rust }));
  o.push(t(cx, 210, 'n = 8, Σx = 40, Σy = 96,', { size: 18 }));
  o.push(t(cx, 236, pw('Σx^2 = 240, Σy^2 = 1250,'), { size: 18 })); o.push(t(cx, 262, 'Σxy = 534', { size: 18 }));
  o.push(t(cx, 290, pw('Sxx = 240 − 40^2/8 = 40'), { size: 18 }));
  o.push(t(cx, 320, pw('Syy = 1250 − 96^2/8 = 98'), { size: 18 }));
  o.push(t(cx, 350, 'Sxy = 534 − 40 × 96/8 = 54', { size: 18 }));
  o.push(t(cx, 400, 'r = 54/√(40 × 98) = 0.862', { size: 18, weight: 700 }));
  o.push(t(cx, 432, 'b = 54/40 = 1.35', { size: 18, weight: 700 }));
  o.push(t(cx, 464, 'a = 12 − 1.35 × 5 = 5.25', { size: 18, weight: 700 }));
  o.push(t(cx, 520, 'The mean point (5, 12) lies on', { size: 18, fill: C.tealDark, weight: 700 }));
  o.push(t(cx, 548, 'the line: 5.25 + 1.35 × 5 = 12.', { size: 18, fill: C.tealDark, weight: 700 }));
  return fig(620, 'From summary statistics to a regression line', o.join('\n'));
}

export const figures = [
  { name: '01-line-through-mean-point', after: '## Worked example 1: the full calculation', svg: regression(),
    alt: 'The regression line y = 5.25 + 1.35x drawn through the mean point (5, 12) with intercept a = 5.25, with the working from n = 8, Σx = 40, Σy = 96, Σx² = 240, Σy² = 1250 and Σxy = 534 giving Sxx = 40, Syy = 98, Sxy = 54, r = 0.862, b = 1.35 and a = 5.25.',
    caption: 'From n = 8, Σx = 40, Σy = 96, Σx² = 240, Σy² = 1250, Σxy = 534: r = 0.862 and the regression line y = 5.25 + 1.35x, which passes through the mean point (5, 12).' },
];
