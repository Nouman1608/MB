// Circular queue with a count, size 3 (notes: "Worked reminder: a count-based trace").
import assert from 'node:assert/strict';
import { C, svg, t } from '../style.mjs';
import { W, cell, ctext } from '../_oxa-cs-helpers.mjs';

export const slug = 'oxfordaqa-a-level-computer-science-9645-queues';

// simulate: size 3, front 0, rear -1, count 0
const size = 3; const arr = [null, null, null]; let front = 0, rear = -1, count = 0;
const enq = (v) => { rear = (rear + 1) % size; arr[rear] = v; count++; };
const deq = () => { const v = arr[front]; front = (front + 1) % size; count--; return v; };
const snap = (label) => ({ label, arr: [...arr], front, rear, count, inq: Array.from({ length: size }, (_, i) => (i - front + size) % size < count) });
const states = [snap('start')];
['X', 'Y', 'Z'].forEach(enq); states.push(snap('enqueue X, Y, Z'));
assert.equal(deq(), 'X'); states.push(snap('dequeue (returns X)'));
enq('W'); states.push(snap('enqueue W'));
assert.deepEqual([states[3].front, states[3].rear, states[3].count], [1, 0, 3]);
assert.deepEqual(states[2].arr, ['X', 'Y', 'Z']);
assert.deepEqual(states[3].arr, ['W', 'Y', 'Z']);

let b = '';
b += t(40, 124, 'After', { size: 18, weight: 700, fill: C.muted });
b += ctext(430, 124, 'Array', { size: 18, weight: 700, fill: C.muted });
b += t(638, 124, 'front', { size: 18, weight: 700, fill: C.muted, anchor: 'middle' }) + t(718, 124, 'rear', { size: 18, weight: 700, fill: C.muted, anchor: 'middle' }) + t(790, 124, 'count', { size: 18, weight: 700, fill: C.muted });
states.forEach((s, i) => {
  const y = 142 + i * 82;
  b += t(40, y + 36, s.label, { size: 19, weight: 700 });
  for (let k = 0; k < size; k++) {
    b += cell(340 + k * 90, y, 90, 56, s.arr[k] || '', { size: 22, weight: 700, rx: 0, fill: s.inq[k] ? C.tealLight : '#ffffff', edge: C.tealDark, sw: 2.5 });
  }
  const cnt = s.count === 3 ? '3 (full)' : String(s.count);
  b += t(638, y + 36, String(s.front), { size: 21, weight: 700, anchor: 'middle' });
  b += t(718, y + 36, String(s.rear), { size: 21, weight: 700, anchor: 'middle' });
  b += t(790, y + 36, cnt, { size: 21, weight: 700 });
});
b += cell(40, 484, 26, 22, '', { fill: C.tealLight, edge: C.tealDark, sw: 2 }) + t(74, 502, 'item is in the queue', { size: 16 });
b += cell(290, 484, 26, 22, '', { fill: '#ffffff', edge: C.tealDark, sw: 2 }) + t(324, 502, 'empty, or left over and not in the queue', { size: 16 });
b += ctext(450, 540, 'Size 3, front = 0, rear = -1, count = 0 at the start. Logical queue at the end: Y, Z, W.', { size: 18, weight: 700, fill: C.tealDark });

export const figures = [{
  name: '01-circular-queue-count-trace',
  after: '## Implementation 2: a circular queue with one spare slot',
  svg: svg(W, 570, 'Circular queue with a count: size 3', b),
  alt: 'Trace of a circular queue of size 3 using front, rear and count. After enqueue X, Y, Z: array X, Y, Z, front 0, rear 2, count 3 (full). After dequeue returning X: array unchanged, front 1, rear 2, count 2. After enqueue W: array W, Y, Z, front 1, rear 0, count 3 (full). The queue contains Y, Z, W.',
  caption: 'Circular queue of size 3 with a count: after enqueue W the rear wraps to index 0 and the queue holds Y, Z, W.',
}];
