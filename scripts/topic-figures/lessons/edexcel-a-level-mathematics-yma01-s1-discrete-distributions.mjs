// Figure for Edexcel IAL Maths YMA01 S1, Discrete distributions: the notes' discrete uniform distribution on 1, 2, ..., 6.
import { C, W, fig, eq, t, arrow, line, rect, dash, halo, pw } from './_edexcel-a-maths-helpers.mjs';
export const slug = 'edexcel-a-level-mathematics-yma01-s1-discrete-distributions';

function uniform() {
  const n = 6;
  const mean = (n + 1) / 2, variance = (n * n - 1) / 12;
  eq(mean, 3.5); eq(+variance.toFixed(9), +(35 / 12).toFixed(9));
  const x0 = 130, y0 = 440, bw = 80, gap = 30, H = 300;
  const X = (k) => x0 + (k - 1) * (bw + gap);
  const o = [];
  o.push(line(x0 - 20, y0, X(n) + bw + 30, y0, C.ink, 3));
  o.push(line(x0 - 20, y0, x0 - 20, y0 - H - 40, C.ink, 3));
  o.push(t(x0 - 20, y0 - H - 54, 'P(X = x)', { size: 19, weight: 700, anchor: 'start' }));
  for (let k = 1; k <= n; k++) {
    o.push(rect(X(k), y0 - H, bw, H, C.cream, C.ink, 2.5, 0));
    o.push(t(X(k) + bw / 2, y0 - H / 2 + 8, '1/6', { size: 22, weight: 700, anchor: 'middle' }));
    o.push(t(X(k) + bw / 2, y0 + 32, String(k), { size: 20, anchor: 'middle', weight: 700 }));
  }
  o.push(t(X(n) + bw + 24, y0 + 32, 'x', { size: 22, weight: 700, anchor: 'end' }));
  // mean marker between 3 and 4
  const mx = X(3) + bw + gap / 2;
  eq(mx, (X(3) + bw / 2 + X(4) + bw / 2) / 2);
  o.push(dash(mx, y0 - H - 22, mx, y0 + 4, C.rust, 3));
  o.push(t(mx, y0 - H - 34, 'E(X) = 3.5', { size: 20, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(t(60, 540, 'n = 6 equally likely values: P(X = x) = 1/n = 1/6.', { size: 20 }));
  o.push(t(60, 574, 'E(X) = (n + 1)/2 = 3.5', { size: 20, weight: 700, fill: C.tealDark }));
  o.push(t(60, 608, pw('Var(X) = (n^2 − 1)/12 = 35/12'), { size: 20, weight: 700, fill: C.tealDark }));
  return fig(650, 'A discrete uniform distribution on 1, 2, …, 6', o.join('\n'));
}

export const figures = [
  { name: '01-uniform-one-to-six', after: '## The model', svg: uniform(),
    alt: 'A bar chart of the discrete uniform distribution on 1 to 6 with every bar equal to 1/6 and the mean 3.5 marked halfway between 3 and 4. For n = 6, E(X) = (n + 1)/2 = 3.5 and Var(X) = (n² − 1)/12 = 35/12.',
    caption: 'The discrete uniform distribution on 1, 2, …, 6: each probability is 1/6, E(X) = 3.5 and Var(X) = 35/12.' },
];
