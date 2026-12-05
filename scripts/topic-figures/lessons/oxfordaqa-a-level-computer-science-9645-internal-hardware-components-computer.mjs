// Components and the three buses (notes: Key terms, Who does what).
import { C, svg, t, panel } from '../style.mjs';
import { W, cell, ctext, arr, ln } from '../_oxa-cs-helpers.mjs';

export const slug = 'oxfordaqa-a-level-computer-science-9645-internal-hardware-components-computer';

let b = '';
const comps = [[60, 'Processor', 'fetch, decode, execute'], [350, 'Main memory', 'volatile', 'volatile'], [640, 'I/O controllers', 'between device and buses', 'and the buses']];
comps.forEach(([x, n, a]) => {
  b += cell(x, 110, 200, 100, [n], { size: 22, weight: 700, fill: C.tealLight, edge: C.tealDark, sw: 3 });
  b += ctext(x + 100, 190, [a], { size: 15, fill: C.muted });
  b += ln(x + 100, 210, x + 100, 270, C.tealDark, 4);
});
b += cell(40, 270, 820, 160, [''], { fill: C.sand, edge: C.olive, sw: 3, rx: 10 });
['Address bus', 'Data bus', 'Control bus'].forEach((n, i) => {
  b += ctext(160 + i * 290, 338, [n], { size: 24, weight: 700 });
});
b += ctext(450, 296, ['Shared set of buses'], { size: 17, weight: 700, fill: C.olive }) + ln(40, 308, 860, 308, C.olive, 2);
b += ln(305, 310, 305, 420, C.olive, 2) + ln(595, 310, 595, 420, C.olive, 2);
const info = [
  ['One-way', 'carries the address', 'from the processor'],
  ['Two-way', 'carries the data being', 'read or written'],
  ['Signals', 'read, write, clock,', 'interrupt request'],
];
info.forEach(([h, l1, l2], i) => {
  b += ctext(160 + i * 290, 373, [h], { size: 18, weight: 700, fill: C.rust });
  b += ctext(160 + i * 290, 396, [l1], { size: 15, fill: C.ink });
  b += ctext(160 + i * 290, 416, [l2], { size: 15, fill: C.ink });
});
b += ctext(450, 470, 'Address bus width sets how many locations exist; data bus width sets how much moves at once.', { size: 16, fill: C.muted });
b += ctext(450, 496, 'Each component joins the shared buses; the processor puts every address on the address bus.', { size: 16, fill: C.muted });

export const figures = [{
  name: '01-components-and-buses',
  after: '## Buses: the need for communication',
  svg: svg(W, 530, 'Components and the three buses', b),
  alt: 'The processor, main memory and I/O controllers each connect to a shared set of buses: the address bus is one-way and carries the address from the processor, the data bus is two-way and carries the data being read or written, and the control bus carries signals such as read, write, clock and interrupt request.',
  caption: 'The processor, main memory and I/O controllers share three buses: address (one-way), data (two-way) and control (signals).',
}];
