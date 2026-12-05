// Turing machine that inverts a binary string (revision notes, 4.4.5). The output tape is produced by running the rules.
import assert from 'node:assert/strict';
import { C, svg, t, panel, ctext, arr, W, tbl, state, cellRow } from '../aqa-a-cs-helpers.mjs';

export const slug = 'aqa-a-level-computer-science-7517-a-model-of-computation';
export const keys = ['1011', '0100', 'S0', 'halting'];

const rules = { 'S0,0': ['S0', '1', 1], 'S0,1': ['S0', '0', 1], 'S0,□': ['S1', '□', 1] };
function run(input) {
  const tape = [...input, '□']; let st = 'S0', pos = 0;
  while (rules[`${st},${tape[pos]}`]) { const [n, w, m] = rules[`${st},${tape[pos]}`]; tape[pos] = w; pos += m; st = n; }
  assert.equal(st, 'S1');
  return tape.slice(0, input.length).join('');
}
const out = run('1011');
assert.equal(out, '0100');

let b = '';
b += t(60, 120, 'State transition diagram', { size: 19, weight: 700, fill: C.muted });
b += state(170, 290, 'S0') + state(420, 290, 'S1', { halt: true });
b += arr(60, 290, 132, 290);
b += t(60, 270, 'start', { size: 16, fill: C.muted });
b += `<path d="M148 260 C 110 170, 230 170, 192 260" fill="none" stroke="${C.ink}" stroke-width="3.5" marker-end="url(#ah)"/>`;
b += ctext(170, 160, ['0 / 1, R', '1 / 0, R'], { size: 18, weight: 700, lh: 1.25 });
b += arr(206, 290, 382, 290);
b += ctext(294, 278, '□ / □, R', { size: 18, weight: 700 });
b += ctext(420, 352, 'halting state', { size: 16, fill: C.muted });
b += ctext(240, 390, 'Arrow label: read / write, move', { size: 16, fill: C.muted });
const rows = [['State', 'Read', 'Write', 'Move', 'Next'], ['S0', '0', '1', 'R', 'S0'], ['S0', '1', '0', 'R', 'S0'], ['S0', '□', '□', 'R', 'S1']];
b += t(640, 130, 'Transition table', { size: 19, weight: 700, fill: C.muted, anchor: 'middle' });
b += tbl(500, 150, [64, 56, 56, 56, 64], rows, { size: 19 }).svg;
b += panel(30, 420, 840, 150);
b += t(450, 458, 'Input 1011 produces 0100: each 0 is written as 1 and each 1 as 0', { size: 19, weight: 700, anchor: 'middle' });
b += t(150, 506, 'Input', { size: 18, weight: 700, anchor: 'end' });
b += cellRow(170, 480, [...'1011'], { fills: () => C.cream });
b += arr(410, 502, 500, 502);
b += t(590, 506, 'Output', { size: 18, weight: 700, anchor: 'end' });
b += cellRow(610, 480, [...out], { fills: () => C.tealLight });
export const figures = [{
  name: '01-invert-machine',
  after: '## Worked example 1: inverting a binary number',
  svg: svg(W, 600, 'A Turing machine that inverts a binary string', b),
  alt: 'State transition diagram of a Turing machine with start state S0 and halting state S1. S0 has a loop for reading 0, writing 1 and moving right, and reading 1, writing 0 and moving right. An arrow from S0 to S1 is labelled blank, blank, move right. A transition table lists the same three rules. The input 1011 produces the output 0100.',
  caption: 'The inverting machine as a state transition diagram and a table: input 1011 produces 0100.',
}];
