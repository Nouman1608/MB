// Circular queue trace (revision notes 4.2.2): 4 slots; add A, B, C; remove twice; add K, L, M. The final array is produced by simulation.
import assert from 'node:assert/strict';
import { C, svg, t, panel, ctext, arr, W, cell } from '../aqa-a-cs-helpers.mjs';

export const slug = 'aqa-a-level-computer-science-7517-queues';
export const keys = ['front = 2', 'rear = 1', 'C, K, L, M'];

const N = 4, q = Array(N).fill(null); let front = 0, rear = -1, size = 0; const removed = [];
const add = (v) => { assert.ok(size < N); rear = (rear + 1) % N; q[rear] = v; size++; };
const rem = () => { const v = q[front]; front = (front + 1) % N; size--; removed.push(v); return v; };
add('A'); add('B'); add('C'); rem(); rem(); add('K'); add('L'); add('M');
assert.equal(front, 2); assert.equal(rear, 1); assert.equal(size, 4); assert.deepEqual(removed, ['A', 'B']);
const order = Array.from({ length: size }, (_, i) => q[(front + i) % N]);
assert.deepEqual(order, ['C', 'K', 'L', 'M']);

let b = panel(30, 108, 840, 330);
b += t(60, 146, 'Circular queue of 4 slots after: add A, B, C; remove twice (A, then B); add K, L, M', { size: 19, weight: 700 });
const cw = 120, x0 = 210, y = 200;
q.forEach((v, i) => {
  const isF = i === front, isR = i === rear;
  b += cell(x0 + i * cw, y, cw, 70, v, { size: 30, weight: 700, rx: 0, sw: 3, fill: C.cream });
  b += ctext(x0 + i * cw + cw / 2, y - 12, `q[${i}]`, { size: 16, fill: C.muted });
});
// pointers below the array
b += arr(x0 + front * cw + cw / 2 + 20, 350, x0 + front * cw + cw / 2 + 20, 278, { color: C.tealDark, w: 4, marker: 'ahT' });
b += ctext(x0 + front * cw + cw / 2 + 20, 376, `front = ${front}`, { size: 19, weight: 700, fill: C.tealDark });
b += arr(x0 + rear * cw + cw / 2 - 20, 350, x0 + rear * cw + cw / 2 - 20, 278, { color: C.rust, w: 4, marker: 'ahR' });
b += ctext(x0 + rear * cw + cw / 2 - 20, 376, `rear = ${rear}`, { size: 19, weight: 700, fill: C.rust });
b += ctext(W / 2, 418, `size = ${size}`, { size: 18, weight: 700 });
b += panel(30, 458, 840, 120);
b += ctext(W / 2, 498, `The queue holds ${order.join(', ')}, from the front. A further add is rejected.`, { size: 20, weight: 700 });
b += ctext(W / 2, 536, 'The same operations on a linear queue fail at L, with only two items held.', { size: 18, fill: C.muted });
export const figures = [{
  name: '01-circular-queue-trace',
  after: '## Worked example 1: the same operations, two queues',
  svg: svg(W, 610, 'A circular queue after wrapping round', b),
  alt: 'A circular queue of 4 slots after adding A, B and C, removing twice (A, then B) and adding K, L and M. The slots q[0] to q[3] hold L, M, C, K. The front pointer is 2, the rear pointer is 1 and the size is 4, so the queue holds C, K, L, M from the front and a further add is rejected. The same operations on a linear queue fail at L, with only two items held.',
  caption: 'Circular queue of 4 slots: after the wrap-round, front = 2, rear = 1 and the queue holds C, K, L, M.',
}];
