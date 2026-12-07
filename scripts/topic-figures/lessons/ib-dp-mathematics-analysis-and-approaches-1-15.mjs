// IB AA 1.15 induction: sum of the first n odd numbers = n^2 (notes' self-test 2-3), shown as nested L-shaped layers.
import { C, S, ibfig, t, panel, ck, ok, rect } from './_ib-aa-c1.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-1-15';
const N = 5, cell = 50, x0 = 60, y0 = 130;
const fills = [C.mustard, C.rust, C.blue, C.teal, C.cream];
const txt = [C.ink, '#ffffff', '#ffffff', C.ink, C.ink];
// layer r (1..N) holds the cells with max(row, col) = r: 2r - 1 of them
const count = Array(N + 1).fill(0);
const o = [];
for (let i = 1; i <= N; i++) for (let j = 1; j <= N; j++) { const r = Math.max(i, j); count[r]++; o.push(rect(x0 + (j - 1) * cell, y0 + (N - i) * cell, cell, cell, fills[r - 1], C.ink, 2)); }
for (let r = 1; r <= N; r++) ck(count[r], 2 * r - 1);
let tot = 0; for (let n = 1; n <= N; n++) { tot += 2 * n - 1; ck(tot, n * n); }
o.push(t(x0 + (N * cell) / 2, y0 + N * cell + 30, `${N} × ${N} = ${N * N} squares`, { size: 18, weight: 700, anchor: 'middle' }));
const px = 360;
o.push(panel(px, 120, 520, 390, '#ffffff'));
o.push(t(px + 20, 152, 'Σ (r = 1 to n) (2r − 1) = n²', { size: 20, weight: 700, fill: C.tealDark }));
for (let r = 1; r <= N; r++) {
  const y = 190 + (r - 1) * 36;
  o.push(rect(px + 20, y - 18, 24, 24, fills[r - 1], C.ink, 2, 4));
  const sum = Array.from({ length: r }, (_, i) => 2 * (i + 1) - 1);
  o.push(t(px + 58, y, `n = ${r}:  ${sum.join(' + ')} = ${r * r} = ${r}²`.replace('n = 1:  1 = 1 = 1²', 'n = 1:  1 = 1²'), { size: 17 }));
}
o.push(t(px + 20, 392, 'Inductive step', { size: 17, weight: 700, fill: C.tealDark }));
o.push(t(px + 20, 422, 'k² + (2(k + 1) − 1) = k² + 2k + 1 = (k + 1)²', { size: 17 }));
o.push(t(px + 20, 456, 'Each colour is the next odd number added', { size: 16, fill: C.muted }));
o.push(t(px + 20, 478, 'to the square before it.', { size: 16, fill: C.muted }));
export const figures = [ibfig('01-sum-of-odd-numbers', '## Mathematical induction',
  S(560, 'Why 1 + 3 + 5 + … + (2n − 1) = n²', o.join('\n')),
  'A 5 by 5 grid of squares split into nested L-shaped layers containing 1, 3, 5, 7 and 9 squares. Each layer is the next odd number, and adding layer k + 1 to a k by k square gives a (k + 1) by (k + 1) square.',
  'The statement Σ (r = 1 to n) (2r − 1) = n²: adding the odd number 2(k + 1) − 1 to k² gives (k + 1)², the inductive step.')];
