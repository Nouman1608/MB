// Flowchart symbols and their meanings (revision notes, "Flowchart symbols" table).
import { C, svg, t, panel, path } from '../style.mjs';
import { W, cell, arr } from '../_cambridge-a-cs-helpers.mjs';

export const slug = 'cambridge-a-level-computer-science-9618-algorithms-9-2';

const rows = [
  ['Terminator (rounded)', 'START / STOP'],
  ['Parallelogram', 'INPUT / OUTPUT'],
  ['Rectangle', 'Process (assignment, calculation)'],
  ['Diamond', 'Decision, two labelled exits'],
  ['Arrow', 'Flow of control'],
];
const x = 70, w = 230, y0 = 130, step = 96;
let body = panel(30, 112, 840, 500);
rows.forEach(([name, meaning], i) => {
  const y = y0 + i * step, cy = y + 34;
  if (i === 0) body += `<rect x="${x}" y="${y}" width="${w}" height="68" rx="34" fill="${C.tealLight}" stroke="${C.ink}" stroke-width="3"/>`;
  if (i === 1) body += path(`M${x + 24} ${y} H${x + w} L${x + w - 24} ${y + 68} H${x} Z`, { fill: C.cream, stroke: C.ink });
  if (i === 2) body += `<rect x="${x}" y="${y}" width="${w}" height="68" fill="${C.teal}" stroke="${C.ink}" stroke-width="3"/>`;
  if (i === 3) body += path(`M${x + w / 2} ${y - 4} L${x + w} ${cy} L${x + w / 2} ${y + 72} L${x} ${cy} Z`, { fill: '#f6d9cc', stroke: C.ink });
  if (i === 4) body += arr(x + 20, cy, x + w - 10, cy);
  if (i < 4) body += t(x + w / 2, cy + 6, name, { size: 17, weight: 700, anchor: 'middle' });
  else body += t(x + w / 2, cy - 14, name, { size: 17, weight: 700, anchor: 'middle' });
  body += arr(x + w + 30, cy, x + w + 80, cy, { color: C.muted, w: 2.5 });
  body += t(x + w + 100, cy + 7, meaning, { size: 21, weight: 700 });
});

export const figures = [{
  name: '01-flowchart-symbols',
  after: '## Step 5: drawing the flowchart from the pseudocode',
  svg: svg(W, 650, 'Flowchart symbols', body),
  alt: 'Five flowchart symbols and their meanings: a rounded terminator means START or STOP; a parallelogram means INPUT or OUTPUT; a rectangle is a process such as an assignment or calculation; a diamond is a decision with two labelled exits; an arrow shows the flow of control.',
  caption: 'Flowchart symbols: terminator, parallelogram, rectangle, diamond and arrow.',
}];
