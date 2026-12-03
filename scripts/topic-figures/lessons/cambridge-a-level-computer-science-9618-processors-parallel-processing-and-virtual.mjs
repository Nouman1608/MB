// Five-stage pipeline, 10 instructions with no hazards (revision notes, "Pipelining facts").
import assert from 'node:assert/strict';
import { C, svg, t, panel } from '../style.mjs';
import { W, cell, ctext } from '../_cambridge-a-cs-helpers.mjs';

export const slug = 'cambridge-a-level-computer-science-9618-processors-parallel-processing-and-virtual';

const stages = ['IF', 'ID', 'OF', 'IE', 'WB'];
const nInstr = 10, nStages = stages.length;
const cycles = nStages + (nInstr - 1);
assert.equal(cycles, 14);
assert.equal(nStages * nInstr, 50);
const fills = [C.tealLight, C.cream, '#f6d9cc', C.teal, '#ffffff'];

const cw = 50, rh = 32, x0 = 124, y0 = 176;
let body = '';
body += t(x0 - 14, y0 - 14, 'Instruction', { size: 15, weight: 700, fill: C.muted, anchor: 'end' });
body += t(x0 + (cycles * cw) / 2, 140, 'Clock cycle', { size: 17, weight: 700, fill: C.muted, anchor: 'middle' });
for (let c = 0; c < cycles; c++) body += t(x0 + c * cw + cw / 2, y0 - 12, String(c + 1), { size: 15, weight: 700, anchor: 'middle' });
for (let i = 0; i < nInstr; i++) {
  body += t(x0 - 14, y0 + i * rh + rh / 2 + 5, String(i + 1), { size: 16, weight: 700, anchor: 'end' });
  stages.forEach((s, k) => {
    body += cell(x0 + (i + k) * cw, y0 + i * rh, cw, rh, s, { size: 15, weight: 700, rx: 0, sw: 1.5, fill: fills[k] });
  });
}
const by = y0 + nInstr * rh + 40;
body += panel(30, by, 840, 110, '#ffffff', C.panelEdge);
body += ctext(W / 2, by + 34, `With pipelining: 5 + (10 − 1) = ${cycles} cycles`, { size: 21, weight: 700, fill: C.tealDark });
body += ctext(W / 2, by + 66, `Without pipelining: 5 × 10 = ${nStages * nInstr} cycles`, { size: 21, weight: 700, fill: C.rust });
body += ctext(W / 2, by + 94, 'IF fetch, ID decode, OF operand fetch, IE execute, WB write back; no hazards assumed', { size: 15, fill: C.muted });

export const figures = [{
  name: '01-pipeline-ten-instructions',
  after: '## Pipelining in RISC processors',
  svg: svg(W, by + 140, 'A five-stage pipeline: 10 instructions', body),
  alt: 'A grid of 10 instructions through the five pipeline stages IF, ID, OF, IE and WB. Each instruction starts one clock cycle after the one before, so all 10 finish in 14 cycles: 5 plus 10 minus 1. Without pipelining the same instructions would take 5 times 10, which is 50 cycles. No hazards are assumed.',
  caption: 'With no hazards, 10 instructions take 14 cycles in a five-stage pipeline instead of 50.',
}];
