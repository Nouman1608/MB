// One high-level statement against its assembly equivalent (revision notes 4.6.2). Listing copied from the notes.
import { C, svg, t, panel, ctext, arr, W } from '../aqa-a-cs-helpers.mjs';
export const slug = 'aqa-a-level-computer-science-7517-classification-of-programming-languages';
export const keys = ['LDR R0, 100', 'ADD R2, R0, R1', 'STR R2, 102', 'HALT'];
const MONO = "'DejaVu Sans Mono', 'Courier New', monospace";
const mono = (x, y, s, size = 19, fill = C.ink, weight = 400) => `<text x="${x}" y="${y}" font-family="${MONO}" font-size="${size}" font-weight="${weight}" fill="${fill}">${s}</text>`;
const asm = [
  ['LDR R0, 100', 'load the value at address 100 into R0'],
  ['LDR R1, 101', 'load the value at address 101 into R1'],
  ['ADD R2, R0, R1', 'R2 = R0 + R1'],
  ['STR R2, 102', 'store R2 at address 102'],
  ['HALT', ''],
];
let b = '';
b += panel(30, 120, 220, 190);
b += t(140, 158, 'High-level', { size: 21, weight: 700, anchor: 'middle', fill: C.tealDark });
b += mono(50, 232, 'c = a + b', 26, C.ink, 700);
b += ctext(140, 280, 'one statement', { size: 17, fill: C.muted });
b += arr(254, 215, 336, 215, { w: 4 });
b += ctext(295, 192, 'translated', { size: 15, fill: C.muted });
b += panel(340, 120, 530, 330);
b += t(605, 158, 'Assembly language equivalent', { size: 21, weight: 700, anchor: 'middle', fill: C.rust });
asm.forEach(([ins, com], i) => {
  const y = 214 + i * 50;
  b += mono(366, y, ins, 21, C.ink, 700);
  if (com) b += t(590, y, com, { size: 16, fill: C.muted });
});
b += ctext(450, 500, 'One high-level statement is translated into several low-level instructions', { size: 19, weight: 700 });
b += ctext(450, 530, 'Assembly language has about one instruction per machine code instruction', { size: 18, fill: C.muted });
export const figures = [{
  name: '01-high-level-to-assembly',
  after: '## Assembly language',
  svg: svg(W, 570, 'From one high-level statement to assembly instructions', b),
  alt: 'The high-level statement c = a + b is translated into five assembly instructions: LDR R0, 100 loads the value at address 100 into R0; LDR R1, 101 loads the value at address 101 into R1; ADD R2, R0, R1 sets R2 to R0 plus R1; STR R2, 102 stores R2 at address 102; HALT.',
  caption: 'One high-level statement, c = a + b, becomes several assembly instructions.',
}];
