// Figures for IB DP Business 1.1 What is a business?
// Content is the lesson's own definitions (inputs, process, outputs, four functions, value added); no example numbers.
import { C, t, arrow, fin, row } from './_ibdp-business-helpers.mjs';

export const slug = 'ib-dp-business-1-1';

function system() {
  const o = [];
  o.push(t(450, 108, 'A business turns resources into goods or services', { size: 19, weight: 700, anchor: 'middle', fill: C.muted }));
  const r1 = row(50, 130, [230, 230, 230], [
    { title: 'Inputs', body: ['Human: staff and their skills', 'Physical: premises, machinery, materials', 'Financial: money to pay for them'], tone: 'teal' },
    { title: 'Process', body: ['Resources are combined and transformed'], tone: 'cream' },
    { title: 'Outputs', body: ['Goods or services are sold to customers'], tone: 'blue' },
  ], 55);
  o.push(r1.svg);
  const ay = 130 + r1.h / 2;
  o.push(arrow(284, ay, 332, ay, { color: C.tealDark, marker: 'ahT' }), arrow(564, ay, 617, ay, { color: C.tealDark, marker: 'ahT' }));
  const y2 = 130 + r1.h + 52;
  o.push(t(450, y2 - 14, 'Four functions manage the system', { size: 19, weight: 700, anchor: 'middle', fill: C.muted }));
  const r2 = row(50, y2, [185, 185, 185, 185], [
    { title: 'Human resources', body: 'Recruits, trains, organizes and motivates staff', tone: 'teal' },
    { title: 'Finance and accounts', body: 'Raises and controls money, and records performance', tone: 'cream' },
    { title: 'Marketing', body: 'Finds out what customers want and persuades them to buy', tone: 'rust' },
    { title: 'Operations', body: 'Turns inputs into outputs efficiently and to the right quality', tone: 'blue' },
  ], 20);
  o.push(r2.svg);
  return fin('The business as a system', o, y2 + r2.h + 34, [
    'Value added = selling price − cost of inputs bought from other firms.',
    'Value added is not profit: wages, rent and interest must still be paid from it.',
    'The functions depend on each other: extra demand from marketing needs operations and finance to cope.',
  ]);
}

export const figures = [
  { name: '01-business-system', after: '## The nature of business: inputs, process, outputs', svg: system(),
    alt: 'Diagram of a business as a system. Inputs (human, physical and financial resources) feed a process in which resources are combined and transformed, producing outputs of goods or services sold to customers. Four functions manage the system: human resources, finance and accounts, marketing and operations. A reminder states that value added is selling price minus the cost of inputs bought from other firms and is not profit.',
    caption: 'Inputs, process and outputs, managed by four functions, with the value added formula.' },
];
