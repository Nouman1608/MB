// Start and stop bit framing overhead (revision notes 4.9.1). 8 data bits in a 10-bit and a 12-bit frame.
import assert from 'node:assert/strict';
import { C, svg, t, panel, ctext, W, cell } from '../aqa-a-cs-helpers.mjs';

export const slug = 'aqa-a-level-computer-science-7517-communication';
export const keys = ['start bit', 'stop bit', '80%', '66.7%'];

assert.equal(8 / 10, 0.8);
assert.equal((8 / 12 * 100).toFixed(1), '66.7');

const FILL = { start: '#f3d5c4', data: C.cream, parity: C.tealLight, stop: '#d6dff0' };
function frame(y, title, parts, result) {
  let s = panel(30, y, 840, 170);
  s += t(60, y + 38, title, { size: 20, weight: 700 });
  const cw = 60, total = parts.length * cw, x0 = Math.round((W - total) / 2);
  parts.forEach(([kind, label], i) => { s += cell(x0 + i * cw, y + 58, cw, 54, label, { size: 15, weight: 700, rx: 0, sw: 2, fill: FILL[kind] }); });
  s += ctext(W / 2, y + 144, result, { size: 20, weight: 700, fill: C.tealDark });
  return s;
}
const f1 = [['start', 'start'], ...Array.from({ length: 8 }, () => ['data', 'data']), ['stop', 'stop']];
const f2 = [['start', 'start'], ...Array.from({ length: 8 }, () => ['data', 'data']), ['parity', 'parity'], ['stop', 'stop'], ['stop', 'stop']];
assert.equal(f1.length, 10); assert.equal(f2.length, 12);
let b = frame(108, 'Frame: 1 start bit + 8 data bits + 1 stop bit = 10 bits', f1, '8 data bits ÷ 10 bits = 80% efficient');
b += frame(298, 'With parity and two stop bits: 12 bits', f2, '8 data bits ÷ 12 bits = 66.7% efficient');
export const figures = [{
  name: '01-start-stop-overhead',
  after: '### Start and stop bits',
  svg: svg(W, 500, 'Start and stop bits add overhead', b),
  alt: 'Two asynchronous frames carrying 8 data bits. The first has 1 start bit, 8 data bits and 1 stop bit, 10 bits in all, so 8 divided by 10 is 80 percent efficient. The second adds a parity bit and uses two stop bits, 12 bits in all, so 8 divided by 12 is 66.7 percent efficient.',
  caption: 'Start and stop bits around each character: 8 data bits in 10 bits is 80% efficient; with parity and two stop bits, 66.7%.',
}];
