// Cobb Candles break-even chart.
import { C, svg, t, fin, rect, line, dot, dash, arrow } from './_ocr-bus-afin-helpers.mjs';

export const slug = 'ocr-a-level-business-h431-break-even-analysis';

function build() {
  const x0 = 130, y0 = 485, W = 560, H = 330;
  const X = (q) => x0 + (W * q) / 10000;
  const Y = (v) => y0 - (H * v) / 120000;
  const o = [];
  // areas
  o.push(`<polygon points="${X(0)},${Y(0)} ${X(0)},${Y(42000)} ${X(6000)},${Y(72000)}" fill="#f3d9c8" opacity="0.9"/>`);
  o.push(`<polygon points="${X(6000)},${Y(72000)} ${X(10000)},${Y(92000)} ${X(10000)},${Y(120000)}" fill="${C.teal}" opacity="0.9"/>`);
  // axes
  o.push(`<line x1="${x0}" y1="${y0}" x2="${x0 + W + 20}" y2="${y0}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`);
  o.push(`<line x1="${x0}" y1="${y0}" x2="${x0}" y2="${y0 - H - 24}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`);
  for (let q = 0; q <= 10000; q += 2000) {
    o.push(line(X(q), y0, X(q), y0 + 7, C.ink, 2));
    o.push(t(X(q), y0 + 26, q.toLocaleString('en-GB'), { size: 14, anchor: 'middle', fill: C.muted }));
  }
  for (let v = 0; v <= 120000; v += 20000) {
    o.push(line(x0 - 7, Y(v), x0, Y(v), C.ink, 2));
    if (v) o.push(t(x0 - 12, Y(v) + 5, v.toLocaleString('en-GB'), { size: 14, anchor: 'end', fill: C.muted }));
  }
  o.push(t(x0 - 12, Y(0) + 5, '0', { size: 14, anchor: 'end', fill: C.muted }));
  o.push(t(x0 - 40, y0 - H - 40, 'Costs and revenue (£)', { size: 17, weight: 700 }));
  o.push(t(X(2500), y0 + 60, 'Output (candles a year)', { size: 17, weight: 700, anchor: 'middle' }));
  // lines
  o.push(line(X(0), Y(42000), X(10000), Y(42000), C.olive, 3).replace('/>', ' stroke-dasharray="8 6"/>'));
  o.push(line(X(0), Y(42000), X(10000), Y(92000), C.rust, 4));
  o.push(line(X(0), Y(0), X(10000), Y(120000), C.tealDark, 4));
  o.push(t(X(10000) + 10, Y(120000) + 5, 'Total revenue', { size: 16, weight: 700, fill: C.tealDark }));
  o.push(t(X(10000) + 10, Y(92000) + 5, 'Total cost', { size: 16, weight: 700, fill: C.rust }));
  o.push(t(X(10000) + 10, Y(42000) + 5, 'Fixed cost', { size: 16, weight: 700, fill: C.olive }));
  // break-even
  o.push(dash(X(6000), Y(72000), X(6000), y0));
  o.push(dash(x0, Y(72000), X(6000), Y(72000)));
  o.push(dot(X(6000), Y(72000)));
  o.push(t(X(6000) - 16, Y(72000) - 30, 'Break-even:', { size: 16, weight: 700, anchor: 'end' }));
  o.push(t(X(6000) - 16, Y(72000) - 11, '6,000 candles, £72,000', { size: 16, weight: 700, anchor: 'end' }));
  // planned output
  o.push(dash(X(8000), Y(96000), X(8000), y0));
  // margin of safety bracket below tick labels
  const ym = y0 + 52;
  o.push(arrow((X(6000) + X(8000)) / 2, ym, X(8000) - 1, ym, { color: C.olive, w: 3, marker: 'ahO' }));
  o.push(arrow((X(6000) + X(8000)) / 2, ym, X(6000) + 1, ym, { color: C.olive, w: 3, marker: 'ahO' }));
  o.push(line(X(6000), y0 + 34, X(6000), ym + 8, C.olive, 2));
  o.push(line(X(8000), y0 + 34, X(8000), ym + 8, C.olive, 2));
  o.push(t((X(6000) + X(8000)) / 2, ym + 30, 'Margin of safety: 2,000 candles', { size: 16, weight: 700, anchor: 'middle', fill: C.olive }));
  o.push(t((X(6000) + X(8000)) / 2, ym + 50, '(planned sales 8,000)', { size: 15, anchor: 'middle', fill: C.olive }));
  // wedge labels
  o.push(t(X(1100), Y(21000) - 4, 'Loss', { size: 17, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(t(X(9000), Y(98000), 'Profit', { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark }));
  return fin('Break-even chart: Cobb Candles', o, y0 + 132, [
    'Price £12, variable cost £5, fixed costs £42,000: contribution per candle £7.',
    'Break-even output = £42,000 ÷ £7 = 6,000 candles; revenue £72,000.',
    'Profit at 8,000 candles = (£7 × 8,000) − £42,000 = £14,000.',
    'Margin of safety = 8,000 − 6,000 = 2,000 candles, 25% of planned sales.',
  ]);
}

export const figures = [
  { name: '01-cobb-graph', after: '## The graph', svg: build(),
    alt: 'Break-even chart for Cobb Candles with output in candles on the horizontal axis and costs and revenue in pounds on the vertical axis. Fixed cost is a horizontal line at 42,000 pounds. The total cost line starts at 42,000 and rises by 5 pounds per candle. The total revenue line starts at the origin and rises by 12 pounds per candle. They cross at the break-even point of 6,000 candles and 72,000 pounds. Left of that is a loss area and right of it a profit area. Planned sales of 8,000 candles give a margin of safety of 2,000 candles and a profit of 14,000 pounds.',
    caption: 'Break-even chart for Cobb Candles: break-even at 6,000 candles (£72,000), planned sales of 8,000, margin of safety 2,000 candles.' },
];
