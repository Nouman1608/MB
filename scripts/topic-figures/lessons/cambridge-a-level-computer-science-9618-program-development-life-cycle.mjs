// The five stages, their key questions and outputs (revision notes, "The five stages").
import { C, svg, t, panel } from '../style.mjs';
import { W, cell, arr } from '../_cambridge-a-cs-helpers.mjs';

export const slug = 'cambridge-a-level-computer-science-9618-program-development-life-cycle';

const stages = [
  ['1', 'Analysis', 'What must the program do?', ['Requirement specification']],
  ['2', 'Design', 'How will it do it?', ['Structure charts, algorithms,', 'data structures, interface', 'designs, test plan']],
  ['3', 'Coding', 'Build it', ['Commented source code']],
  ['4', 'Testing', 'Does it work and meet the requirements?', ['Completed test plan, faults fixed']],
  ['5', 'Maintenance', 'Keep it working and useful', ['Corrected, adapted or improved versions']],
];
let body = '';
body += t(145, 148, 'Stage', { size: 17, weight: 700, fill: C.muted, anchor: 'middle' });
body += t(380, 148, 'Key question', { size: 17, weight: 700, fill: C.muted, anchor: 'middle' });
body += t(680, 148, 'Output', { size: 17, weight: 700, fill: C.muted, anchor: 'middle' });
stages.forEach(([n, name, q, out], i) => {
  const y = 164 + i * 100;
  body += cell(40, y, 210, 76, `${n}. ${name}`, { size: 22, weight: 700, fill: C.teal, edge: C.tealDark, sw: 3 });
  body += cell(266, y, 230, 76, q.length > 26 ? [q.slice(0, q.lastIndexOf(' ', 24)), q.slice(q.lastIndexOf(' ', 24) + 1)] : q, { size: 17, fill: '#ffffff' });
  body += cell(514, y, 346, 76, out, { size: 16, fill: C.cream, edge: C.olive });
  if (i < 4) body += arr(145, y + 78, 145, y + 98, { w: 3 });
});

export const figures = [{
  name: '01-five-stages-and-outputs',
  after: '## The five stages and what each produces',
  svg: svg(W, 690, 'The five stages of the life cycle', body),
  alt: 'The five stages in order, each with its key question and output. Analysis: what must the program do? Output: requirement specification. Design: how will it do it? Output: structure charts, algorithms, data structures, interface designs and a test plan. Coding: build it. Output: commented source code. Testing: does it work and meet the requirements? Output: completed test plan and faults fixed. Maintenance: keep it working and useful. Output: corrected, adapted or improved versions.',
  caption: 'Analysis, design, coding, testing and maintenance, with the question each answers and what it produces.',
}];
