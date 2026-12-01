// Cambridge A Level Economics 9708, 7.1 Utility: how TU and MU relate. Curves are schematic, not data.
import { C, svg, axes, poly, sample, line, dash, dot, cap, t, panel } from '../cambridge-a-economics-helpers.mjs';

export const slug = 'cambridge-a-level-economics-9708-utility';

function tumu() {
  const o = [];
  const x0 = 100;
  const X = (q) => x0 + 45 * q;
  const TU = (q) => 40 * q - 2.5 * q * q, MU = (q) => 40 - 5 * q;
  const yTU = (q) => 300 - 1.1 * TU(q);
  const yMU = (q) => 470 - 3 * MU(q);
  o.push(axes(x0, 300, 500, 200, '', 'Total utility (TU)'));
  o.push(poly(sample(yTU, 0, 10, 60).map(([q, y]) => [X(q), y]), C.tealDark, 4.5));
  o.push(cap(X(10) + 8, yTU(10) + 4, 'TU', C.tealDark, 20));
  // MU panel
  o.push(`<line x1="${x0}" y1="470" x2="${x0 + 500}" y2="470" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`);
  o.push(`<line x1="${x0}" y1="530" x2="${x0}" y2="342" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`);
  o.push(cap(x0 - 14, 332, 'Marginal utility (MU)', C.ink, 18));
  o.push(t(x0 + 500, 558, 'Quantity consumed', { size: 18, weight: 700, anchor: 'end' }));
  o.push(line(X(0), yMU(0), X(10), yMU(10), C.rust, 4.5));
  o.push(cap(X(10) + 8, yMU(10) + 4, 'MU', C.rust, 20));
  // marker at q* = 8
  o.push(dash(X(8), yTU(8), X(8), 470, C.muted, 2));
  o.push(dot(X(8), yTU(8), C.mustard, 8)); o.push(dot(X(8), 470, C.mustard, 8));
  o.push(t(X(8) - 12, yTU(8) - 14, 'TU maximum', { size: 15, weight: 700, anchor: 'end' }));
  o.push(t(X(8) - 14, 494, 'MU = 0', { size: 15, weight: 700, anchor: 'end' }));
  o.push(t(X(3), 500, 'MU positive: TU rising', { size: 14, anchor: 'middle', fill: C.tealDark, weight: 700 }));
  o.push(t(X(9.2), 438, 'MU &lt; 0:', { size: 14, anchor: 'middle', fill: C.rust, weight: 700 }));
  o.push(t(X(9.2), 454, 'TU falls', { size: 14, anchor: 'middle', fill: C.rust, weight: 700 }));
  // side panel
  o.push(panel(660, 130, 215, 300, '#fff', C.panelEdge));
  const L = [
    ['MU positive:', 700, C.ink], ['TU rising.', 400, C.ink], ['MU = 0:', 700, C.ink], ['TU at its maximum.', 400, C.ink], ['MU negative:', 700, C.ink], ['TU falling.', 400, C.ink], ['', 400, C.ink],
    ['MU falling with each', 700, C.rust], ['extra unit: diminishing', 700, C.rust], ['marginal utility.', 700, C.rust],
  ];
  L.forEach(([s, wt, fl], i) => s && o.push(t(676, 164 + i * 26, s, { size: 15, weight: wt, fill: fl })));
  return svg(900, 584, 'Total and marginal utility', o.join(''));
}

export const figures = [
  { name: '01-tu-and-mu', after: '## 7.1.1 Total and marginal utility: calculating in both directions', svg: tumu(),
    alt: 'Two aligned graphs. Marginal utility falls with each extra unit, crossing zero. Total utility rises while marginal utility is positive, reaches its maximum where marginal utility is zero, and falls when marginal utility is negative.',
    caption: 'TU rises while MU is positive, peaks where MU = 0 and falls when MU is negative.' },
];
