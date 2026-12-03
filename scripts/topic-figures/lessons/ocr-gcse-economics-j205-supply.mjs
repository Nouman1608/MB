// Figure for OCR GCSE Economics J205, Supply (2.3). Movement along a supply curve versus shifts of the curve, and the conditions of supply; no numbers.
import { C, svg, t, axes, dash, line, dot, card, arrow, W, px, py } from '../ocr-gcse-economics-helpers.mjs';

export const slug = 'ocr-gcse-economics-j205-supply';

function diagram() {
  const o = [];
  o.push(axes(110, 440, 480, 340, 'Quantity', 'Price'));
  const S = (u) => 0.1 + 0.7 * u;
  const S1 = (u) => 0.1 + 0.7 * (u - 0.2); // increase: shift right
  const S2 = (u) => 0.1 + 0.7 * (u + 0.2); // decrease: shift left
  o.push(line(px(0.3), py(S(0.3)), px(0.95), py(S(0.95)), C.tealDark, 4));
  o.push(line(px(0.45), py(S1(0.45)), px(1.0), py(S1(1.0)), C.blue, 4));
  o.push(line(px(0.05), py(S2(0.05)), px(0.62), py(S2(0.62)), C.rust, 4));
  o.push(t(px(0.95) + 8, py(S(0.95)) + 6, 'S', { size: 22, weight: 700, fill: C.tealDark }));
  o.push(t(px(1.0) + 6, py(S1(1.0)) + 26, 'S1', { size: 22, weight: 700, fill: C.blue }));
  o.push(t(px(0.05) - 4, py(S2(0.05)) + 32, 'S2', { size: 22, weight: 700, fill: C.rust }));
  const ua = 0.5, ub = 0.7;
  o.push(dash(110, py(S(ua)), px(ua), py(S(ua))), dash(px(ua), py(S(ua)), px(ua), 440));
  o.push(dash(110, py(S(ub)), px(ub), py(S(ub))), dash(px(ub), py(S(ub)), px(ub), 440));
  o.push(dot(px(ua), py(S(ua)), C.mustard), dot(px(ub), py(S(ub)), C.mustard));
  o.push(t(px(ua) + 14, py(S(ua)) + 28, 'A', { size: 18, weight: 700 }));
  o.push(t(px(ub) + 14, py(S(ub)) + 28, 'B', { size: 18, weight: 700 }));
  const cx = 640, cw = 240;
  const c1 = card(cx, 110, cw, { title: 'Movement along S (A to B)', body: ["The good's own price changes.", 'Price rises: extension in supply.', 'Price falls: contraction in supply.'], fill: C.tealLight, edge: C.tealDark, tsize: 18, bsize: 15 });
  const c2 = card(cx, 110 + c1.h + 16, cw, { title: 'Shift right (S1): increase', body: ['Better technology or higher productivity; a subsidy; more firms.'], fill: '#dbe6f4', edge: C.blue, tsize: 18, bsize: 15 });
  const c3 = card(cx, 110 + c1.h + c2.h + 32, cw, { title: 'Shift left (S2): decrease', body: ['Higher wages, materials or energy costs; an indirect tax; bad weather or disease.'], fill: '#f3d9c8', edge: C.rust, tsize: 18, bsize: 15 });
  o.push(c1.svg, c2.svg, c3.svg);
  return svg(W, Math.max(560, 110 + c1.h + c2.h + c3.h + 32 + 24), 'Movement along or shift of supply?', o.join('\n'));
}

export const figures = [{
  name: '01-movement-or-shift',
  after: '## Movements along and shifts',
  svg: diagram(),
  alt: "Supply curve S with points A and B showing a movement along the curve when the good's own price changes, a curve S1 to the right for an increase in supply, and a curve S2 to the left for a decrease in supply, with the conditions of supply that cause each shift.",
  caption: "A change in the good's own price moves along the supply curve; changes in the conditions of supply shift it.",
}];
