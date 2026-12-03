// Cambridge A Level Economics 9708, 2.1 Demand and supply curves: movement along versus shift of a curve.
import { C, svg, axes, line, dash, dot, cap, t, arr, panel } from '../cambridge-a-economics-helpers.mjs';

export const slug = 'cambridge-a-level-economics-9708-demand-and-supply-curves';

function shifts() {
  const o = [];
  o.push(cap(250, 124, 'Movement along a curve', C.tealDark, 20, 'middle'));
  o.push(cap(700, 124, 'Shift of the curve', C.tealDark, 20, 'middle'));
  // left panel
  o.push(axes(70, 400, 360, 250, 'Quantity', 'Price'));
  o.push(line(100, 160, 360, 350, C.blue, 4.5));
  o.push(cap(366, 360, 'D', C.blue, 20));
  const sl = 190 / 260;
  const y1 = 160 + (170 - 100) * sl, y2 = 160 + (290 - 100) * sl;
  o.push(dash(70, y1, 170, y1)); o.push(dash(170, y1, 170, 400));
  o.push(dash(70, y2, 290, y2)); o.push(dash(290, y2, 290, 400));
  o.push(dot(170, y1)); o.push(dot(290, y2));
  o.push(t(60, y1 + 6, 'P1', { size: 16, weight: 700, anchor: 'end' }));
  o.push(t(60, y2 + 6, 'P2', { size: 16, weight: 700, anchor: 'end' }));
  o.push(t(170, 424, 'Q1', { size: 16, weight: 700, anchor: 'middle' }));
  o.push(t(290, 424, 'Q2', { size: 16, weight: 700, anchor: 'middle' }));
  o.push(arr(191, y1 - 8, 295, y2 - 28, 'teal'));
  o.push(t(312, y1 + 20, "The good's own price", { size: 15, weight: 700, fill: C.tealDark, anchor: 'start' }));
  o.push(t(312, y1 + 38, 'falls: extension', { size: 15, weight: 700, fill: C.tealDark, anchor: 'start' }));
  // right panel
  o.push(axes(520, 400, 360, 250, 'Quantity', 'Price'));
  const sl2 = 170 / 220;
  o.push(line(580, 160, 800, 330, C.blue, 4.5)); o.push(cap(806, 342, 'D0', C.blue, 18));
  o.push(line(650, 160, 870, 330, C.tealDark, 4.5)); o.push(cap(872, 352, 'D1', C.tealDark, 18));
  o.push(line(530, 160, 750, 330, C.rust, 4.5)); o.push(cap(722, 356, 'D2', C.rust, 18));
  const yy = 250;
  const xD0 = 580 + (yy - 160) / sl2, xD1 = xD0 + 70, xD2 = xD0 - 50;
  o.push(arr(xD0 + 4, yy, xD1 - 4, yy, 'teal'));
  o.push(arr(xD0 - 4, yy, xD2 + 4, yy, 'rust'));
  o.push(t(xD1 + 18, yy + 5, 'increase', { size: 15, weight: 700, fill: C.tealDark }));
  o.push(t(xD2 - 16, yy + 5, 'decrease', { size: 15, weight: 700, fill: C.rust, anchor: 'end' }));
  // test panel
  o.push(panel(30, 458, 840, 126, '#fff', C.panelEdge));
  o.push(cap(50, 488, "The one test: did the good's own price change first?", C.ink, 18));
  o.push(t(50, 518, 'Yes: movement along the curve. Say extension (more) or contraction (less) of quantity.', { size: 17 }));
  o.push(t(50, 546, 'No: shift of the curve. Say increase (right) or decrease (left) in demand or supply.', { size: 17 }));
  o.push(t(50, 574, 'A rightward shift means more is demanded (or supplied) at every price.', { size: 17, fill: C.tealDark, weight: 700 }));
  return svg(900, 610, 'Movement along a curve or shift of the curve?', o.join('\n'));
}

export const figures = [
  { name: '01-shift-or-movement', after: '## Shift or movement', svg: shifts(),
    alt: 'Two demand diagrams. On the left, a fall in the good\'s own price moves the quantity demanded along the same demand curve from Q1 to Q2: an extension. On the right, a rightward shift of the demand curve from D0 to D1 is an increase in demand and a leftward shift to D2 is a decrease. The test is whether the good\'s own price changed first.',
    caption: 'Own price changes move you along the curve; any other determinant shifts it.' },
];
