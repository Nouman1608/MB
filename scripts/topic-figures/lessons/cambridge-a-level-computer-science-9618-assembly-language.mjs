// Addressing modes worked on the revision notes' memory: 60 -> 75, 61 -> 4, 75 -> 30, IX = 1.
import assert from 'node:assert/strict';
import { C, svg, t, panel } from '../style.mjs';
import { W, cell, arr } from '../_cambridge-a-cs-helpers.mjs';

export const slug = 'cambridge-a-level-computer-science-9618-assembly-language';

const mem = { 60: 75, 61: 4, 75: 30 }, IX = 1;
const immediate = 60, direct = mem[60], indirect = mem[mem[60]], indexed = mem[60 + IX];
assert.deepEqual([immediate, direct, indirect, indexed], [60, 75, 30, 4]);

const bw = 138, bh = 62, gap = 28, x1 = 196, rowY = (i) => 240 + i * 100;
const rows = [
  ['Immediate', 'LDM #60', [['LDM #60', C.cream], ['the operand', 'is the value']], 'ACC = 60'],
  ['Direct', 'LDD 60', [['LDD 60', C.cream], ['address 60', 'holds 75']], 'ACC = 75'],
  ['Indirect', 'LDI 60', [['LDI 60', C.cream], ['address 60', 'holds 75'], ['address 75', 'holds 30']], 'ACC = 30'],
  ['Indexed', 'LDX 60', [['LDX 60', C.cream], ['60 + IX (1)', 'is address 61'], ['address 61', 'holds 4']], 'ACC = 4'],
];
let body = panel(30, 112, 840, 90);
body += t(W / 2, 146, 'Memory: address 60 holds 75, address 61 holds 4, address 75 holds 30', { size: 19, weight: 700, anchor: 'middle' });
body += t(W / 2, 178, 'Index register: IX = 1', { size: 19, weight: 700, anchor: 'middle' });
body += panel(30, 216, 840, 4 * 100 + 12);
rows.forEach(([mode, , chain, res], i) => {
  const y = rowY(i);
  body += t(48, y + 38, mode, { size: 19, weight: 700, fill: C.tealDark });
  const all = [...chain.map((c, k) => k === 0 ? [c[0], C.cream] : c), [res, C.teal]];
  let x = x1;
  all.forEach((c, k) => {
    if (k === 0) body += cell(x, y, bw, bh, c[0], { fill: C.cream, size: 18, weight: 700 });
    else if (k === all.length - 1) body += cell(x, y, bw, bh, c[0], { fill: C.teal, size: 18, weight: 700 });
    else body += cell(x, y, bw, bh, [c[0], c[1]], { size: 16 });
    if (k < all.length - 1) body += arr(x + bw + 2, y + bh / 2, x + bw + gap - 2, y + bh / 2);
    x += bw + gap;
  });
});

export const figures = [{
  name: '01-addressing-modes-traced',
  after: '## Addressing modes',
  svg: svg(W, 680, 'Addressing modes on one memory', body),
  alt: 'With memory address 60 holding 75, address 61 holding 4, address 75 holding 30 and IX equal to 1: LDM #60 loads 60; LDD 60 reads address 60 and loads 75; LDI 60 reads address 60 to get 75, then reads address 75 and loads 30; LDX 60 adds IX to give address 61 and loads 4.',
  caption: 'LDM, LDD, LDI and LDX on the same memory: ACC ends as 60, 75, 30 and 4.',
}];
