// IB AA 3.15: the four ways two lines can relate (notes' decision table), as four schematic panels.
import { C, S, ibfig, t, panel, line, dot, halo, ck, near, arrow } from './_ib-aa-helpers.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-3-15';
const meet = (p1, p2, p3, p4) => { // intersection of screen lines p1p2 and p3p4
  const d = (p1[0] - p2[0]) * (p3[1] - p4[1]) - (p1[1] - p2[1]) * (p3[0] - p4[0]);
  const a = p1[0] * p2[1] - p1[1] * p2[0], b = p3[0] * p4[1] - p3[1] * p4[0];
  return [(a * (p3[0] - p4[0]) - (p1[0] - p2[0]) * b) / d, (a * (p3[1] - p4[1]) - (p1[1] - p2[1]) * b) / d];
};
const o = [];
const P = (i) => [40 + (i % 2) * 430, 118 + Math.floor(i / 2) * 215];
const heads = [
  ['Coincident', 'd = kb and a common point', 'Points in common: infinitely many'],
  ['Parallel', 'd = kb and no common point', 'Points in common: none'],
  ['Intersecting', 'd not a multiple of b, common point', 'Points in common: exactly one'],
  ['Skew (3D only)', 'd not a multiple of b, no common point', 'Points in common: none'],
];
const L1 = C.tealDark, L2 = C.rust;
heads.forEach((h, i) => {
  const [x, y] = P(i);
  o.push(panel(x, y, 400, 200));
  o.push(t(x + 18, y + 30, h[0], { size: 21, weight: 700 }), t(x + 18, y + 54, h[1], { size: 15, fill: C.muted }), t(x + 18, y + 74, h[2], { size: 15, weight: 700, fill: C.tealDark }));
  const sb = (q) => q.replace(/₁/g, '<tspan dy="0.25em" font-size="0.8em">1</tspan><tspan dy="-0.25em">&#8203;</tspan>').replace(/₂/g, '<tspan dy="0.25em" font-size="0.8em">2</tspan><tspan dy="-0.25em">&#8203;</tspan>');
  const lab = (px, py, q, col) => t(x + px, y + py, sb(q), { size: 20, weight: 700, fill: col });
  if (i === 0) {
    o.push(line(x + 40, y + 170, x + 350, y + 105, L1, 5));
    o.push(line(x + 40, y + 170, x + 350, y + 105, L2, 2));
    o.push(lab(130, 124, 'L₁ = L₂', C.ink));
  } else if (i === 1) {
    o.push(line(x + 40, y + 178, x + 340, y + 128, L1, 5), line(x + 40, y + 146, x + 340, y + 96, L2, 5));
    o.push(lab(350, 134, 'L₁', L1), lab(350, 102, 'L₂', L2));
    // slopes equal
    ck((178 - 128) / 300, (146 - 96) / 300);
  } else if (i === 2) {
    const a = [x + 40, y + 180], b = [x + 340, y + 110], c = [x + 70, y + 100], d = [x + 340, y + 185];
    const m = meet(a, b, c, d);
    ok(m[0] > a[0] && m[0] < b[0] && m[0] > c[0] && m[0] < d[0]);
    o.push(line(...a, ...b, L1, 5), line(...c, ...d, L2, 5), dot(m[0], m[1], C.mustard, 9));
    o.push(lab(348, 114, 'L₁', L1), lab(348, 190, 'L₂', L2));
  } else {
    const a = [x + 40, y + 160], b = [x + 340, y + 105], c = [x + 170, y + 182], d = [x + 290, y + 92];
    const m = meet(a, b, c, d);
    ok(m[0] > a[0] && m[0] < b[0] && m[0] > c[0] && m[0] < d[0]);
    o.push(line(...a, ...b, L1, 5));
    // L2 passes over L1: a white gap in L1 shows L2 is in front, so the lines do not meet
    const uu = [(d[0] - c[0]) / Math.hypot(d[0] - c[0], d[1] - c[1]), (d[1] - c[1]) / Math.hypot(d[0] - c[0], d[1] - c[1])];
    o.push(line(m[0] - uu[0] * 22, m[1] - uu[1] * 22, m[0] + uu[0] * 22, m[1] + uu[1] * 22, '#ffffff', 22), line(...c, ...d, L2, 5));
    o.push(lab(348, 110, 'L₁', L1), lab(298, 92, 'L₂', L2), t(x + 18, y + 112, sb('L₂ passes in front of L₁'), { size: 15, fill: C.muted }));
  }
});
function ok(c) { if (!c) throw new Error('check failed'); }
export const figures = [ibfig('01-line-relationships', '## The four possibilities',
  S(118 + 2 * 215 + 8, 'Two lines: coincident, parallel, intersecting or skew', o.join('\n')),
  'Four panels. Coincident lines are the same line with infinitely many common points. Parallel lines have parallel directions and no common point. Intersecting lines have different directions and meet at exactly one point. Skew lines, possible only in three dimensions, have different directions and never meet, drawn with one line passing in front of the other.',
  'Direction vectors that are multiples give coincident or parallel lines; otherwise the lines intersect or, in 3D, are skew.')];
