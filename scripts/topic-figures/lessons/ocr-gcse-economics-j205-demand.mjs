// Figure for OCR GCSE Economics J205, Demand (2.2). Movement along a demand curve versus a shift of the whole curve; no numbers.
import { C, svg, t, axes, dash, line, dot, card, arrow, W, px, py } from '../ocr-gcse-economics-helpers.mjs';

export const slug = 'ocr-gcse-economics-j205-demand';

function diagram() {
  const o = [];
  o.push(axes(110, 440, 480, 340, 'Quantity', 'Price'));
  const D = (u) => 0.95 - 0.8 * u;
  const D1 = (u) => 0.95 - 0.8 * (u - 0.22);
  o.push(line(px(0.1), py(D(0.1)), px(0.75), py(D(0.75)), C.blue, 4));
  o.push(line(px(0.32), py(D1(0.32)), px(0.97), py(D1(0.97)), C.rust, 4));
  o.push(t(px(0.75) + 8, py(D(0.75)) + 20, 'D', { size: 22, weight: 700, fill: C.blue }));
  o.push(t(px(0.97) - 10, py(D1(0.97)) + 28, 'D1', { size: 22, weight: 700, fill: C.rust }));
  const ua = 0.28, ub = 0.5;
  o.push(dash(110, py(D(ua)), px(ua), py(D(ua))), dash(px(ua), py(D(ua)), px(ua), 440));
  o.push(dash(110, py(D(ub)), px(ub), py(D(ub))), dash(px(ub), py(D(ub)), px(ub), 440));
  o.push(dot(px(ua), py(D(ua)), C.mustard), dot(px(ub), py(D(ub)), C.mustard));
  o.push(t(px(ua) - 16, py(D(ua)) + 26, 'A', { size: 18, weight: 700, anchor: 'end' }));
  o.push(t(px(ub) - 16, py(D(ub)) + 26, 'B', { size: 18, weight: 700, anchor: 'end' }));
  o.push(arrow(px(0.6) + 14, py(D(0.6)), px(0.82) - 14, py(D(0.6)), { color: C.rust, marker: 'ahR', w: 4 }));
  const cx = 640, cw = 240;
  const c1 = card(cx, 110, cw, { title: 'Movement along D (A to B)', body: ["The good's own price changes.", 'Price falls: extension in demand.', 'Price rises: contraction in demand.'], fill: C.tealLight, edge: C.tealDark, tsize: 18, bsize: 15 });
  const c2 = card(cx, 110 + c1.h + 18, cw, { title: 'Shift of the curve (D to D1)', body: ["Something other than the good's own price changes.", 'Shift right: increase in demand.', 'Shift left: decrease in demand.'], fill: '#f3d9c8', edge: C.rust, tsize: 18, bsize: 15 });
  const c3 = card(cx, 110 + c1.h + c2.h + 36, cw, { title: 'Shift factors', body: ['Income; price of substitutes or complements; tastes; advertising; population; seasons and weather.'], fill: C.cream, edge: C.olive, tsize: 18, bsize: 15 });
  o.push(c1.svg, c2.svg, c3.svg);
  return svg(W, Math.max(560, 110 + c1.h + c2.h + c3.h + 36 + 24), 'Movement along or shift of demand?', o.join('\n'));
}

export const figures = [{
  name: '01-movement-or-shift',
  after: '## Movements along versus shifts',
  svg: diagram(),
  alt: "Demand curve D with two points A and B showing a movement along the curve when the good's own price changes, and a second curve D1 to the right showing an increase in demand when another factor changes.",
  caption: "A change in the good's own price moves along the curve; any other factor shifts the whole curve.",
}];
