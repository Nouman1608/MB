// Half-adder circuit and truth table (revision notes 4.6.4). Sum S = A XOR B, carry C = A AND B; table is computed.
import assert from 'node:assert/strict';
import { C, svg, t, panel, ctext, W, xorGate, andGate, tbl } from '../aqa-a-cs-helpers.mjs';

export const slug = 'aqa-a-level-computer-science-7517-logic-gates';
export const keys = ['half-adder', 'XOR', 'AND'];

const rows = [['A', 'B', 'S', 'C']];
for (const A of [0, 1]) for (const B of [0, 1]) rows.push([String(A), String(B), String(A ^ B), String(A & B)]);
assert.deepEqual(rows.slice(1).map((r) => r.join('')), ['0000', '0110', '1010', '1101']);

const ink = C.ink;
const wire = (d) => `<path d="${d}" fill="none" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/>`;
const dot = (x, y) => `<circle cx="${x}" cy="${y}" r="6" fill="${ink}"/>`;
const x = xorGate(280, 200), a = andGate(280, 330);
let b = panel(30, 108, 560, 360);
b += t(56, 146, 'Half-adder circuit', { size: 20, weight: 700 });
b += x.svg + a.svg;
const [x1, x2] = x.in, [a1, a2] = a.in;
b += wire(`M96 ${x1[1]} H${x1[0]}`) + wire(`M96 ${x2[1]} H${x2[0]}`);
b += wire(`M150 ${x1[1]} V${a1[1]} H${a1[0]}`) + wire(`M120 ${x2[1]} V${a2[1]} H${a2[0]}`);
b += dot(150, x1[1]) + dot(120, x2[1]);
b += wire(`M${x.out[0]} ${x.out[1]} H480`) + wire(`M${a.out[0]} ${a.out[1]} H480`);
b += t(80, x1[1] + 6, 'A', { size: 22, weight: 700, anchor: 'end' }) + t(80, x2[1] + 6, 'B', { size: 22, weight: 700, anchor: 'end' });
b += t(490, x.out[1] + 7, 'S', { size: 22, weight: 700 }) + t(490, a.out[1] + 7, 'C', { size: 22, weight: 700 });
b += ctext(320, 262, 'XOR', { size: 17, fill: C.muted }) + ctext(320, 392, 'AND', { size: 17, fill: C.muted });
b += ctext(310, 448, 'A and B each go to both gates', { size: 17, fill: C.muted });
b += panel(620, 108, 250, 360);
b += t(645, 146, 'Truth table', { size: 20, weight: 700 });
b += tbl(645, 170, [50, 50, 50, 50], rows, { size: 22, bold: (r, c) => c >= 2 && r > 0 }).svg;
b += ctext(745, 428, 'S = A ⊕ B (sum)', { size: 17 }) + ctext(745, 452, 'C = A · B (carry)', { size: 17 });
export const figures = [{
  name: '01-half-adder',
  after: '## The half-adder',
  svg: svg(W, 500, 'Half-adder: sum and carry from two bits', b),
  alt: 'Circuit with inputs A and B each going to both an XOR gate and an AND gate. The XOR output is the sum S and the AND output is the carry C. Truth table for A, B, S, C: 0 0 gives 0 0; 0 1 gives 1 0; 1 0 gives 1 0; 1 1 gives 0 1.',
  caption: 'The half-adder: sum S = A XOR B and carry C = A AND B.',
}];
