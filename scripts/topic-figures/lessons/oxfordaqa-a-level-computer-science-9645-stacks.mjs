// Array stack `top` trace, size 3 (revision notes, "Worked reminder: a top trace").
import assert from 'node:assert/strict';
import { C, svg, t } from '../style.mjs';
import { W, cell, ctext } from '../_oxa-cs-helpers.mjs';

export const slug = 'oxfordaqa-a-level-computer-science-9645-stacks';
const ops = [['push', 'K'], ['push', 'M'], ['pop'], ['push', 'N'], ['push', 'P'], ['push', 'R'], ['peek']];
const size = 3; let top = -1; const arr = []; const steps = [];
for (const [op, v] of ops) {
  let ret = '';
  if (op === 'push') { if (top === size - 1) ret = 'overflow'; else { top++; arr[top] = v; } }
  else if (op === 'pop') { ret = arr[top]; top--; }
  else ret = arr[top];
  steps.push({ label: v ? `${op} ${v}` : op, ret, top, stack: arr.slice(0, top + 1) });
}
assert.deepEqual(steps.map((s) => [s.ret, s.top, s.stack.join('')]), [['', 0, 'K'], ['', 1, 'KM'], ['M', 0, 'K'], ['', 1, 'KN'], ['', 2, 'KNP'], ['overflow', 2, 'KNP'], ['P', 2, 'KNP']]);
const x0 = 70, colW = 116, cw = 80, ch = 56, yBase = 380; // bottom slot y
let body = '';
for (let r = 0; r < 3; r++) body += t(52, yBase - r * ch - ch / 2 + 7, `${r}`, { size: 17, weight: 700, fill: C.muted, anchor: 'end' });
body += t(52, 140, 'index', { size: 15, fill: C.muted, anchor: 'end' });
steps.forEach((s, i) => {
  const cx = x0 + i * colW + (colW - cw) / 2, mid = cx + cw / 2;
  body += t(mid, 160, s.label, { size: 18, weight: 700, anchor: 'middle', fill: s.ret === 'overflow' ? C.rust : C.ink });
  for (let r = 0; r < 3; r++) {
    const filled = r <= s.top;
    body += cell(cx, yBase - r * ch - ch, cw, ch, filled ? s.stack[r] : '', { size: 22, weight: 700, rx: 0, sw: 2.5, fill: filled ? (r === s.top ? C.cream : '#ffffff') : '#eef1f1', edge: r === s.top ? C.olive : C.ink });
  }
  body += t(mid, yBase + 34, `top = ${s.top}`, { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark });
  body += t(mid, yBase + 62, s.ret ? `returns ${s.ret}` : '', { size: 16, anchor: 'middle', fill: s.ret === 'overflow' ? C.rust : C.muted, weight: s.ret === 'overflow' ? 700 : 400 });
  if (s.top === 2 && i === 4) body += t(mid, 183, '(full)', { size: 15, anchor: 'middle', fill: C.muted });
});
body += cell(70, 495, 30, 24, [], { fill: C.cream, edge: C.olive, rx: 0, sw: 3 });
body += t(110, 513, 'the top item (the value at index top); empty slots are grey', { size: 16, fill: C.muted });
export const figures = [{
  name: '01-top-trace',
  after: '## Two pointer conventions for an array stack',
  svg: svg(W, 545, 'Stack of size 3: tracing top', body, 'top starts at −1; the stack is drawn bottom (index 0) to top'),
  alt: 'Seven snapshots of a three-slot array stack. Push K: top 0, stack K. Push M: top 1, K M. Pop returns M: top 0, K. Push N: top 1, K N. Push P: top 2, K N P, full. Push R: overflow, top stays 2. Peek returns P, top stays 2.',
  caption: 'A size-3 stack traced with the top pointer: pop returns M, the push of R overflows, and peek returns P without changing top.',
}];
