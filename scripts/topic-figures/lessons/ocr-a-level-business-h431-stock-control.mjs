// Figure for OCR A Level Business H431, Stock control: Hendry Paints stock control chart (usage 40 a day, lead time 5 days, buffer 150, reorder quantity 500).
import { C, t, rect, line, dot, dash, axes, fin } from './_aqa-a-business-helpers.mjs';

export const slug = 'ocr-a-level-business-h431-stock-control';

// Printed inputs; everything else computed and checked.
const usage = 40, lead = 5, buffer = 150, roq = 500;
const rol = buffer + usage * lead, max = rol + roq - usage * lead, cycle = roq / usage, tOrder = (max - rol) / usage;
if (rol !== 350 || max !== 650 || cycle !== 12.5 || tOrder !== 7.5) throw new Error('arithmetic check failed');

function chart() {
  const o = [];
  const x0 = 120, y0 = 520, pw = 700, ph = 380;
  const dmax = 27;
  const X = (d) => x0 + (d / dmax) * pw;
  const Y = (v) => y0 - v * 0.46;
  o.push(axes(x0, y0, pw + 40, ph, '', 'Stock (tins)'));
  o.push(t(x0 + pw + 36, y0 + 58, 'Time (days)', { size: 18, weight: 700, anchor: 'end' }));
  [[0, '0'], [tOrder, '7.5'], [cycle, '12.5'], [cycle + tOrder, '20'], [2 * cycle, '25']].forEach(([d, s]) => {
    o.push(line(X(d), y0, X(d), y0 + 7, C.ink, 2));
    o.push(t(X(d), y0 + 26, s, { size: 14, anchor: 'middle', fill: C.muted }));
  });
  [[0, '0'], [buffer, '150'], [rol, '350'], [max, '650']].forEach(([v, s]) => o.push(t(x0 - 12, Y(v) + 5, s, { size: 14, anchor: 'end', fill: C.muted })));
  // horizontal reference lines (labels sit above the lines, clear of the stock line)
  o.push(dash(x0, Y(max), X(2 * cycle), Y(max), C.olive, 2.5));
  o.push(dash(x0, Y(rol), X(2 * cycle), Y(rol), C.blue, 2.5));
  o.push(dash(x0, Y(buffer), X(2 * cycle), Y(buffer), C.rust, 2.5));
  o.push(t(X(2 * cycle) - 14, Y(max) - 8, 'Maximum stock 650', { size: 15, weight: 700, anchor: 'end', fill: C.olive }));
  o.push(t(x0 + 10, Y(rol) + 22, 'Reorder level 350', { size: 15, weight: 700, fill: C.blue }));
  o.push(t(x0 + 10, Y(buffer) - 8, 'Buffer stock 150', { size: 15, weight: 700, fill: C.rust }));
  // stock line: two cycles
  const pts = [[0, max], [cycle, buffer], [cycle, max], [2 * cycle, buffer], [2 * cycle, max]];
  o.push(`<polyline points="${pts.map(([d, v]) => `${X(d)},${Y(v)}`).join(' ')}" fill="none" stroke="${C.tealDark}" stroke-width="4.5" stroke-linejoin="round"/>`);
  o.push(dot(X(tOrder), Y(rol), C.mustard, 9));
  o.push(t(X(tOrder) + 14, Y(rol) - 16, 'Order placed', { size: 15, weight: 700 }));
  o.push(t(X(cycle) - 14, Y(560), 'Delivery of 500', { size: 15, weight: 700, anchor: 'end' }));
  // lead time bracket under the buffer line
  const by = Y(70);
  o.push(`<path d="M${X(tOrder)} ${by - 8} V${by} H${X(cycle)} V${by - 8}" fill="none" stroke="${C.ink}" stroke-width="2.5"/>`);
  o.push(dash(X(tOrder), Y(rol) + 12, X(tOrder), by - 8, C.ink, 2));
  o.push(t((X(tOrder) + X(cycle)) / 2, by + 22, 'Lead time 5 days', { size: 15, weight: 700, anchor: 'middle' }));
  const y = y0 + 84;
  return fin('Stock control chart: Hendry Paints (invented)', o, y, [
    'Reorder level = 150 + 40 × 5 = 350. Maximum stock = 350 + 500 − 200 = 650.',
    'Usage is 40 tins a day, so stock falls from 650 to 150 in 500 ÷ 40 = 12.5 days.',
    'The order is placed at day 7.5, when stock reaches 350; delivery comes 5 days later.',
  ]);
}

export const figures = [
  { name: '01-stock-chart', after: '### Worked example 1: constructing the chart', svg: chart(),
    alt: 'Stock control chart for Hendry Paints with time in days on the horizontal axis and stock in tins on the vertical axis. Stock falls at 40 tins a day from a maximum of 650 to a buffer of 150 over 12.5 days, then jumps back to 650 on delivery, and the cycle repeats. The reorder level is 350, reached on day 7.5 when the order is placed. The lead time is 5 days, from day 7.5 to day 12.5.',
    caption: 'Stock control chart: buffer 150, reorder level 350, maximum 650, lead time 5 days.' },
];
