// X = NOT (A OR B) OR (A AND C): circuit and truth table (revision notes, "Quick worked reminder").
import assert from 'node:assert/strict';
import { C, svg, t, panel } from '../style.mjs';
import { W, cell, arr, ln, ctext, table, andGate, orGate, notGate } from '../_cambridge-a-cs-helpers.mjs';

export const slug = 'cambridge-a-level-computer-science-9618-logic-gates-and-logic-circuits';

// truth table from the expression
const rows = [];
for (let n = 0; n < 8; n++) {
  const A = (n >> 2) & 1, B = (n >> 1) & 1, Cc = n & 1;
  const or = A | B, nor = or ? 0 : 1, and = A & Cc, X = nor | and;
  rows.push([A, B, Cc, or, nor, and, X]);
}
assert.deepEqual(rows.map((r) => r[6]), [1, 1, 0, 0, 0, 1, 0, 1]);

let body = '';
// circuit: inputs B (top), A (middle), C (bottom)
const or1 = orGate(120, 200), and1 = andGate(120, 330), not1 = notGate(216, 200), or2 = orGate(340, 265);
const ys = { B: 184, A: 216, C: 346 };
body += [or1, and1, not1, or2].map((g) => g.svg).join('');
body += t(44, ys.B + 6, 'B', { size: 22, weight: 700, anchor: 'end' }) + ln(52, ys.B, or1.in[0][0], ys.B);
body += t(44, ys.A + 6, 'A', { size: 22, weight: 700, anchor: 'end' }) + ln(52, ys.A, or1.in[1][0], ys.A);
body += ln(84, ys.A, 84, 314) + ln(84, 314, and1.in[0][0], 314) + `<circle cx="84" cy="${ys.A}" r="5" fill="${C.ink}"/>`;
body += t(44, ys.C + 6, 'C', { size: 22, weight: 700, anchor: 'end' }) + ln(52, ys.C, and1.in[1][0], 346);
// OR1 -> NOT
body += ln(or1.out[0], 200, not1.in[0][0], 200);
// NOT -> OR2 input 1
body += ln(not1.out[0], 200, 312, 200) + ln(312, 200, 312, or2.in[0][1]) + arr(312, or2.in[0][1], or2.in[0][0], or2.in[0][1]);
// AND -> OR2 input 2
body += ln(and1.out[0], 330, 294, 330) + ln(294, 330, 294, or2.in[1][1]) + arr(294, or2.in[1][1], or2.in[1][0], or2.in[1][1]);
body += arr(or2.out[0], 265, 450, 265) + t(458, 272, 'X', { size: 22, weight: 700 });
body += t(160, 156, 'A OR B', { size: 15, fill: C.muted, anchor: 'middle' });
body += t(244, 160, 'NOT', { size: 15, fill: C.muted, anchor: 'middle' });
body += t(160, 388, 'A AND C', { size: 15, fill: C.muted, anchor: 'middle' });
body += t(380, 322, 'OR', { size: 15, fill: C.muted, anchor: 'middle' });
body += ctext(260, 440, 'X = NOT (A OR B) OR (A AND C)', { size: 20, weight: 700, fill: C.tealDark });
body += ctext(260, 468, 'NOT (A OR B) could also be a single NOR gate.', { size: 16, fill: C.muted });
// table
const head = ['A', 'B', 'C', ['A OR', 'B'], ['NOT', '(A OR B)'], ['A AND', 'C'], 'X'];
const tbl = [head, ...rows.map((r) => r.map(String))];
const cols = [36, 36, 36, 62, 80, 62, 40];
body += `<g>${table(500, 130, cols, tbl, { rh: 36, size: 15, fills: (r, c) => (c === 6 ? C.cream : (r % 2 ? '#ffffff' : C.tealLight)), bold: (r, c) => c === 6 })}</g>`;

export const figures = [{
  name: '01-circuit-and-truth-table',
  after: '## Worked example 3: circuit → truth table → expression',
  svg: svg(W, 520, 'X = NOT (A OR B) OR (A AND C)', body),
  alt: 'A logic circuit with inputs B, A and C. An OR gate takes A and B and feeds a NOT gate; an AND gate takes A and C; an OR gate combines the NOT output and the AND output to give X. The truth table for A, B, C gives X as 1, 1, 0, 0, 0, 1, 0, 1 for the eight rows in binary order.',
  caption: 'The circuit for X = NOT (A OR B) OR (A AND C) and its truth table: X is 1 in rows 000, 001, 101 and 111.',
}];
