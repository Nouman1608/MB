// Figures for OCR A Level Business H431, Location and logistics: in-house fleet against external provider (Tarn Interiors).
import { C, svg, t, rect, line, dot, axes, fin, num } from './_ocr-bus-1-helpers.mjs';

export const slug = 'ocr-a-level-business-h431-location-and-logistics';

function breakEven() {
  const o = [];
  const x0 = 130, y0 = 470, pw = 600, ph = 330;
  const xmax = 30000, ymax = 230000;
  const X = (v) => x0 + (v / xmax) * pw;
  const Y = (v) => y0 - (v / ymax) * ph;
  const inh = (q) => 132000 + 0.75 * q;
  const ext = (q) => 7.2 * q;
  // grid and ticks
  [0, 50000, 100000, 150000, 200000].forEach((v) => {
    o.push(line(x0 - 8, Y(v), x0, Y(v), C.ink, 2));
    o.push(t(x0 - 14, Y(v) + 6, v ? '£' + num(v) : '0', { size: 15, anchor: 'end', fill: C.muted }));
  });
  [0, 10000, 20000, 30000].forEach((v) => {
    o.push(line(X(v), y0, X(v), y0 + 8, C.ink, 2));
    o.push(t(X(v), y0 + 28, num(v), { size: 15, anchor: 'middle', fill: C.muted }));
  });
  o.push(axes(x0, y0, pw + 60, ph + 40, '', 'Annual cost'));
  o.push(t(x0 + pw + 60, y0 + 56, 'Deliveries a year', { size: 18, weight: 700, anchor: 'end' }));
  // lines
  o.push(line(X(0), Y(inh(0)), X(30000), Y(inh(30000)), C.tealDark, 5));
  o.push(line(X(0), Y(0), X(30000), Y(ext(30000)), C.rust, 5));
  const be = 132000 / (7.2 - 0.75);
  o.push(dot(X(be), Y(ext(be)), C.mustard, 10));
  // labels
  o.push(t(X(0) + 12, Y(inh(0)) - 30, 'In-house: £132,000 fixed + £0.75 a delivery', { size: 16, weight: 700, fill: C.tealDark }));
  o.push(t(X(30000) - 8, Y(ext(30000)) - 14, 'External: £7.20 a delivery', { size: 16, weight: 700, fill: C.rust, anchor: 'end' }));
  o.push(t(X(be) + 16, Y(ext(be)) + 38, 'Break-even', { size: 16, weight: 700 }));
  o.push(t(X(be) + 16, Y(ext(be)) + 58, '20,465 deliveries', { size: 16, weight: 700 }));
  o.push(t(X(17000), Y(45000), 'Below break-even: external cheaper.', { size: 15, fill: C.muted }));
  o.push(t(X(17000), Y(45000) + 20, 'Above break-even: in-house cheaper.', { size: 15, fill: C.muted }));
  return fin('Own fleet or external provider: break-even', o, 550, [
    'Break-even = fixed cost ÷ (external price − in-house cost per delivery).',
    '£132,000 ÷ (£7.20 − £0.75) = 20,465 deliveries.',
    'Tarn Interiors (invented figures).',
  ]);
}

export const figures = [
  { name: '01-fleet-breakeven', after: '### Worked example 2: own delivery fleet or an external provider', svg: breakEven(),
    alt: 'Line graph of annual cost against deliveries a year. The in-house fleet line starts at £132,000 and rises by £0.75 a delivery. The external provider line starts at zero and rises by £7.20 a delivery. The lines cross at the break-even point of 20,465 deliveries. Below it the external provider is cheaper; above it the in-house fleet is cheaper.',
    caption: 'In-house fleet against external provider: break-even at 20,465 deliveries (Tarn Interiors, invented figures).' },
];
