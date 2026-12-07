// Figure for OCR A Level Business H431: external influences on operations management (Hobbs Plastics profit bridge).
import { C, svg, t, rect, dash, lines, eq } from './_ocr-bus-12-helpers.mjs';

export const slug = 'ocr-a-level-business-h431-external-influences-on-operations-management';

const wage = 0.06 * 660000, resinHi = 440000 / 1.2, resinLo = 440000 / 1.1, fx = resinLo - resinHi, profit = 150000 - wage - fx;
eq(wage, 39600, 'wage'); eq(Math.round(resinHi), 366667, 'resin1'); eq(Math.round(resinLo), 400000, 'resin2');
eq(Math.round(fx), 33333, 'fx'); eq(Math.round(profit), 77067, 'profit'); eq(Math.round(fx / resinHi * 1000) / 10, 9.1, 'pct');

function fig() {
  const base = 430, k = 250 / 150000, bw = 150, xs = [60, 255, 450, 645];
  const y = (v) => base - v * k;
  const o = [];
  o.push(`<line x1="40" y1="${base}" x2="860" y2="${base}" stroke="${C.ink}" stroke-width="3"/>`);
  const v1 = 150000, v2 = v1 - wage, v3 = v2 - fx;
  o.push(rect(xs[0], y(v1), bw, v1 * k, C.teal, C.tealDark, 3, 6));
  o.push(rect(xs[1], y(v1), bw, wage * k, '#f3d9c8', C.rust, 3, 6));
  o.push(rect(xs[2], y(v2), bw, fx * k, '#f3d9c8', C.rust, 3, 6));
  o.push(rect(xs[3], y(v3), bw, v3 * k, C.teal, C.tealDark, 3, 6));
  // connectors in the gaps only
  [[0, v1], [1, v2], [2, v3]].forEach(([i, v]) => o.push(dash(xs[i] + bw + 3, y(v), xs[i + 1] - 3, y(v), C.muted, 2)));
  const lab = (i, yy, s) => o.push(t(xs[i] + bw / 2, yy, s, { size: 20, weight: 700, anchor: 'middle' }));
  lab(0, y(v1) + 34, '£150,000');
  lab(1, y(v1) + 42, '−£39,600');
  lab(2, y(v2) + 38, '−£33,333');
  lab(3, y(v3) + 34, '£77,067');
  const cap = (i, ls) => o.push(lines(xs[i] + bw / 2, base + 30, ls, { size: 15, anchor: 'middle', weight: 400 }));
  cap(0, ['Base profit']);
  cap(1, ['Minimum wage up 6%', '6% × £660,000']);
  cap(2, ['Pound falls from', '€1.20 to €1.10', 'resin €440,000:', '£366,667 to £400,000']);
  cap(3, ['Profit after both', 'changes']);
  o.push(t(450, 128, 'Hobbs Plastics: two external changes together almost halve profit', { size: 19, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(t(450, 572, '£150,000 − £39,600 − £33,333 = £77,067. The resin cost rises by 9.1%.', { size: 16, anchor: 'middle', fill: C.muted }));
  return svg(900, 600, 'Two external changes cut profit', o.join(''));
}

export const figures = [
  { name: '01-profit-bridge', after: '## Worked example 2: an economic change (exchange rate)', svg: fig(),
    alt: 'Profit bridge for Hobbs Plastics. Base profit 150,000 pounds; a 6 percent minimum wage rise on a 660,000 pound wage bill takes off 39,600 pounds; a fall in the pound from 1.20 to 1.10 euros raises the 440,000 euro resin bill from 366,667 pounds to 400,000 pounds, taking off 33,333 pounds; profit after both changes is 77,067 pounds.',
    caption: 'Hobbs Plastics: a wage rise and a falling pound together cut profit from £150,000 to £77,067.' },
];
