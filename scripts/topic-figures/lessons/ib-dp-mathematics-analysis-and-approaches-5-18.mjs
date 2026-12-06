// IB AA 5.18: classify first (separable / homogeneous / linear / none -> Euler), with the notes' four example equations.
import { C, S, ibfig, t, panel, arrow, badge, ck, near, ok, fits } from './_ib-aa-helpers.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-5-18';
// independent checks of the classification of each example
const F1 = (x, y) => x * y + x, F2 = (x, y) => (x * x - y * y) / (x * y), F3 = (x, y) => x * x - y / x, F4 = (x, y) => (x + y) ** 2;
const pts = [[1.3, 0.7], [2, 3], [0.5, 1.1]];
for (const [x, y] of pts) near(F1(x, y), x * (y + 1), 1e-12);                       // x(y + 1): separable
for (const [x, y] of pts) for (const l of [2, 3.7]) near(F2(l * x, l * y), F2(x, y), 1e-9); // lambda cancels: homogeneous
for (const [x, y] of pts) near(F3(x, y) + y / x, x * x, 1e-12);                     // y' + y/x = x^2: linear
for (const l of [2, 3]) ok(Math.abs(F4(l * 1, l * 2) - F4(1, 2)) > 1, 'F4 is not homogeneous');
// F4 not separable: g(x)h(y) form requires F(x1,y1)F(x2,y2) = F(x1,y2)F(x2,y1)
ok(Math.abs(F4(1, 1) * F4(2, 2) - F4(1, 2) * F4(2, 1)) > 1, 'F4 not separable');
ok(Math.abs(F2(1, 1) * F2(2, 2) - F2(1, 2) * F2(2, 1)) > 1e-6, 'F2 not separable');
const rows = [
  ['1', 'Separable?', 'F(x, y) = g(x)h(y)', 'dy/dx = xy + x = x(y + 1)', ['Separate variables,', 'integrate both sides']],
  ['2', 'Homogeneous?', 'F depends only on y/x', 'dy/dx = (x² − y²)/(xy)', ['Put y = vx, then', 'separate v and x']],
  ['3', 'Linear?', 'y′ + P(x)y = Q(x)', 'y′ + y/x = x²', ['Multiply by the', 'integrating factor']],
  ['4', 'None of these,', 'or a numerical value', 'dy/dx = (x + y)²', ['Euler\'s method', 'step by step']],
];
const o = [];
o.push(panel(40, 100, 820, 56, C.tealLight, C.panelEdge));
o.push(t(450, 136, 'First rearrange to dy/dx = F(x, y), then ask in order:', { size: 21, weight: 700, anchor: 'middle', fill: C.tealDark }));
const x1 = 30, w1 = 270, x2 = 328, w2 = 310, x3 = 666, w3 = 204, h = 96, gap = 16;
rows.forEach(([n, q, test, ex, meth], i) => {
  const y = 176 + i * (h + gap);
  o.push(panel(x1, y, w1, h)); o.push(badge(x1 + 38, y + h / 2, 22, n));
  o.push(t(x1 + 76, y + 40, fits(q, 21, w1 - 90, 700), { size: 21, weight: 700 }));
  o.push(t(x1 + 76, y + 70, fits(test, 16, w1 - 90), { size: 16, fill: C.muted }));
  o.push(arrow(x1 + w1 + 4, y + h / 2, x2 - 6, y + h / 2, { w: 3 }));
  o.push(panel(x2, y, w2, h, C.cream, C.panelEdge));
  o.push(t(x2 + w2 / 2, y + 36, 'Example', { size: 15, anchor: 'middle', fill: C.olive, weight: 700 }));
  o.push(t(x2 + w2 / 2, y + 66, fits(ex, 18, w2 - 16, 700), { size: 18, weight: 700, anchor: 'middle' }));
  o.push(arrow(x2 + w2 + 4, y + h / 2, x3 - 6, y + h / 2, { w: 3 }));
  o.push(panel(x3, y, w3, h, '#ffffff', C.tealDark));
  o.push(t(x3 + w3 / 2, y + 42, fits(meth[0], 16, w3 - 12, 700), { size: 16, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(t(x3 + w3 / 2, y + 68, fits(meth[1], 16, w3 - 12, 700), { size: 16, weight: 700, anchor: 'middle', fill: C.tealDark }));
});
export const figures = [ibfig('01-classify-first', '## Step one: decide what kind of equation it is',
  S(176 + 4 * (h + gap) + 10, 'First-order equations: classify, then choose the method', o.join('\n')),
  'A decision table for first-order differential equations. Separable, for example dy/dx = xy + x = x(y + 1), is solved by separating variables. Homogeneous, for example dy/dx = (x² − y²)/(xy), uses y = vx. Linear, for example y′ + y/x = x², uses an integrating factor. Anything else, such as dy/dx = (x + y)², is handled numerically by Euler\'s method.',
  'Classify first: separable, homogeneous or linear equations have an exact method; an equation such as dy/dx = (x + y)² is handled by Euler\'s method.')];
