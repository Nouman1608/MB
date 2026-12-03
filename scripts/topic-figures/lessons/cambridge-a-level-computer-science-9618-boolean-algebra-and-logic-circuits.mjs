// Full adder built from two half adders and an OR gate (revision notes, "Adders").
import assert from 'node:assert/strict';
import { C, svg, t } from '../style.mjs';
import { W, cell, ln, arr, orGate } from '../_cambridge-a-cs-helpers.mjs';

export const slug = 'cambridge-a-level-computer-science-9618-boolean-algebra-and-logic-circuits';

// Check the structure against the full-adder truth table: S = A xor B xor Cin; Cout = two or more inputs are 1.
for (let n = 0; n < 8; n++) {
  const [A, B, Ci] = [(n >> 2) & 1, (n >> 1) & 1, n & 1];
  const s1 = A ^ B, c1 = A & B, s = s1 ^ Ci, c2 = s1 & Ci, cout = c1 | c2;
  assert.equal(s, (A + B + Ci) % 2);
  assert.equal(cout, A + B + Ci >= 2 ? 1 : 0);
}

const wire = (pts, col = C.ink, arrow = true) => {
  let s = '';
  for (let i = 0; i < pts.length - 1; i++) {
    const [x1, y1] = pts[i], [x2, y2] = pts[i + 1];
    s += i === pts.length - 2 && arrow ? arr(x1, y1, x2, y2, { color: col }) : ln(x1, y1, x2, y2, col, 3);
  }
  return s;
};
const ha = (x, y, name, cy1, cy2) => cell(x, y, 150, 110, [name], { fill: C.tealLight, size: 18, weight: 700, edge: C.tealDark, sw: 3 }) + t(x + 138, cy1 + 6, 'C', { size: 16, weight: 700, fill: C.tealDark, anchor: 'end' }) + t(x + 138, cy2 + 6, 'S', { size: 16, weight: 700, fill: C.tealDark, anchor: 'end' });

const or = orGate(700, 235);
let body = '';
// half adder 1 (inputs left, outputs right). Carry on top, sum below.
body += ha(150, 140, 'Half adder 1', 170, 220);
body += t(60, 176, 'A', { size: 22, weight: 700, anchor: 'end' }) + wire([[66, 170], [150, 170]]);
body += t(60, 226, 'B', { size: 22, weight: 700, anchor: 'end' }) + wire([[66, 220], [150, 220]]);
// half adder 2
body += ha(440, 290, 'Half adder 2', 320, 370);
body += t(60, 376, 'Cin', { size: 22, weight: 700, anchor: 'end' }) + wire([[70, 370], [440, 370]]);
// sum of HA1 into HA2 (upper input)
body += wire([[300, 220], [370, 220], [370, 320], [440, 320]]);
body += t(380, 262, 'A ⊕ B', { size: 17, weight: 700, fill: C.tealDark });
// carry of HA1 to OR
body += wire([[300, 170], [665, 170], [665, 219], [706, 219]]);
body += t(480, 160, 'A.B', { size: 17, weight: 700, fill: C.tealDark, anchor: 'middle' });
// carry of HA2 to OR
body += wire([[590, 320], [630, 320], [630, 251], [706, 251]]);
body += t(642, 300, '(A ⊕ B).Cin', { size: 17, weight: 700, fill: C.tealDark, anchor: 'start' });
body += or.svg;
body += t(735, 240, 'OR', { size: 18, weight: 700, anchor: 'middle' });
body += wire([[780, 235], [820, 235]]) + t(830, 241, 'Cout', { size: 22, weight: 700 });
// sum output
body += wire([[590, 370], [820, 370]]) + t(830, 376, 'S', { size: 22, weight: 700 });
body += t(W / 2, 440, 'Each half adder: S = A ⊕ B, C = A.B, for its own two inputs.', { size: 18, fill: C.muted, anchor: 'middle' });
body += t(W / 2, 470, 'Full adder: S = A ⊕ B ⊕ Cin, and Cout = 1 when two or more inputs are 1.', { size: 18, fill: C.muted, anchor: 'middle' });

export const figures = [{
  name: '01-full-adder-from-half-adders',
  after: '## Adders',
  svg: svg(W, 500, 'Full adder from two half adders', body),
  alt: 'A full adder circuit. Inputs A and B enter half adder 1, whose sum A XOR B passes into half adder 2 together with the carry in Cin. Half adder 2 gives the sum output S. The carry from half adder 1 (A AND B) and the carry from half adder 2 ((A XOR B) AND Cin) are the two inputs of an OR gate, which gives the carry out Cout.',
  caption: 'A full adder is two half adders plus one OR gate that combines their carries.',
}];
