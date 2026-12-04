// Half-adder circuit and truth table (notes: "Adders").
import assert from 'node:assert/strict';
import { C, svg, t } from '../style.mjs';
import { W, ctext, ln, table, andGate, xorGate } from '../_oxa-cs-helpers.mjs';

export const slug = 'oxfordaqa-a-level-computer-science-9645-logic-gates';

// recompute: S = A xor B, C = A and B
const rows = [];
for (const A of [0, 1]) for (const B of [0, 1]) rows.push([A, B, A ^ B, A & B]);
assert.deepEqual(rows, [[0, 0, 0, 0], [0, 1, 1, 0], [1, 0, 1, 0], [1, 1, 0, 1]]);

let b = '';
const x = xorGate(320, 170), a = andGate(320, 290);
b += x.svg + a.svg;
const wire = (...p) => ln(...p, C.ink, 3);
const dotc = (cx, cy) => `<circle cx="${cx}" cy="${cy}" r="6" fill="${C.ink}"/>`;
// A: source y=150 -> down to AND top input (y=274); B: source y=300 -> up to XOR bottom input (y=186)
b += t(70, 162, 'A', { size: 24, weight: 700, anchor: 'end' }) + t(70, 314, 'B', { size: 24, weight: 700, anchor: 'end' });
b += wire(84, 154, x.in[0][0], 154) + wire(200, 154, 200, a.in[0][1]) + wire(200, a.in[0][1], a.in[0][0], a.in[0][1]);
b += wire(84, 306, a.in[1][0], 306) + wire(250, 306, 250, x.in[1][1]) + wire(250, x.in[1][1], x.in[1][0], x.in[1][1]);
b += dotc(200, 154) + dotc(250, 306);
b += wire(x.out[0], x.out[1], 470, x.out[1]) + wire(a.out[0], a.out[1], 470, a.out[1]);
b += t(486, 177, 'S = A ⨁ B', { size: 22, weight: 700, fill: C.rust });
b += t(486, 297, 'C = A⋅B', { size: 22, weight: 700, fill: C.rust });
b += t(300, 120, 'XOR', { size: 16, weight: 700, fill: C.muted, anchor: 'middle' });
b += t(300, 372, 'AND', { size: 16, weight: 700, fill: C.muted, anchor: 'middle' });
b += ctext(280, 418, 'Dots mark joined wires; wires that cross are not joined.', { size: 15, fill: C.muted });
const cols = [60, 60, 60, 60];
b += table(640, 130, cols, [['A', 'B', 'S', 'C'], ...rows.map((r) => r.map(String))], { rh: 44, size: 20 });
b += ctext(760, 400, 'Half-adder truth table', { size: 17, weight: 700 });

export const figures = [{
  name: '01-half-adder',
  after: '## The half-adder',
  svg: svg(W, 450, 'The half-adder', b),
  alt: 'A half-adder circuit: inputs A and B feed an XOR gate giving the sum S and an AND gate giving the carry C. Truth table rows A B S C: 0 0 0 0; 0 1 1 0; 1 0 1 0; 1 1 0 1.',
  caption: 'Half-adder: S = A XOR B and C = A AND B.',
}];
