// Three addressing modes: R2 = 60, location 20 holds 60, location 60 holds 17 (notes: "Worked reminder: three modes").
import assert from 'node:assert/strict';
import { C, svg, t } from '../style.mjs';
import { W, table, cell, ctext } from '../_oxa-cs-helpers.mjs';
import { code } from '../_oxa-cs-b01.mjs';

export const slug = 'oxfordaqa-a-level-computer-science-9645-instruction-format';
const R = { R2: 60 }, mem = { 20: 60, 60: 17 };
const imm = 20, dir = mem[20], ind = mem[R.R2];
assert.equal(imm, 20); assert.equal(dir, 60); assert.equal(ind, 17);
let b = ctext(450, 126, 'Starting state', { size: 20, weight: 700, fill: C.tealDark });
b += cell(120, 150, 200, 56, 'R2 = 60', { size: 22, weight: 700, fill: C.tealLight, edge: C.tealDark });
b += cell(350, 150, 200, 56, 'location 20 = 60', { size: 20, weight: 700, fill: C.cream, edge: C.olive });
b += cell(580, 150, 200, 56, 'location 60 = 17', { size: 20, weight: 700, fill: C.cream, edge: C.olive });
const rows = [
  ['Instruction', 'Mode', 'How the operand is used', 'R1 ends as'],
  ['MOV R1, #20', 'Immediate', 'the operand 20 is the value itself', String(imm)],
  ['LDR R1, 20', 'Direct', 'location 20 holds 60', String(dir)],
  ['LDR R1, [R2]', 'Indirect', 'R2 holds 60; location 60 holds 17', String(ind)],
];
b += table(45, 250, [180, 110, 400, 120], rows, { rh: 56, size: 19, aligns: ['l', 'c', 'l', 'c'], bold: (r, c) => c === 3 });
b += ctext(450, 250 + 4 * 56 + 44, 'Same contents, three results: the mode changes what the operand means.', { size: 17, fill: C.muted });
export const figures = [{
  name: '01-three-addressing-modes',
  after: '### Worked example 3: the same operand, three modes',
  svg: svg(W, 250 + 4 * 56 + 80, 'Immediate, direct and indirect addressing', b),
  alt: 'With R2 = 60, location 20 holding 60 and location 60 holding 17: MOV R1, #20 (immediate) gives R1 = 20; LDR R1, 20 (direct) gives R1 = 60; LDR R1, [R2] (indirect) gives R1 = 17.',
  caption: 'With R2 = 60, location 20 = 60 and location 60 = 17: immediate gives 20, direct gives 60 and indirect gives 17.',
}];
