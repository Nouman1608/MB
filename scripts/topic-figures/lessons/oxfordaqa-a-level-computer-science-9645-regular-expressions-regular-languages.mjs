// FSM for an even number of 1s and its regular expression (notes: "Converting from an FSM to an expression").
import assert from 'node:assert/strict';
import { C, svg, t } from '../style.mjs';
import { W, ctext } from '../_oxa-cs-helpers.mjs';

export const slug = 'oxfordaqa-a-level-computer-science-9645-regular-expressions-regular-languages';

// recompute: machine and regex agree on the strings named in the notes
const run = (s) => { let st = 0; for (const c of s) if (c === '1') st ^= 1; return st === 0; };
const re = /^0*(10*10*)*$/;
for (const s of ['', '0', '11', '1010', '10001']) { assert.ok(run(s) && re.test(s)); }
assert.ok(!run('111') && !re.test('111'));

const ink = C.ink;
const circle = (cx, cy, label, acc) => `<circle cx="${cx}" cy="${cy}" r="46" fill="#ffffff" stroke="${ink}" stroke-width="3"/>` + (acc ? `<circle cx="${cx}" cy="${cy}" r="37" fill="none" stroke="${ink}" stroke-width="3"/>` : '') + t(cx, cy + 9, label, { size: 26, weight: 700, anchor: 'middle' });
const curve = (d) => `<path d="${d}" fill="none" stroke="${ink}" stroke-width="3" marker-end="url(#ah)"/>`;
let b = '';
b += circle(250, 270, 'S0', true) + circle(650, 270, 'S1', false);
b += curve('M 282 238 Q 450 150 614 238') + t(450, 190, '1', { size: 24, weight: 700, anchor: 'middle' });
b += curve('M 618 302 Q 450 390 286 302') + t(450, 378, '1', { size: 24, weight: 700, anchor: 'middle' });
b += curve('M 222 236 C 120 170 120 370 222 304') + t(118, 276, '0', { size: 24, weight: 700, anchor: 'middle' });
b += curve('M 678 236 C 780 170 780 370 678 304') + t(782, 276, '0', { size: 24, weight: 700, anchor: 'middle' });
b += curve('M 250 168 L 250 220') + t(250, 156, 'start', { size: 18, weight: 700, anchor: 'middle', fill: C.muted });
b += ctext(450, 450, 'Even number of 1s. Start state S0 is accepting (double ring).', { size: 18, fill: C.muted });
b += ctext(450, 490, 'Each trip S0 to S1 and back is 10*1, so the language is 0*(10*10*)*', { size: 21, weight: 700, fill: C.tealDark });
b += ctext(450, 524, 'Matches: empty string, 0, 11, 1010, 10001.   Rejects: 111.', { size: 18 });

export const figures = [{
  name: '01-even-ones-fsm',
  after: '## Regular expressions and FSMs are equivalent',
  svg: svg(W, 556, 'From an FSM to a regular expression', b),
  alt: 'Two-state finite state machine for an even number of 1s. S0 is the start and accepting state, S1 is the other state. Input 0 loops on each state; input 1 moves between S0 and S1. The regular expression is 0*(10*10*)*, which matches the empty string, 0, 11, 1010 and 10001 and rejects 111.',
  caption: 'An FSM accepting an even number of 1s, and its regular expression 0*(10*10*)*.',
}];
