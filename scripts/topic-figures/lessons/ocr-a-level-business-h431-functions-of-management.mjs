// Figure for OCR A Level Business H431: functions of management (Fayol's five functions as a cycle).
import { C, svg, t, box, arrow, lines } from './_ocr-bus-12-helpers.mjs';

export const slug = 'ocr-a-level-business-h431-functions-of-management';

function fig() {
  const o = [];
  const H = 150;
  const node = (x, y, title, l1, l2, tone) => o.push(box(x, y, 300, { title, body: [l1, l2], size: 15, tone, h: H }).svg);
  node(40, 110, 'Planning', 'Set objectives and decide how to reach them', 'e.g. next quarter’s sales target and staffing', 'teal');
  node(560, 110, 'Organising', 'Arrange resources, structure, tasks and responsibilities', 'e.g. kitchen stations and rotas', 'teal');
  node(560, 360, 'Commanding', 'Give instructions, motivate and guide (directing, leading)', 'e.g. briefing the team and setting priorities', 'teal');
  node(40, 360, 'Controlling', 'Monitor results against the plan and correct', 'e.g. budget variance review', 'rust');
  // centre box
  o.push(box(380, 255, 140, { title: 'Coordinating', body: ['makes the parts work together'], size: 14, tone: 'cream', h: 110 }).svg);
  // cycle arrows
  o.push(arrow(344, 185, 556, 185, { color: C.tealDark, marker: 'ahT' }));
  o.push(arrow(710, 264, 710, 356, { color: C.tealDark, marker: 'ahT' }));
  o.push(arrow(556, 435, 344, 435, { color: C.tealDark, marker: 'ahT' }));
  o.push(arrow(190, 356, 190, 264, { color: C.tealDark, marker: 'ahT' }));
  o.push(lines(178, 306, ['Results feed', 'the next plan'], { size: 14, anchor: 'end', weight: 700, fill: C.tealDark }));
  o.push(t(450, 548, 'Fayol’s five functions. Control results feed into the next plan.', { size: 16, anchor: 'middle', fill: C.muted }));
  return svg(900, 572, 'The functions of management', o.join(''));
}

export const figures = [
  { name: '01-cycle', after: '## The functions', svg: fig(),
    alt: 'Cycle of the functions of management. Planning leads to organising, then commanding, then controlling, and the results of controlling feed the next plan. Coordinating sits in the centre and makes the parts work together. Each function has an example: next quarter’s sales target and staffing; kitchen stations and rotas; briefing the team and setting priorities; budget variance review.',
    caption: 'The functions of management as a cycle: control results feed the next plan.' },
];
