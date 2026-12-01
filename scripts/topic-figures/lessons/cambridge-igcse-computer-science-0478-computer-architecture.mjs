import { C, svg, t, arrow } from '../style.mjs';
import { box, tc, circ, W } from './_cambridge-igcse-cs-helpers.mjs';

export const slug = 'cambridge-igcse-computer-science-0478-computer-architecture';

let b = '';
b += `<rect x="30" y="130" width="490" height="340" rx="16" fill="#eef4f3" stroke="${C.tealDark}" stroke-width="3" stroke-dasharray="9 6"/>`;
b += t(50, 162, 'CPU', { size: 20, weight: 700, fill: C.tealDark });
b += box(60, 190, 150, 70, [['PC', {}], ['address of next', { size: 14 }], ['instruction', { size: 14 }]], { fill: C.cream, edge: C.olive, size: 22, lh: 20 });
b += box(340, 190, 150, 70, [['MAR', {}], ['address to read', { size: 14 }]], { fill: C.tealLight, edge: C.tealDark, size: 22, lh: 22 });
b += box(340, 360, 150, 70, [['MDR', {}], ['data or instruction', { size: 14 }]], { fill: C.tealLight, edge: C.tealDark, size: 22, lh: 22 });
b += box(60, 360, 150, 70, [['CIR', {}], ['instruction to decode', { size: 14 }]], { fill: C.cream, edge: C.olive, size: 22, lh: 22 });
b += box(660, 180, 200, 270, [['RAM', {}], ['holds the instruction', { size: 16 }], ['at that address', { size: 16 }]], { fill: '#ffffff', edge: C.ink, size: 26 });
b += arrow(212, 225, 338, 225);
b += circ(275, 205, 15, '1', C.mustard, 16);
b += arrow(492, 215, 658, 215, { color: C.tealDark, marker: 'ahT' });
b += circ(597, 195, 15, '2', C.mustard, 16);
b += tc(597, 245, ["address bus"], { size: 15, fill: C.tealDark });
b += tc(597, 266, ["read signal on", "control bus"], { size: 13, fill: C.muted }, 17);
b += arrow(658, 395, 492, 395, { color: C.rust, marker: 'ahR' });
b += circ(597, 372, 15, '3', C.mustard, 16);
b += tc(597, 425, ['data bus'], { size: 15, fill: C.rust });
b += arrow(338, 395, 212, 395);
b += circ(275, 372, 15, '4', C.mustard, 16);
b += circ(135, 297, 15, '5', C.mustard, 16);
b += t(160, 303, 'PC is incremented by 1', { size: 16, weight: 700 });
b += t(30, 508, '1 PC to MAR;  2 address sent to RAM;  3 instruction returns to the MDR;  4 MDR to CIR;  5 PC incremented', { size: 15, fill: C.muted });

export const figures = [{
  name: '01-fetch-stage',
  after: '## The fetch–decode–execute cycle',
  svg: svg(W, 540, 'The fetch stage', b, 'How an instruction travels from memory to the CIR'),
  alt: 'Diagram of the fetch stage. 1: the address in the PC is copied to the MAR. 2: the address is sent along the address bus to RAM, with a read signal on the control bus. 3: the instruction returns along the data bus into the MDR. 4: it is copied from the MDR into the CIR. 5: the PC is incremented by 1.',
  caption: 'The fetch stage: PC to MAR, address bus to RAM, data bus back to the MDR, MDR to CIR, then the PC is incremented.',
}];
