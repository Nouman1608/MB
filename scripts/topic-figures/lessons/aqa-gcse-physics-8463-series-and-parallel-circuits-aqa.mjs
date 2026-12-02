// AQA GCSE Physics 8463, Series and parallel circuits (4.2.2). Circuit diagrams with the rules (symbols only).
import { svg, panel, t } from '../style.mjs';
import { C, sb, wire, res, cellH } from '../aqa-gcse-physics-helpers.mjs';

export const slug = 'aqa-gcse-physics-8463-series-and-parallel-circuits-aqa';

// Cell on a vertical wire: long plate (positive) on top.
const cellV = (cx, cy) =>
  `<rect x="${cx - 24}" y="${cy - 14}" width="48" height="28" fill="${C.bg}"/>` +
  `<line x1="${cx - 20}" y1="${cy - 8}" x2="${cx + 20}" y2="${cy - 8}" stroke="${C.ink}" stroke-width="3"/>` +
  `<line x1="${cx - 11}" y1="${cy + 8}" x2="${cx + 11}" y2="${cy + 8}" stroke="${C.ink}" stroke-width="7"/>`;

function circuits() {
  const o = [];
  const dy = 50;
  o.push(panel(30, 110, 410, 400));
  o.push(t(235, 142, 'Series', { size: 20, weight: 700, anchor: 'middle' }));
  o.push(wire([[80, 150 + dy], [390, 150 + dy], [390, 300 + dy], [80, 300 + dy], [80, 150 + dy]]));
  o.push(cellV(80, 225 + dy));
  o.push(res(190, 150 + dy)); o.push(res(310, 300 + dy));
  o.push(t(190, 130 + dy, 'R' + sb('1'), { size: 18, weight: 700, anchor: 'middle' }));
  o.push(t(310, 335 + dy, 'R' + sb('2'), { size: 18, weight: 700, anchor: 'middle' }));
  o.push(t(235, 235 + dy, 'one loop,', { size: 15, anchor: 'middle', fill: C.muted }));
  o.push(t(235, 255 + dy, 'one path for charge', { size: 15, anchor: 'middle', fill: C.muted }));
  o.push(t(50, 415, 'Same current through each component', { size: 15 }));
  o.push(t(50, 437, 'Supply pd shared between components', { size: 15 }));
  o.push(t(50, 459, 'R' + sb('total') + ' = R' + sb('1') + ' + R' + sb('2') + ' (more resistors: total goes up)', { size: 15, weight: 700, fill: C.tealDark }));
  o.push(panel(460, 110, 410, 400));
  o.push(t(665, 142, 'Parallel', { size: 20, weight: 700, anchor: 'middle' }));
  o.push(wire([[510, 150 + dy], [790, 150 + dy], [790, 300 + dy], [510, 300 + dy], [510, 150 + dy]]));
  o.push(cellV(510, 225 + dy));
  o.push(wire([[650, 150 + dy], [650, 300 + dy]]));
  o.push(res(650, 225 + dy, true)); o.push(res(790, 225 + dy, true));
  o.push(`<circle cx="650" cy="${150 + dy}" r="5" fill="${C.ink}"/><circle cx="650" cy="${300 + dy}" r="5" fill="${C.ink}"/>`);
  o.push(t(678, 282, 'R' + sb('1'), { size: 18, weight: 700, anchor: 'start' }));
  o.push(t(764, 282, 'R' + sb('2'), { size: 18, weight: 700, anchor: 'end' }));
  o.push(t(650, 335 + dy, 'two branches between the same two points', { size: 14, anchor: 'middle', fill: C.muted }));
  o.push(t(480, 415, 'Branch currents add up to the total current', { size: 15 }));
  o.push(t(480, 437, 'Same pd across each branch', { size: 15 }));
  o.push(t(480, 459, 'R' + sb('total') + ' less than the smallest resistor', { size: 15, weight: 700, fill: C.tealDark }));
  o.push(t(480, 481, '(more branches: total goes down)', { size: 15, weight: 700, fill: C.tealDark }));
  return svg(900, 535, 'Series and parallel circuits', o.join('\n'));
}

export const figures = [
  { name: '01-series-parallel', after: '## The rules, and the reason behind each', svg: circuits(),
    alt: 'Two circuit diagrams, each with a cell and two resistors R1 and R2. In the series circuit the resistors are in one loop: the current is the same through each, the supply pd is shared, and R total equals R1 plus R2, which rises as resistors are added. In the parallel circuit the resistors are on separate branches between the same two points: branch currents add up to the total, the pd is the same across each branch, and the total resistance is less than the smallest resistor.',
    caption: 'Series (one loop) and parallel (branches): current, pd and resistance rules.' },
];
