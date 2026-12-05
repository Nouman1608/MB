// Fetch stage register transfers (revision notes 4.7.3), then decode and execute.
import { C, svg, t, ctext, arr, W, box } from '../aqa-a-cs-helpers.mjs';

export const slug = 'aqa-a-level-computer-science-7517-processor-and-its-components';
export const keys = ['MAR', 'PC', 'MBR', 'CIR'];
const MONO = "'DejaVu Sans Mono', 'Courier New', monospace";
const mono = (x, y, s, size = 22, fill = C.ink, weight = 700) => `<text x="${x}" y="${y}" font-family="${MONO}" font-size="${size}" font-weight="${weight}" fill="${fill}">${s}</text>`;
const fetchSteps = [
  ['1', 'MAR ← PC', ''],
  ['2', 'PC ← PC + 1', ''],
  ['3', 'MBR ← memory[MAR]', 'address on the address bus, data on the data bus, read on the control bus'],
  ['4', 'CIR ← MBR', ''],
];
let b = '';
b += `<rect x="30" y="108" width="840" height="330" rx="14" fill="#ffffff" stroke="${C.panelEdge}" stroke-width="2.5"/>`;
b += t(56, 146, 'Fetch', { size: 22, weight: 700, fill: C.tealDark });
fetchSteps.forEach(([n, s, note], i) => {
  const y = 170 + i * 62;
  b += `<circle cx="80" cy="${y + 22}" r="18" fill="${C.cream}" stroke="${C.ink}" stroke-width="2.5"/>` + t(80, y + 29, n, { size: 18, weight: 700, anchor: 'middle' });
  b += `<rect x="120" y="${y}" width="320" height="44" rx="8" fill="${C.tealLight}" stroke="${C.ink}" stroke-width="2.5"/>`;
  b += mono(138, y + 30, s);
  if (note) b += ctext(650, y + 14, ['address on the address bus,', 'data on the data bus,', 'read on the control bus'], { size: 15, fill: C.muted, lh: 1.25 });
});
b += box(30, 460, 400, 70, 'Decode', ['the control unit reads the opcode in the CIR'], { size: 18, fill: '#d6dff0' });
b += box(470, 460, 400, 70, 'Execute', ['carry out the operation'], { size: 18, fill: C.cream });
b += arr(432, 495, 466, 495, { w: 3.5 });
b += arr(230, 440, 230, 458, { w: 3 });
export const figures = [{
  name: '01-fetch-decode-execute',
  after: '## The Fetch-Execute cycle',
  svg: svg(W, 560, 'The Fetch-Execute cycle', b),
  alt: 'Fetch has four steps: 1, MAR gets PC; 2, PC gets PC plus 1; 3, MBR gets memory at MAR, with the address on the address bus, data on the data bus and read on the control bus; 4, CIR gets MBR. Then decode: the control unit reads the opcode in the CIR. Then execute: carry out the operation.',
  caption: 'The fetch stage as register transfers, followed by decode and execute.',
}];
