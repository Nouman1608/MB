// IB AA 1.8: partial sums for the notes' examples u1 = 4, r = 1/2 (S_inf = 8) and u1 = 12, r = -1/3 (S_inf = 9).
import { C, S, ibfig, t, dot, halo, ck, near, ok, frame, sb, xTitle, panel } from './_ib-aa-s18.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-1-8';
const cases = [{ u1: 4, r: 1 / 2, inf: 8, ox: 75, title: `u${sb('1')} = 4, r = 1/2` }, { u1: 12, r: -1 / 3, inf: 9, ox: 525, title: `u${sb('1')} = 12, r = −1/3` }];
const o = [];
for (const c of cases) {
  near(c.u1 / (1 - c.r), c.inf, 1e-12); ok(Math.abs(c.r) < 1);
  c.S = []; let s = 0; for (let n = 1; n <= 8; n++) { s += c.u1 * c.r ** (n - 1); c.S.push(s); near(s, c.u1 * (1 - c.r ** n) / (1 - c.r), 1e-9); near(c.inf - s, c.u1 * c.r ** n / (1 - c.r), 1e-9); }
}
// the notes' examples: 4 + 2 + 1 + ...; 12/(4/3) = 9
near(cases[0].S[2], 7, 1e-12); near(cases[1].S[0], 12, 1e-12);
for (const c of cases) {
  const g = frame({ ox: c.ox, oy: 360, sx: 36, sy: 15, xmin: 0, xmax: 8.5, ymin: 0, ymax: 14, lx: 1, ly: 2, xl: '', yl: `S${sb('n')}`, skipX: [] });
  const { X, Y } = g;
  o.push(panel(c.ox - 55, 108, 395, 332, 'none', C.panelEdge));
  o.push(t(c.ox + 153, 138, c.title, { size: 21, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(g.base);
  o.push(`<line x1="${X(0)}" y1="${Y(c.inf)}" x2="${X(8.5)}" y2="${Y(c.inf)}" stroke="${C.rust}" stroke-width="3" stroke-dasharray="8 6"/>`);
  c.S.forEach((v, i) => o.push(dot(X(i + 1), Y(v), C.teal, 6.5)));
  o.push(g.labels, xTitle(g, 'n'));
  o.push(halo(X(8.4), Y(c.inf) - 14, `S∞ = ${c.inf}`, { size: 19, weight: 700, fill: C.rust, anchor: 'end' }));
}
export const figures = [ibfig('01-partial-sums', '## Why |r| < 1 is the condition',
  S(460, 'Partial sums closing in on S∞', o.join('\n')),
  'Two plots of partial sums Sₙ for n = 1 to 8. With first term 4 and ratio 1/2 the sums rise towards S∞ = 8. With first term 12 and ratio −1/3 the sums alternate above and below S∞ = 9, closing in.',
  'Partial sums of 4 + 2 + 1 + … rise towards 8; partial sums with u₁ = 12 and r = −1/3 alternate around 9.')];
