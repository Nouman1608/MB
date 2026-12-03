// Cambridge A Level Economics 9708, 7.3 Efficiency and market failure: the two static efficiency conditions.
import { C, svg, axes, poly, sample, dash, dot, cap, t, panel } from '../cambridge-a-economics-helpers.mjs';

export const slug = 'cambridge-a-level-economics-9708-efficiency-and-market-failure';

function costs() {
  const o = [];
  const x0 = 90, y0 = 470, w = 470, h = 340;
  o.push(axes(x0, y0, w, h, 'Output', 'Costs, price'));
  const A = 60, B = 0.0016, q0 = 250, k = 1.05;
  const ac = (q) => y0 - k * (A + B * (q - q0) ** 2) - 60;
  const mc = (q) => y0 - k * (A + B * (q - q0) ** 2 + 2 * B * q * (q - q0)) - 60;
  o.push(poly(sample((q) => ac(q) , 70, 400, 60).map(([q, y]) => [x0 + q, y]), C.blue, 4.5));
  o.push(poly(sample((q) => mc(q), 70, 392, 60).map(([q, y]) => [x0 + q, y]), C.rust, 4.5));
  const xm = x0 + q0, ym = ac(q0);
  o.push(dash(x0, ym, xm, ym)); o.push(dash(xm, ym, xm, y0));
  o.push(dot(xm, ym));
  o.push(cap(x0 + 408, ac(400) + 4, 'AC', C.blue, 20));
  o.push(cap(x0 + 398, mc(392) - 6, 'MC', C.rust, 20));
  o.push(t(xm, y0 + 28, 'Q*', { size: 18, weight: 700, anchor: 'middle' }));
  o.push(t(x0 - 12, ym + 6, 'P', { size: 18, weight: 700, anchor: 'end' }));
  o.push(cap(xm + 12, ym + 34, 'P = MC = minimum AC', C.ink, 16));
  // right panel
  o.push(panel(590, 130, 285, 340, '#fff', C.panelEdge));
  o.push(cap(606, 162, 'Productive efficiency', C.blue, 17));
  o.push(t(606, 186, 'Lowest possible average', { size: 15 }));
  o.push(t(606, 206, 'cost: MC = AC, at the', { size: 15 }));
  o.push(t(606, 226, 'minimum of the AC curve.', { size: 15 }));
  o.push(cap(606, 268, 'Allocative efficiency', C.rust, 17));
  o.push(t(606, 292, 'P = MC: price shows the', { size: 15 }));
  o.push(t(606, 312, 'value of the last unit to', { size: 15 }));
  o.push(t(606, 332, 'consumers, MC the value', { size: 15 }));
  o.push(t(606, 352, 'of the resources used.', { size: 15 }));
  o.push(cap(606, 394, 'Perfect competition,', C.tealDark, 16));
  o.push(cap(606, 414, 'long run: entry pushes', C.tealDark, 16));
  o.push(cap(606, 434, 'price down to minimum', C.tealDark, 16));
  o.push(cap(606, 454, 'AC, so both hold.', C.tealDark, 16));
  o.push(panel(30, 540, 840, 44, '#fff', C.panelEdge));
  o.push(t(450, 568, 'MC below AC pulls AC down; MC above AC pulls it up. That is why MC cuts AC at its minimum.', { size: 16, anchor: 'middle' }));
  return svg(900, 610, 'Productive and allocative efficiency', o.join('\n'));
}

export const figures = [
  { name: '01-efficiency-conditions', after: '## 7.3.1 and 7.3.2 Two kinds of static efficiency', svg: costs(),
    alt: 'Cost diagram with a U-shaped average cost curve and a marginal cost curve that cuts it at its lowest point. At that output, marginal cost equals average cost (productive efficiency). A price equal to marginal cost is allocative efficiency; in the long run in perfect competition price, marginal cost and minimum average cost are all equal.',
    caption: 'MC cuts AC at its minimum (productive efficiency); P = MC is allocative efficiency.' },
];
