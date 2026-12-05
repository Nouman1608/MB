// Processor, memory and I/O controller on the three buses (revision notes 4.7.1). Roles copied from the notes.
import { C, svg, t, ctext, W, box } from '../aqa-a-cs-helpers.mjs';

export const slug = 'aqa-a-level-computer-science-7517-internal-hardware-components';
export const keys = ['Address bus', 'Data bus', 'Control bus', 'I/O controller'];

const link = (x, y1, y2) => `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" stroke="${C.muted}" stroke-width="10"/>`;
let b = '';
// bus band: three lanes
const lanes = [
  ['Address bus', 'one direction only: processor to memory and controllers', '#d6dff0'],
  ['Data bus', 'both directions: data and instructions', C.cream],
  ['Control bus', 'read, write, clock, interrupt requests, bus request and grant', '#efdfd2'],
];
const by = 270, lh = 52;
b += link(180, 200, by) + link(600, 200, by) + link(600, by + 3 * lh, 440);
b += box(60, 130, 240, 70, 'Processor', ['fetch, decode, execute'], { size: 18, fill: C.tealLight });
b += box(480, 130, 240, 70, 'Main memory', ['program and data in use'], { size: 18, fill: C.tealLight });
lanes.forEach(([n, d, fill], i) => {
  const y = by + i * lh;
  b += `<rect x="40" y="${y}" width="820" height="${lh}" fill="${fill}" stroke="${C.ink}" stroke-width="2.5"/>`;
  b += t(60, y + 32, n, { size: 19, weight: 700 });
  b += t(200, y + 32, d, { size: 17 });
});
b += link(600, 440, 480);
b += box(480, 440, 240, 70, 'I/O controller', ['converts and buffers'], { size: 18, fill: C.tealLight });
b += link(600, 510, 550);
b += box(480, 550, 240, 54, 'Peripheral device', [], { size: 18 });
b += ctext(W / 2, 640, 'The buses are shared by the components: only one transfer can use a bus at a time', { size: 18, fill: C.muted });
export const figures = [{
  name: '01-processor-memory-buses',
  after: '## The three buses',
  svg: svg(W, 670, 'Components connected by the three buses', b),
  alt: 'The processor and main memory sit above a shared bus made of three lanes, and an I/O controller below connects the bus to a peripheral device. The address bus carries addresses in one direction only, from the processor to memory and controllers. The data bus carries data and instructions in both directions. The control bus carries read, write, clock, interrupt request, bus request and grant signals.',
  caption: 'The processor, main memory and I/O controller share the address, data and control buses.',
}];
