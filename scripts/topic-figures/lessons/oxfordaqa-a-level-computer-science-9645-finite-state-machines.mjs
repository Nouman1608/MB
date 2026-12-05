// FSM that accepts strings ending in ab (notes: "Worked reminder 1: ends in ab").
import assert from 'node:assert/strict';
import { C, svg, t } from '../style.mjs';
import { W, ctext, arr, table } from '../_oxa-cs-helpers.mjs';
import { state, trans, loop } from '../_oxa-cs-b01.mjs';

export const slug = 'oxfordaqa-a-level-computer-science-9645-finite-state-machines';
const T = { S0: { a: 'S1', b: 'S0' }, S1: { a: 'S1', b: 'S2' }, S2: { a: 'S1', b: 'S0' } };
const run = (s) => { let q = 'S0'; const p = [q]; for (const ch of s) { q = T[q][ch]; p.push(q); } return p; };
const traces = ['bbab', 'aabb', 'ba'].map((s) => { const p = run(s); return [s, p.join(', '), p[p.length - 1] === 'S2' ? 'accepted' : 'rejected']; });
assert.deepEqual(traces.map((r) => r[1]), ['S0, S0, S0, S1, S2', 'S0, S1, S1, S2, S0', 'S0, S0, S1']);
assert.deepEqual(traces.map((r) => r[2]), ['accepted', 'rejected', 'rejected']);

const P0 = [200, 320], P1 = [450, 320], P2 = [700, 320];
let b = '';
b += arr(92, 320, 156, 320, {}) + t(124, 304, 'start', { size: 17, fill: C.muted, anchor: 'middle' });
b += loop(200, 320, 'b') + loop(450, 320, 'a');
b += trans(P0, P1, -1, 'a');
b += trans(P1, P2, -26, 'b', {});
b += trans(P2, P1, -26, 'a', { lab: -22 });
b += trans(P2, P0, -95, 'b', {});
b += state(...P0, 'S0') + state(...P1, 'S1') + state(...P2, 'S2', { accepting: true });
b += t(700, 392, '', {});
b += ctext(450, 130, 'Accepts strings that end in ab (double circle = accepting state)', { size: 19, fill: C.muted });
const rows = [['String', 'State path', 'Result'], ...traces];
b += table(120, 520, [140, 380, 140], rows, { rh: 44, size: 19, aligns: ['c', 'l', 'c'], fills: (r, c) => (r > 0 && rows[r][2] === 'rejected' ? C.cream : (r % 2 ? '#ffffff' : C.tealLight)) });
b += ctext(450, 520 + 4 * 44 + 32, 'Only the last state matters: aabb passes through S2 but finishes in S0.', { size: 18, fill: C.muted });
b += t(120, 520 + 4 * 44 + 66, 'Key: cream row = string rejected.', { size: 16, fill: C.muted });
export const figures = [{
  name: '01-ends-in-ab',
  after: '### Worked example 2: strings ending in ab',
  svg: svg(W, 520 + 4 * 44 + 90, 'State diagram: strings ending in ab', b),
  alt: 'Three states. S0 is the start state: b loops back to S0 and a goes to S1. S1: a loops to S1 and b goes to S2. S2 is the accepting state: a goes to S1 and b goes to S0. Traces: bbab path S0, S0, S0, S1, S2 accepted; aabb path S0, S1, S1, S2, S0 rejected; ba path S0, S0, S1 rejected.',
  caption: 'An FSM accepting strings that end in ab. bbab finishes in S2 and is accepted; aabb passes through S2 but finishes in S0, so it is rejected.',
}];
