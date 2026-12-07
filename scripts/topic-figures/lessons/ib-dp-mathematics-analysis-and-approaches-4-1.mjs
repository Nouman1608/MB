// IB AA 4.1: outlier boundaries from the notes' self-test numbers Q1 = 18, Q3 = 30.
import { Q } from './_ib-aa-c4.mjs';
import { C, S, ibfig, t, line, dash, dot, halo, rect, ck, key } from './_ib-aa-helpers.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-4-1';
const Q1 = 18, Q3 = 30, iqr = Q3 - Q1, k = 1.5 * iqr, lo = Q1 - k, hi = Q3 + k;
ck(iqr, 12); ck(k, 18); ck(lo, 0); ck(hi, 48);
const isOut = (v) => v < lo || v > hi; ck(isOut(47) ? 1 : 0, 0); ck(isOut(0) ? 1 : 0, 0);
const vmin = -6, vmax = 54, x0 = 80, x1 = 820;
const X = (v) => x0 + ((v - vmin) / (vmax - vmin)) * (x1 - x0);
const o = [];
const yA = 190, yB = 250; // band top/bottom
o.push(rect(X(vmin), yA, X(lo) - X(vmin), yB - yA, '#f3d9c9', C.rust, 2));
o.push(rect(X(lo), yA, X(hi) - X(lo), yB - yA, C.tealLight, C.tealDark, 2));
o.push(rect(X(hi), yA, X(vmax) - X(hi), yB - yA, '#f3d9c9', C.rust, 2));
o.push(rect(X(Q1), yA + 12, X(Q3) - X(Q1), yB - yA - 24, C.cream, C.olive, 3));
o.push(`<line x1="${x0 - 10}" y1="${yB}" x2="${x1 + 10}" y2="${yB}" stroke="${C.ink}" stroke-width="3"/>`);
for (let v = vmin; v <= vmax; v += 6) { o.push(line(X(v), yB, X(v), yB + 9, C.ink, 2.5)); o.push(t(X(v), yB + 32, String(v).replace('-', '−'), { size: 16, anchor: 'middle' })); }
// brackets above
const br = (a, b, y, txt, col) => `<path d="M${X(a)},${y + 10} L${X(a)},${y} L${X(b)},${y} L${X(b)},${y + 10}" fill="none" stroke="${col}" stroke-width="3"/>` + t((X(a) + X(b)) / 2, y - 10, txt, { size: 18, weight: 700, anchor: 'middle', fill: col });
o.push(br(lo, Q1, 150, '1.5 × IQR = 18', C.rust), br(Q1, Q3, 150, 'IQR = 12', C.olive), br(Q3, hi, 150, '1.5 × IQR = 18', C.rust));
// points
o.push(dot(X(47), yA + 30, C.mustard, 8), dot(X(0), yA + 30, C.mustard, 8));
o.push(halo(X(47), yA - 6, '47', { size: 18, weight: 700, anchor: 'middle' }));
o.push(halo(X(0), yA - 6, '0', { size: 18, weight: 700, anchor: 'middle' }));
o.push(t(X(Q1), yB + 62, `${Q(1)} = 18`, { size: 18, weight: 700, anchor: 'middle', fill: C.olive }), t(X(Q3), yB + 62, `${Q(3)} = 30`, { size: 18, weight: 700, anchor: 'middle', fill: C.olive }));
o.push(t(X(lo), yB + 62, 'boundary 0', { size: 18, weight: 700, anchor: 'middle', fill: C.rust }), t(X(hi), yB + 62, 'boundary 48', { size: 18, weight: 700, anchor: 'middle', fill: C.rust }));
// key
o.push(key(70, 360, [[C.tealLight, 'not an outlier (0 to 48)'], ['#f3d9c9', 'outlier (below 0 or above 48)'], [C.cream, `${Q(1)} to ${Q(3)}`]], { size: 16, gap: 28 }));
o.push(t(450, 405, '47 is below 48 and 0 is not below 0, so neither value is an outlier.', { size: 18, anchor: 'middle', weight: 700 }));
export const figures = [ibfig('01-outlier-boundaries', '## Outliers',
  S(430, `Outlier boundaries when ${Q(1)} = 18 and ${Q(3)} = 30`, o.join('\n')),
  'Number line from −6 to 54. The box runs from Q1 = 18 to Q3 = 30, so the IQR is 12. Outlier boundaries are 0 and 48, each 18 (1.5 times the IQR) from the nearer quartile. The values 47 and 0 lie inside the boundaries, so neither is an outlier.',
  'With Q₁ = 18 and Q₃ = 30 the IQR is 12 and the outlier boundaries are 0 and 48; 47 and 0 are not outliers.')];
