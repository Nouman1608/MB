// Stack (LIFO) beside queue (FIFO), from the revision notes' "at a glance" sections.
import { C, svg, t, panel } from '../style.mjs';
import { W, cell, arr, ctext } from '../_cambridge-a-cs-helpers.mjs';

export const slug = 'cambridge-a-level-computer-science-9618-introduction-to-abstract-data-types-adt';

let body = '';
// stack
body += panel(30, 112, 400, 470, C.tealLight, C.tealDark);
body += ctext(230, 148, 'Stack: LIFO', { size: 24, weight: 700, fill: C.tealDark });
body += ctext(230, 174, 'last in, first out', { size: 17, fill: C.muted });
const sx = 160, sw = 140;
for (let i = 0; i < 4; i++) body += cell(sx, 290 + i * 54, sw, 54, 'item', { size: 18, rx: 0, fill: i === 0 ? C.cream : '#ffffff', edge: i === 0 ? C.olive : C.ink });
body += `<path d="M${sx} 270 V${290 + 4 * 54 + 2} H${sx + sw} V270" fill="none" stroke="${C.ink}" stroke-width="4"/>`;
body += arr(sx + 30, 200, sx + 30, 280, { color: C.tealDark, marker: 'ahT' });
body += t(sx + 14, 240, 'push', { size: 19, weight: 700, fill: C.tealDark, anchor: 'end' });
body += arr(sx + sw - 30, 280, sx + sw - 30, 200, { color: C.rust, marker: 'ahR' });
body += t(sx + sw - 14, 240, 'pop', { size: 19, weight: 700, fill: C.rust });
body += t(sx + sw + 12, 322, '← top', { size: 18, weight: 700 });
body += ctext(230, 548, ['Items go in and out at the top only.'], { size: 17 });
// queue
body += panel(450, 112, 420, 470, C.cream, C.olive);
body += ctext(660, 148, 'Queue: FIFO', { size: 24, weight: 700, fill: C.olive });
body += ctext(660, 174, 'first in, first out', { size: 17, fill: C.muted });
const qx = 484, qw = 88;
for (let i = 0; i < 4; i++) body += cell(qx + i * qw, 300, qw, 70, 'item', { size: 18, rx: 0, fill: i === 0 ? '#f6d9cc' : '#ffffff', edge: i === 0 ? C.rust : C.ink });
body += arr(qx + qw / 2, 380, qx + qw / 2, 440, { color: C.rust, marker: 'ahR' });
body += t(qx + qw / 2, 466, 'dequeue', { size: 19, weight: 700, fill: C.rust, anchor: 'middle' });
body += t(qx + qw / 2, 288, 'front', { size: 18, weight: 700, anchor: 'middle' });
body += arr(qx + 4 * qw - qw / 2, 440, qx + 4 * qw - qw / 2, 380, { color: C.tealDark, marker: 'ahT' });
body += t(qx + 4 * qw - qw / 2, 466, 'enqueue', { size: 19, weight: 700, fill: C.tealDark, anchor: 'middle' });
body += t(qx + 4 * qw - qw / 2, 288, 'rear', { size: 18, weight: 700, anchor: 'middle' });
body += ctext(660, 548, ['Join at the rear, leave from the front.'], { size: 17 });
body += ctext(W / 2, 616, 'Push onto a full stack is overflow; pop from an empty stack is underflow.', { size: 17, fill: C.muted });

export const figures = [{
  name: '01-stack-and-queue',
  after: '## Queue',
  svg: svg(W, 650, 'Stack and queue', body),
  alt: 'Two structures. A stack is last in, first out: items are pushed onto and popped from the top only. A queue is first in, first out: items are enqueued at the rear and dequeued from the front. Pushing onto a full stack is overflow and popping an empty stack is underflow.',
  caption: 'A stack is LIFO (push and pop at the top); a queue is FIFO (enqueue at the rear, dequeue from the front).',
}];
