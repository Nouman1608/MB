// Figures for AQA A-level Business 7132, 3.4.4 Increasing efficiency and productivity (Process A fixed £10,000 variable £10; Process B fixed £42,000 variable £2).
import { C, svg, t, line, dot, dash, axes, fin } from './_aqa-a-business-helpers.mjs';

export const slug = 'aqa-a-level-business-7132-increasing-efficiency-and-productivity';

function mix() {
  const o = [];
  const x0 = 130, y0 = 470, pw = 640, ph = 340;
  const X = (u) => x0 + (u / 8000) * pw;
  const Y = (v) => y0 - (v / 100000) * ph;
  o.push(axes(x0, y0, pw + 40, ph + 20, 'Output (units)', 'Total cost (£)'));
  [0, 2000, 4000, 6000].forEach((u) => o.push(t(X(u), y0 + 24, u.toLocaleString('en-GB'), { size: 14, anchor: 'middle', fill: C.muted })));
  [0, 25000, 50000, 75000, 100000].forEach((v) => o.push(t(x0 - 12, Y(v) + 5, v.toLocaleString('en-GB'), { size: 14, anchor: 'end', fill: C.muted })));
  o.push(line(X(0), Y(10000), X(8000), Y(90000), C.rust, 4));
  o.push(line(X(0), Y(42000), X(8000), Y(58000), C.tealDark, 4));
  o.push(dash(X(4000), Y(50000), X(4000), y0, C.ink));
  o.push(dot(X(4000), Y(50000), C.mustard, 10));
  o.push(t(X(8000) - 4, Y(90000) - 14, 'Process A', { size: 17, weight: 700, anchor: 'end', fill: C.rust }));
  o.push(t(X(8000) - 4, Y(58000) + 28, 'Process B', { size: 17, weight: 700, anchor: 'end', fill: C.tealDark }));
  o.push(t(X(4000) + 16, Y(50000) + 44, 'Equal at 4,000 units', { size: 16, weight: 700 }));
  o.push(t(X(0) + 14, Y(4500), 'A: fixed £10,000, variable £10', { size: 14, fill: C.rust, weight: 700 }));
  o.push(t(X(0) + 14, Y(55000), 'B: fixed £42,000, variable £2', { size: 14, fill: C.tealDark, weight: 700 }));
  return fin('Choosing a process: total cost', o, y0 + 70, [
    'Below 4,000 units process A is cheaper; above it process B is cheaper.',
    'At 6,000 units: A costs £70,000 (£11.67 each); B costs £54,000 (£9.00 each).',
  ]);
}

export const figures = [
  { name: '01-process-cost-crossover', after: '## Choosing the optimal mix of resources', svg: mix(),
    alt: 'Line chart of total cost against output for two processes. Process A has fixed costs of £10,000 and variable cost £10 per unit; process B has fixed costs of £42,000 and variable cost £2 per unit. The lines cross at 4,000 units. Below that A is cheaper; above it B is cheaper.',
    caption: 'Labour-intensive process A against capital-intensive process B: the lines cross at 4,000 units.' },
];
