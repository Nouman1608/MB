// IB AA 4.8 binomial: the notes' reminder, X ~ B(12, 0.25), P(X >= 5) = 1 - P(X <= 4) = 0.158.
import { C, S, ibfig, t, line, rect, steps, ck, near, key, halo } from './_ib-aa-helpers.mjs';
import { binP, binCdf } from './_ib-aa-stats4b.mjs';
const n = 12, p = 0.25;
let tot = 0; for (let r = 0; r <= n; r++) tot += binP(n, p, r); ck(tot, 1);
const lo = binCdf(n, p, 4); const hi = 1 - lo;
near(hi, 0.158, 0.0005); near(lo, 0.842, 0.0005);
let direct = 0; for (let r = 5; r <= n; r++) direct += binP(n, p, r); ck(direct, hi);
near(n * p, 3, 1e-12);
const x0 = 90, y0 = 430, w = 520, h = 270, vmax = 0.30, bw = w / (n + 1);
const Yv = (v) => y0 - (v / vmax) * h;
let o = rect(x0, y0 - h, w, h, '#ffffff', C.panelEdge, 2);
for (const v of [0, 0.05, 0.10, 0.15, 0.20, 0.25, 0.30]) {
  o += `<line x1="${x0}" y1="${Yv(v)}" x2="${x0 + w}" y2="${Yv(v)}" stroke="#d9e2e1" stroke-width="1.5"/>` + t(x0 - 10, Yv(v) + 5, v.toFixed(2), { size: 15, anchor: 'end' });
}
for (let r = 0; r <= n; r++) {
  const v = binP(n, p, r), bx = x0 + r * bw + 4;
  o += rect(bx, Yv(v), bw - 8, y0 - Yv(v), r >= 5 ? C.rust : C.teal, C.ink, 2);
  o += t(x0 + r * bw + bw / 2, y0 + 22, String(r), { size: 15, anchor: 'middle' });
}
o += `<line x1="${x0}" y1="${y0}" x2="${x0 + w}" y2="${y0}" stroke="${C.ink}" stroke-width="2.5"/>`;
o += t(x0 + w / 2, y0 + 52, 'r (number of successes)', { size: 17, anchor: 'middle', italic: true });
o += t(x0 - 62, y0 - h - 14, 'P(X = r)', { size: 17, weight: 700 });
o += key(x0, 116, [[C.teal, 'X ≤ 4'], [C.rust, 'X ≥ 5']], { size: 16 });
o += steps(650, 150, 230, 'X ~ B(12, 0.25)', [
  ['P(X ≥ 5)', { size: 17, weight: 700 }], ['= 1 − P(X ≤ 4)', { size: 17 }], ['= 1 − 0.842', { size: 17 }], ['= 0.158', { size: 18, weight: 700, fill: C.rust }],
], { size: 18 }).svg;
export const slug = 'ib-dp-mathematics-analysis-and-approaches-4-8';
export const figures = [ibfig('01-binomial-at-least', '### Worked example 1: a guessing student',
  S(500, 'X ~ B(12, 0.25): P(X ≥ 5) = 1 − P(X ≤ 4)', o),
  'Bar chart of the binomial distribution B(12, 0.25) for r from 0 to 12. Bars for r = 0 to 4 are teal and total 0.842; bars for r = 5 to 12 are rust and total 0.158, so P(X ≥ 5) = 1 − P(X ≤ 4) = 0.158.',
  'X ~ B(12, 0.25): the bars for r ≥ 5 sum to P(X ≥ 5) = 1 − P(X ≤ 4) = 0.158.')];
