// Ordered-array priority queue, capacity 4 (notes: "Worked reminder: ordered array, capacity 4").
import assert from 'node:assert/strict';
import { C, svg, t } from '../style.mjs';
import { W, cell, ctext } from '../_oxa-cs-helpers.mjs';

export const slug = 'oxfordaqa-a-level-computer-science-9645-priority-queues';

// simulate: priority 1 highest; new item goes after entries of equal or higher priority
const q = [];
const log = [];
const enq = (p, n) => {
  if (q.length === 4) { log.push([`enqueue ${p}:${n}`, 'False (full)', [...q]]); return; }
  let i = 0; while (i < q.length && q[i][0] <= p) i++;
  q.splice(i, 0, [p, n]); log.push([`enqueue ${p}:${n}`, 'True', [...q]]);
};
const deq = () => { const e = q.shift(); log.push(['dequeue', `${e[0]}:${e[1]}`, [...q]]); };
enq(2, 'B'); enq(5, 'E'); enq(1, 'A'); enq(2, 'C'); enq(4, 'X'); deq(); enq(3, 'D'); deq();
const fmt = (a) => a.map((e) => `${e[0]}:${e[1]}`);
assert.deepEqual(fmt(log[3][2]), ['1:A', '2:B', '2:C', '5:E']);
assert.deepEqual(fmt(log[5][2]), ['2:B', '2:C', '5:E']);
assert.deepEqual(fmt(log[6][2]), ['2:B', '2:C', '3:D', '5:E']);
assert.equal(log[7][1], '2:B');

let b = '';
b += t(40, 124, 'Operation', { size: 18, weight: 700, fill: C.muted });
b += t(250, 124, 'Result', { size: 18, weight: 700, fill: C.muted });
[0, 1, 2, 3].forEach((i) => { b += ctext(580 + i * 64, 124, `[${i}]`, { size: 17, weight: 700, fill: C.muted }); });
log.forEach(([op, res, arr], i) => {
  const y = 138 + i * 46;
  const rejected = res.startsWith('False');
  b += t(40, y + 29, op, { size: 19, weight: 700 });
  b += t(250, y + 29, res, { size: 19, weight: 700, fill: rejected ? C.rust : C.tealDark });
  for (let k = 0; k < 4; k++) {
    const e = arr[k];
    b += cell(548 + k * 64, y + 2, 64, 38, e ? `${e[0]}:${e[1]}` : '-', { size: 18, weight: e ? 700 : 400, rx: 0, fill: e ? C.tealLight : '#ffffff', edge: C.tealDark, sw: 2 });
  }
});
b += ctext(450, 540, 'Priority 1 is highest. 2:C goes after 2:B because it arrived later. The rejected enqueue leaves the array unchanged.', { size: 16, fill: C.muted });

export const figures = [{
  name: '01-ordered-array-trace',
  after: '## Implementing with a one-dimensional array',
  svg: svg(W, 570, 'Ordered-array priority queue, capacity 4', b),
  alt: 'Trace of eight operations on an ordered array of capacity 4, priority 1 highest. enqueue 2:B gives 2:B. enqueue 5:E gives 2:B, 5:E. enqueue 1:A gives 1:A, 2:B, 5:E. enqueue 2:C gives 1:A, 2:B, 2:C, 5:E. enqueue 4:X is rejected because the queue is full. dequeue returns 1:A leaving 2:B, 2:C, 5:E. enqueue 3:D gives 2:B, 2:C, 3:D, 5:E. dequeue returns 2:B leaving 2:C, 3:D, 5:E.',
  caption: 'Priority-queue trace on an ordered array of capacity 4 (priority 1 highest, entries shown as priority:item).',
}];
