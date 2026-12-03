// Figure for Edexcel IAL Maths YMA01 S2, Hypothesis tests: the notes' critical-region mini example, X ~ B(10, 0.25), H1: p > 0.25 at 5%.
import { C, W, fig, eq, ok, t, line, rect, dash, halo } from './_edexcel-a-maths-helpers.mjs';
export const slug = 'edexcel-a-level-mathematics-yma01-s2-hypothesis-tests';

function critical() {
  const n = 10, p = 0.25;
  const choose = (a, b) => { let r = 1; for (let i = 1; i <= b; i++) r = (r * (a - b + i)) / i; return r; };
  const pmf = (k) => choose(n, k) * p ** k * (1 - p) ** (n - k);
  const tail = (k) => { let s = 0; for (let j = k; j <= n; j++) s += pmf(j); return s; };
  eq(+tail(6).toFixed(4), 0.0197); eq(+tail(5).toFixed(4), 0.0781);
  ok(tail(6) <= 0.05 && tail(5) > 0.05, 'critical region');
  const x0 = 110, y0 = 430, bw = 56, gap = 14, H = 1000; // px per unit probability
  const X = (k) => x0 + k * (bw + gap);
  const o = [];
  o.push(line(x0 - 20, y0, X(n) + bw + 20, y0, C.ink, 3));
  o.push(line(x0 - 20, y0, x0 - 20, y0 - 330, C.ink, 3));
  o.push(t(x0 - 34, y0 - 346, 'P(X = x)', { size: 19, weight: 700 }));
  [0.1, 0.2, 0.3].forEach((v) => { o.push(line(x0 - 28, y0 - v * H, x0 - 12, y0 - v * H, C.ink, 2)); o.push(t(x0 - 38, y0 - v * H + 6, String(v), { size: 16, anchor: 'end' })); });
  for (let k = 0; k <= n; k++) {
    const h = pmf(k) * H, crit = k >= 6;
    o.push(rect(X(k), y0 - h, bw, Math.max(h, 1.5), crit ? C.rust : C.tealLight, C.ink, 2, 0));
    o.push(t(X(k) + bw / 2, y0 + 30, String(k), { size: 19, weight: 700, anchor: 'middle' }));
  }
  o.push(t(X(n) + bw + 14, y0 + 30, 'x', { size: 22, weight: 700, anchor: 'end' }));
  // critical region bracket
  const bx1 = X(6), bx2 = X(n) + bw, by = y0 + 66;
  o.push(line(bx1, by, bx2, by, C.rust, 4), line(bx1, by - 8, bx1, by + 8, C.rust, 4), line(bx2, by - 8, bx2, by + 8, C.rust, 4));
  o.push(t((bx1 + bx2) / 2, by + 32, 'critical region X ≥ 6', { size: 20, weight: 700, anchor: 'middle', fill: C.rust }));
  // key
  o.push(rect(560, 150, 22, 22, C.rust, C.ink, 2, 4)); o.push(t(592, 168, 'in the critical region', { size: 18 }));
  o.push(rect(560, 186, 22, 22, C.tealLight, C.ink, 2, 4)); o.push(t(592, 204, 'not in the critical region', { size: 18 }));
  o.push(t(60, 570, 'X ~ B(10, 0.25), H₁: p > 0.25, 5% level.', { size: 20 }));
  o.push(t(60, 606, 'P(X ≥ 6) = 0.0197 ≤ 0.05, but P(X ≥ 5) = 0.0781 > 0.05.', { size: 20 }));
  o.push(t(60, 646, 'So the critical region is X ≥ 6, with actual significance level 0.0197.', { size: 21, weight: 700, fill: C.tealDark }));
  return fig(690, 'A one-tailed critical region', o.join('\n'));
}

export const figures = [
  { name: '01-critical-region-binomial', after: '## Worked example 1: a one-tailed critical region', svg: critical(),
    alt: 'A bar chart of the binomial distribution B(10, 0.25) for x from 0 to 10, with the bars for x = 6 to 10 shaded as the critical region for a 5% one-tailed test of H1: p > 0.25. P(X ≥ 6) = 0.0197 and P(X ≥ 5) = 0.0781, so the critical region is X ≥ 6 with actual significance level 0.0197.',
    caption: 'For X ~ B(10, 0.25), H₁: p > 0.25 at the 5% level, the critical region is X ≥ 6 (P(X ≥ 6) = 0.0197; P(X ≥ 5) = 0.0781 is too large).' },
];
