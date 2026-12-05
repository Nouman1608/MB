// FSM accepting strings of a and b that end in ab (revision notes 4.4.2.1). Transitions copied from the notes' table; acceptance is simulated.
import assert from 'node:assert/strict';
import { C, svg, t, panel, ctext, arr, W, state } from '../aqa-a-cs-helpers.mjs';

export const slug = 'aqa-a-level-computer-science-7517-regular-languages';
export const keys = ['baab', 'abb', 'S2', 'ending in ab'];

const T = { S0: { a: 'S1', b: 'S0' }, S1: { a: 'S1', b: 'S2' }, S2: { a: 'S1', b: 'S0' } };
const run = (s) => { let st = 'S0'; for (const c of s) st = T[st][c]; return st; };
assert.equal(run('baab'), 'S2'); assert.equal(run('abb'), 'S0');

const cy = 300, r = 34;
const P = { S0: [150, cy], S1: [450, cy], S2: [750, cy] };
const curve = (d) => `<path d="${d}" fill="none" stroke="${C.ink}" stroke-width="3.5" marker-end="url(#ah)"/>`;
const loop = (x) => curve(`M${x - 22} ${cy - 27} C ${x - 55} ${cy - 115}, ${x + 55} ${cy - 115}, ${x + 22} ${cy - 27}`);
let b = panel(30, 108, 840, 460);
b += t(56, 144, 'Finite state machine: strings of a and b ending in ab', { size: 19, weight: 700 });
b += arr(70, cy, 112, cy);
b += state(...P.S0, 'S0') + state(...P.S1, 'S1') + state(...P.S2, 'S2', { halt: true });
b += arr(P.S0[0] + r + 2, cy, P.S1[0] - r - 6, cy) + ctext(300, cy - 12, 'a', { size: 22, weight: 700 });
b += arr(P.S1[0] + r + 2, cy, P.S2[0] - r - 6, cy) + ctext(600, cy - 12, 'b', { size: 22, weight: 700 });
b += loop(P.S0[0]) + ctext(P.S0[0], cy - 112, 'b', { size: 22, weight: 700 });
b += loop(P.S1[0]) + ctext(P.S1[0], cy - 112, 'a', { size: 22, weight: 700 });
// S2 -a-> S1 (shallow arc below), S2 -b-> S0 (deep arc below)
b += curve(`M${P.S2[0] - 20} ${cy + 28} C ${P.S2[0] - 60} ${cy + 100}, ${P.S1[0] + 60} ${cy + 100}, ${P.S1[0] + 20} ${cy + 28}`);
b += ctext(600, cy + 100, 'a', { size: 22, weight: 700 });
b += curve(`M${P.S2[0] + 10} ${cy + 33} C ${P.S2[0] + 10} ${cy + 200}, ${P.S0[0] - 10} ${cy + 200}, ${P.S0[0] - 10} ${cy + 33}`);
b += ctext(450, cy + 178, 'b', { size: 22, weight: 700 });
b += ctext(750, cy - 52, 'accepting state', { size: 15, fill: C.muted });
b += panel(30, 588, 840, 100);
b += t(56, 626, 'baab:  S0, b, S0, a, S1, a, S1, b, S2 (accepting), so it is accepted', { size: 19 });
b += t(56, 664, 'abb:  S0, a, S1, b, S2, b, S0 (not accepting), so it is rejected', { size: 19 });
export const figures = [{
  name: '01-fsm-ending-in-ab',
  after: '### Worked example 1: an FSM with no output',
  svg: svg(W, 720, 'An FSM that accepts strings ending in ab', b),
  alt: 'A finite state machine with start state S0, state S1 and accepting state S2 drawn as a double circle. From S0, input a goes to S1 and input b stays in S0. From S1, input a stays in S1 and input b goes to S2. From S2, input a goes to S1 and input b goes to S0. The input baab ends in S2 so it is accepted; abb ends in S0 so it is rejected.',
  caption: 'An FSM accepting strings of a and b that end in ab: baab is accepted, abb is rejected.',
}];
