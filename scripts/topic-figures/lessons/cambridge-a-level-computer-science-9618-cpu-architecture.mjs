// The fetch part of the fetch-execute cycle in register transfer notation (revision notes).
import { C, svg, t, panel, path } from '../style.mjs';
import { W, cell, arr, ctext } from '../_cambridge-a-cs-helpers.mjs';

export const slug = 'cambridge-a-level-computer-science-9618-cpu-architecture';

const rx = 90, rw = 170, rh = 56;
const Y = { PC: 140, MAR: 266, MDR: 392, CIR: 518 };
let body = '';
['PC', 'MAR', 'MDR', 'CIR'].forEach((r) => {
  body += cell(rx, Y[r], rw, rh, r, { size: 26, weight: 700, fill: C.cream, edge: C.olive, sw: 3 });
});
body += t(rx + rw / 2, 126, 'Registers in the processor', { size: 16, weight: 700, fill: C.muted, anchor: 'middle' });
// step 1: PC -> MAR
body += arr(rx + rw / 2, Y.PC + rh + 2, rx + rw / 2, Y.MAR - 2);
body += t(rx + rw / 2 + 16, 244, '1   MAR ← [PC]', { size: 19, weight: 700, fill: C.tealDark });
// step 2: PC increments (loop on the right of PC)
body += path(`M${rx + rw + 2} ${Y.PC + 14} H${rx + rw + 52} V${Y.PC + 42} H${rx + rw + 6}`, { stroke: C.ink, w: 3 });
body += `<path d="M${rx + rw + 52} ${Y.PC + 42} H${rx + rw + 8}" stroke="${C.ink}" stroke-width="3" fill="none" marker-end="url(#ah)"/>`;
body += t(rx + rw + 68, Y.PC + 34, '2   PC ← [PC] + 1', { size: 19, weight: 700, fill: C.tealDark });
// memory
body += cell(560, 236, 260, 214, ['Main memory', '(Immediate Access', 'Store)'], { size: 20, weight: 700, fill: C.tealLight, edge: C.tealDark, sw: 3 });
// address from MAR to memory
body += arr(rx + rw + 2, Y.MAR + rh / 2, 556, Y.MAR + rh / 2);
body += t(410, Y.MAR + rh / 2 - 12, 'address in MAR', { size: 17, fill: C.muted, anchor: 'middle' });
// step 3: memory -> MDR
body += arr(556, Y.MDR + rh / 2, rx + rw + 2, Y.MDR + rh / 2);
body += t(410, Y.MDR + rh / 2 - 12, '3   MDR ← [[MAR]]', { size: 19, weight: 700, fill: C.tealDark, anchor: 'middle' });
// step 4: MDR -> CIR
body += arr(rx + rw / 2, Y.MDR + rh + 2, rx + rw / 2, Y.CIR - 2);
body += t(rx + rw / 2 + 16, 496, '4   CIR ← [MDR]', { size: 19, weight: 700, fill: C.tealDark });
body += panel(330, 520, 540, 56, '#ffffff', C.panelEdge);
body += ctext(600, 545, ['The control unit then decodes the instruction in the CIR;', 'at the end of the cycle the processor checks for interrupts.'], { size: 15, fill: C.muted, lh: 1.3 });

export const figures = [{
  name: '01-fetch-register-transfers',
  after: '## Register transfer notation',
  svg: svg(W, 620, 'Fetch stage in register transfer notation', body),
  alt: 'Four register transfers of the fetch stage. Step 1: the contents of the PC are copied to the MAR. Step 2: the PC is increased by 1. Step 3: the address in the MAR is sent to main memory and the contents of that location are placed in the MDR. Step 4: the contents of the MDR are copied to the CIR. The control unit then decodes the instruction in the CIR.',
  caption: 'Fetch: MAR receives [PC], PC increases by 1, MDR receives the contents of the location addressed by MAR, CIR receives [MDR].',
}];
