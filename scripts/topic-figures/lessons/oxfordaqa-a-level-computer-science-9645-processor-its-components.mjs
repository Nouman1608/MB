// Registers during LDR R1, 90 (notes: "Worked reminder: a load").
import { C, svg, t } from '../style.mjs';
import { W, cell, ctext, table } from '../_oxa-cs-helpers.mjs';

export const slug = 'oxfordaqa-a-level-computer-science-9645-processor-its-components';

let b = '';
b += ctext(450, 124, 'Instruction at address 50 is LDR R1, 90. Location 90 holds 26.', { size: 20, weight: 700 });
const rows = [
  ['Step', 'PC', 'MAR', 'MBR', 'CIR', 'R1'],
  ['Fetch', '51', '50', 'LDR R1, 90', 'LDR R1, 90', ''],
  ['Execute', '51', '90', '26', 'LDR R1, 90', '26'],
];
b += table(40, 160, [120, 90, 90, 190, 190, 100], rows, { rh: 60, size: 20, bold: (r, c) => c === 0 });
b += ctext(450, 380, 'The PC already points at address 51 during the execute stage.', { size: 19 });
b += ctext(450, 412, 'The MAR and MBR are reused for the data.', { size: 19 });
b += cell(160, 450, 580, 50, 'Fetch order: PC to MAR, memory to MBR, MBR to CIR', { size: 19, weight: 700, fill: C.cream, edge: C.olive });

export const figures = [{
  name: '01-registers-during-ldr',
  after: '## Worked example: the registers during a short program',
  svg: svg(W, 530, 'Registers during a load: LDR R1, 90', b),
  alt: 'Table of register contents. Fetch: PC 51, MAR 50, MBR and CIR hold LDR R1, 90, R1 empty. Execute: PC 51, MAR 90, MBR 26, CIR LDR R1, 90, R1 26. The fetch order is PC to MAR, memory to MBR, MBR to CIR.',
  caption: 'Registers while fetching and executing LDR R1, 90 (location 90 holds 26).',
}];
