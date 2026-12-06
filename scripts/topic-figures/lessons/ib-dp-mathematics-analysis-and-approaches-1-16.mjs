// IB AA 1.16 systems of linear equations: the three outcomes, shown with the notes' two-equation examples (self-test 4, 10, 11).
import { C, S, ibfig, t, dot, halo, ck, near, ok, frame, lineXY } from './_ib-aa-c1.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-1-16';
// lines as [a, b, c]: ax + by = c
const solve2 = (L, M) => { const d = L[0] * M[1] - L[1] * M[0]; return d === 0 ? null : [(L[2] * M[1] - L[1] * M[2]) / d, (L[0] * M[2] - L[2] * M[0]) / d]; };
const L1 = [2, 1, 7], L2 = [1, -3, 7];            // unique solution: 2x + y = 7, x - 3y = 7
const P = solve2(L1, L2); ck(P[0], 4); ck(P[1], -1);
const A1 = [2, 4, 6], A2 = [1, 2, 3];              // coincident: second is half the first
ok(solve2(A1, A2) === null); ck(A1[0] / A2[0], 2); ck(A1[1] / A2[1], 2); ck(A1[2] / A2[2], 2);
const B1 = [1, 2, 3], B2 = [1, 2, 5];              // parallel: same left side, different constants
ok(solve2(B1, B2) === null); ok(B1[2] !== B2[2]);
const mc = ([a, b, c]) => [-a / b, c / b];
const u = 27;
const mk = (px, lines, cols, extra) => {
  const g = frame({ ox: px + 54, oy: 258, sx: u, sy: u, xmin: -2, xmax: 7, ymin: -3, ymax: 4, lx: 2, ly: 2, gx: 1, gy: 1, size: 14 });
  let s = g.base + g.clipped(lines.map((L, i) => { const [m, c] = mc(L); return lineXY(g, m, c, cols[i][0], cols[i][1], g.xmin, g.xmax, cols[i][2] || ''); }).join(''));
  return { g, s: s + (extra ? extra(g) : '') + g.labels };
};
const o = [];
const titles = ['One solution', 'Infinitely many solutions', 'No solution'];
const pxs = [56, 340, 624];
const p1 = mk(pxs[0], [L1, L2], [[C.rust, 4], [C.blue, 4]], (g) => dot(g.X(P[0]), g.Y(P[1]), C.mustard, 8));
const p2 = mk(pxs[1], [A1, A2], [[C.rust, 7], [C.blue, 3, '8 6']]);
const p3 = mk(pxs[2], [B1, B2], [[C.rust, 4], [C.blue, 4]]);
[p1, p2, p3].forEach((p, i) => { o.push(p.s); o.push(t(pxs[i] + 121, 112, titles[i], { size: 18, weight: 700, anchor: 'middle', fill: C.tealDark })); });
const eq = (x, y, col, s) => o.push(`<line x1="${x}" y1="${y - 5}" x2="${x + 26}" y2="${y - 5}" stroke="${col}" stroke-width="4" stroke-linecap="round"/>`, t(x + 34, y, s, { size: 16 }));
eq(56, 405, C.rust, '2x + y = 7'); eq(56, 433, C.blue, 'x − 3y = 7'); o.push(t(56, 465, 'meet at (4, −1)', { size: 16, weight: 700 }));
eq(340, 405, C.rust, '2x + 4y = 6'); eq(340, 433, C.blue, 'x + 2y = 3 (dashed)'); o.push(t(340, 465, 'the same line', { size: 16, weight: 700 }));
eq(624, 405, C.rust, 'x + 2y = 3'); eq(624, 433, C.blue, 'x + 2y = 5'); o.push(t(624, 465, 'parallel, never meet', { size: 16, weight: 700 }));
export const figures = [ibfig('01-three-outcomes', '## Reading the outcome from the last equation',
  S(490, 'The three outcomes for a linear system', o.join('\n')),
  'Three graphs of two linear equations in two unknowns on equal axes. Left: the lines 2x + y = 7 and x − 3y = 7 meet at one point, (4, −1). Middle: 2x + 4y = 6 and x + 2y = 3 are the same line, so there are infinitely many solutions. Right: x + 2y = 3 and x + 2y = 5 are parallel, so there is no solution.',
  'A linear system has one solution (lines meet), infinitely many (same line) or none (parallel lines): the three cases in the notes.')];
