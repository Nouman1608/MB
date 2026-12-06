// IB AA 4.7: the notes' "building a distribution": X = larger score on two fair dice, P(X = x) = (2x - 1)/36.
import { C, S, ibfig, t, rect, ck, near, halo } from './_ib-aa-helpers.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-4-7';
const xs = [1, 2, 3, 4, 5, 6];
const cnt = xs.map((x) => { let c = 0; for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) if (Math.max(a, b) === x) c++; return c; });
cnt.forEach((c, i) => ck(c, 2 * xs[i] - 1));
ck(cnt.reduce((a, b) => a + b, 0), 36);
const E = xs.reduce((s, x, i) => s + (x * cnt[i]) / 36, 0); near(E, 161 / 36, 1e-12); near(E, 4.47, 0.005);
const base = 480, k = 24, bw = 78, step = 100, left = 150;
const cx = (x) => left + (x - 1) * step + bw / 2;
const o = [];
o.push(`<line x1="${left - 30}" y1="${base}" x2="${left + 5 * step + bw + 30}" y2="${base}" stroke="${C.ink}" stroke-width="3"/>`);
xs.forEach((x, i) => {
  const h = cnt[i] * k;
  o.push(rect(cx(x) - bw / 2, base - h, bw, h, C.teal, C.ink, 2.5));
  o.push(t(cx(x), base - h - 12, `${cnt[i]}/36`, { size: 20, weight: 700, anchor: 'middle' }));
  o.push(t(cx(x), base + 30, String(x), { size: 20, anchor: 'middle' }));
});
o.push(t(left + 5 * step + bw + 24, base + 30, 'x', { size: 20, weight: 700, anchor: 'start', italic: true }));
// E(X) marker
const ex = left + (E - 1) * step + bw / 2;
o.push(`<path d="M${ex},${base + 8} L${ex - 12},${base + 36} L${ex + 12},${base + 36} Z" fill="${C.rust}" stroke="${C.ink}" stroke-width="2"/>`);
o.push(t(ex, base + 64, 'E(X) = 161/36 ≈ 4.47', { size: 20, weight: 700, anchor: 'middle', fill: C.rust }));
o.push(t(450, 118, 'P(X = x) = (2x − 1)/36, because 2x − 1 pairs have larger score x', { size: 19, anchor: 'middle' }));
o.push(t(450, 148, '1 + 3 + 5 + 7 + 9 + 11 = 36, so the probabilities sum to 1', { size: 19, anchor: 'middle' }));
export const figures = [ibfig('01-larger-score-distribution', '## Probability distributions',
  S(590, 'X = larger score on two fair dice', o.join('\n')),
  'Bar chart of P(X = x) for the larger score X on two fair dice: 1/36, 3/36, 5/36, 7/36, 9/36 and 11/36 for x = 1 to 6. The expected value E(X) = 161/36, about 4.47, is marked below the axis.',
  'Larger score on two fair dice: P(X = x) = (2x − 1)/36, the probabilities sum to 1, and E(X) = 161/36 ≈ 4.47.')];
