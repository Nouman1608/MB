import { make, C, svg, box, tx, ln, strip, wrap, lines, LH } from '../cambridge-a-business-helpers.mjs';
const m = make('cambridge-a-level-business-9609-costs');
export const slug = m.slug;
export const figures = m.figures;

{
  // Conceptual (not to scale) break-even chart. q is 0-400 px of output; FC 90, TC = 90 + 0.4q, revenue = 0.9q
  const x0 = 70, y0 = 470, Q = 380;
  const X = (q) => x0 + q, Y = (v) => y0 - v;
  const tc = (q) => 90 + 0.4 * q, rv = (q) => 0.9 * q;
  const qb = 90 / 0.5; // crossing
  let b = '';
  // shading
  b += `<polygon points="${X(0)},${Y(0)} ${X(0)},${Y(90)} ${X(qb)},${Y(rv(qb))}" fill="${C.rust}" fill-opacity="0.15"/>`;
  b += `<polygon points="${X(qb)},${Y(rv(qb))} ${X(Q)},${Y(tc(Q))} ${X(Q)},${Y(rv(Q))}" fill="${C.grass}" fill-opacity="0.25"/>`;
  // axes
  b += `<line x1="${x0}" y1="${y0}" x2="${x0 + Q + 20}" y2="${y0}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`;
  b += `<line x1="${x0}" y1="${y0}" x2="${x0}" y2="${y0 - 330}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`;
  b += tx(x0 + Q / 2, y0 + 54, 'Output', { size: 18, weight: 700, anchor: 'middle' });
  b += tx(x0 - 14, y0 - 346, 'Costs and revenue ($)', { size: 18, weight: 700 });
  // lines
  b += ln(X(0), Y(90), X(Q), Y(90), { color: C.rockDark, w: 3.5 });
  b += ln(X(0), Y(90), X(Q), Y(tc(Q)), { color: C.rust, w: 3.5 });
  b += ln(X(0), Y(0), X(Q), Y(rv(Q)), { color: C.blue, w: 3.5 });
  b += tx(X(Q) + 10, Y(rv(Q)) + 6, 'Revenue', { size: 16, weight: 700, fill: C.blue });
  b += tx(X(Q) + 10, Y(tc(Q)) + 6, 'Total costs', { size: 16, weight: 700, fill: C.rust });
  b += tx(X(Q) + 10, Y(90) + 6, 'Fixed costs', { size: 16, weight: 700, fill: C.olive });
  // break-even point
  b += ln(X(qb), Y(rv(qb)), X(qb), y0, { color: C.ink, w: 2, dash: '6 6' });
  b += `<circle cx="${X(qb)}" cy="${Y(rv(qb))}" r="9" fill="${C.mustard}" stroke="${C.ink}" stroke-width="2.5"/>`;
  b += tx(X(qb), y0 + 24, 'Break-even output', { size: 16, weight: 700, anchor: 'middle' });
  b += tx(X(qb) - 12, Y(rv(qb)) - 24, 'Break-even point', { size: 16, weight: 700, anchor: 'end' });
  b += tx(X(10), Y(64), 'Loss', { size: 16, weight: 700, fill: C.rust });
  b += tx(X(305), Y(256), 'Profit', { size: 16, weight: 700, fill: C.tealDark });
  // right panel
  const px = 590, pw = 280;
  b += tx(px, 116, 'What shifts break-even', { size: 19, weight: 700 });
  const items = [
    ['Price up', 'Revenue line steeper; break-even falls'],
    ['Price down', 'Revenue line flatter; break-even rises'],
    ['Fixed costs up', 'Total cost line shifts up; break-even rises'],
    ['Variable cost up', 'Total cost line steeper; break-even rises'],
  ];
  let y = 134;
  items.forEach(([h, d]) => {
    const dl = wrap(d, pw - 32, 16);
    const ih = 22 + 4 + dl.length * LH(16) + 18;
    b += box(px, y, pw, ih, C.panel, C.panelEdge);
    b += tx(px + 16, y + 28, h, { size: 18, weight: 700 });
    b += lines(px + 16, y + 28 + 26, dl, { size: 16, fill: C.muted });
    y += ih + 12;
  });
  const yS = Math.max(y, y0 + 70) + 6;
  const s = strip(yS, 'Break-even output', 'Fixed costs ÷ contribution per unit (round up). To the right of the crossing the business makes a profit; to the left, a loss.');
  b += s.s;
  m.add('01-break-even-chart',
    svg(900, Math.ceil(yS + s.h + 28), 'The break-even chart', b),
    'A break-even chart, not to scale. The fixed cost line is flat, the total cost line starts at fixed costs, and the revenue line starts at zero. They cross at the break-even point: to the left is a loss and to the right a profit. A higher price makes the revenue line steeper and lowers break-even; a lower price raises it; higher fixed or variable costs raise it.',
    'Where revenue crosses total costs is break-even; right of it is profit, left of it is loss.',
    '## Break-even: interpreting changes');
}
