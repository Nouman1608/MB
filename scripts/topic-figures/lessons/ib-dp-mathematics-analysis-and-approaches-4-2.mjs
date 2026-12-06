// IB AA 4.2: the notes' interpolation reminder (60 values, class 20 <= x < 30, frequency 18, CF before = 24).
import { C, S, ibfig, t, line, dash, dot, halo, steps, ck, near, frame } from './_ib-aa-helpers.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-4-2';
const n = 60, fr = 18, cfBefore = 24, lo = 20, w = 10, hi = lo + w;
const cfHi = cfBefore + fr; ck(cfHi, 42);
const target = n / 2; ck(target, 30);
const med = lo + ((target - cfBefore) / fr) * w; near(med, 23.3333, 1e-3);
const cf = (x) => cfBefore + ((x - lo) / w) * fr; ck(cf(med), target);
const gg = frame({ ox: 80 - 18 * 32, oy: 130 + 46 * 14, sx: 32, sy: 14, xmin: 18, xmax: 32, ymin: 20, ymax: 46, lx: 2, ly: 2, skipX: [32] });
const { X, Y } = gg;
const o = [gg.base];
o.push(dash(X(lo), Y(20), X(lo), Y(cfBefore), C.muted, 2), dash(X(hi), Y(20), X(hi), Y(cfHi), C.muted, 2));
o.push(dash(X(18), Y(target), X(med), Y(target), C.rust, 3), dash(X(med), Y(target), X(med), Y(20), C.rust, 3));
o.push(`<line x1="${X(lo)}" y1="${Y(cfBefore)}" x2="${X(hi)}" y2="${Y(cfHi)}" stroke="${C.tealDark}" stroke-width="4.5" stroke-linecap="round"/>`);
o.push(dot(X(lo), Y(cfBefore), C.mustard, 8), dot(X(hi), Y(cfHi), C.mustard, 8), dot(X(med), Y(target), C.rust, 8));
o.push(gg.labels);
o.push(halo(X(lo) + 16, Y(cfBefore) + 26, '(20, 24)', { size: 17, weight: 700 }));
o.push(halo(X(hi) - 12, Y(cfHi) - 4, '(30, 42)', { size: 17, weight: 700, anchor: 'end' }));
o.push(halo(X(med) + 14, Y(target) + 26, '30th value', { size: 17, weight: 700, fill: C.rust }));
o.push(halo(X(med) + 12, Y(20) - 12, '≈ 23.3', { size: 17, weight: 700, fill: C.rust }));
o.push(steps(570, 130, 310, 'Median by interpolation', [
  ['n = 60: median is the 30th', { size: 16 }],
  ['Class 20 ≤ x &lt; 30, f = 18', { size: 16 }],
  ['24 values before the class', { size: 16 }],
  ['20 + (30 − 24)/18 × 10', { size: 16 }],
  ['≈ 23.3', { size: 18, weight: 700, fill: C.rust }],
], { size: 17 }).svg);
export const figures = [ibfig('01-interpolated-median', '## Cumulative frequency',
  S(560, 'Median from a cumulative frequency segment', o.join('\n')),
  'Straight line segment of cumulative frequency from (20, 24) to (30, 42) for the class 20 ≤ x < 30. A horizontal dashed line at cumulative frequency 30 meets the segment at x ≈ 23.3, the median of 60 values.',
  'Linear interpolation: 60 values, class 20 ≤ x < 30 with frequency 18 and 24 values before it, so the median is about 20 + (30 − 24)/18 × 10 ≈ 23.3.')];
