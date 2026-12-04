// Unary increment: rules as a state diagram and a trace of 111 -> 1111 (revision notes, "Worked reminder 1").
import assert from 'node:assert/strict';
import { C, svg, t } from '../style.mjs';
import { W, cell, ctext, arr } from '../_oxa-cs-helpers.mjs';

export const slug = 'oxfordaqa-a-level-computer-science-9645-turing-machines';
// rules: d(S0,1)=(S0,1,R)  d(S0,blank)=(SH,1,R)
const rules = { 'S0|1': ['S0', '1', 1], 'S0|□': ['SH', '1', 1] };
let tape = ['1', '1', '1', '□', '□', '□']; let head = 0, state = 'S0'; const rows = [{ tape: [...tape], head, state }];
while (state !== 'SH') { const [ns, w, mv] = rules[`${state}|${tape[head]}`]; tape[head] = w; head += mv; state = ns; rows.push({ tape: [...tape], head, state }); }
assert.equal(rows.length - 1, 4);
assert.equal(rows[4].tape.slice(0, 4).join(''), '1111');
const circle = (x, y, label, o = {}) => `<circle cx="${x}" cy="${y}" r="36" fill="${o.fill || '#ffffff'}" stroke="${C.ink}" stroke-width="3"/>` + (o.dbl ? `<circle cx="${x}" cy="${y}" r="29" fill="none" stroke="${C.ink}" stroke-width="2.5"/>` : '') + t(x, y + 7, label, { size: 20, weight: 700, anchor: 'middle' });
let body = '';
body += circle(250, 210, 'S0', { fill: C.cream }) + circle(550, 210, 'SH', { fill: C.tealLight, dbl: true });
body += arr(150, 210, 210, 210) + t(150, 190, 'start', { size: 16, fill: C.muted, anchor: 'middle' });
body += arr(288, 210, 508, 210) + t(398, 196, '□ / 1, R', { size: 18, weight: 700, anchor: 'middle', fill: C.tealDark });
body += `<path d="M232 176 C200 100 300 100 268 176" fill="none" stroke="${C.ink}" stroke-width="3.5" marker-end="url(#ah)"/>` + t(250, 98, '1 / 1, R', { size: 18, weight: 700, anchor: 'middle', fill: C.tealDark });
body += ctext(450, 292, 'Arc labels: symbol read / symbol written, move (R = right). SH is the halting state.', { size: 16, fill: C.muted });
body += ctext(450, 340, 'Trace: input 111 becomes 1111 in 4 steps', { size: 19, weight: 700 });
const x0 = 230, cw = 56;
rows.forEach((r, i) => {
  const y = 365 + i * 62;
  body += t(x0 - 18, y + 33, i === 0 ? 'start' : `step ${i}`, { size: 18, weight: 700, anchor: 'end' });
  r.tape.forEach((s, k) => { body += cell(x0 + k * cw, y, cw, 48, s, { size: 22, weight: 700, rx: 0, sw: k === r.head ? 4 : 2, edge: k === r.head ? C.rust : C.ink, fill: k === r.head ? C.cream : '#ffffff' }); });
  body += t(x0 + 6 * cw + 20, y + 32, `state ${r.state}${r.state === 'SH' ? ' (halted)' : ''}`, { size: 18, weight: 700, fill: C.tealDark });
});
const ky = 365 + 5 * 62 + 10;
body += cell(x0, ky, 30, 24, [], { fill: C.cream, edge: C.rust, rx: 0, sw: 4 });
body += t(x0 + 42, ky + 18, 'square under the read-write head;  □ = blank', { size: 16, fill: C.muted });
export const figures = [{
  name: '01-unary-increment',
  after: '## Two ways to write the rules',
  svg: svg(W, ky + 50, 'Turing machine: unary increment', body),
  alt: 'State diagram with start state S0 and halting state SH. A loop on S0 is labelled 1 slash 1, R. An arc from S0 to SH is labelled blank slash 1, R. Below, the tape 1 1 1 blank is traced: the head passes over each 1 in steps 1 to 3 staying in S0, and in step 4 writes a 1 on the blank and the machine halts in SH with tape 1 1 1 1.',
  caption: 'Unary increment: the machine passes over every 1, then writes a 1 on the first blank, so 111 becomes 1111 in 4 steps.',
}];
