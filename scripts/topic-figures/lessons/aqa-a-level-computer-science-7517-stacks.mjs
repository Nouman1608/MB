// Stack trace from the revision notes (4.2.3): maxSize 3, top starts at -1. States are produced by simulation and checked against the notes.
import assert from 'node:assert/strict';
import { tableFig } from '../aqa-a-cs-helpers.mjs';

export const slug = 'aqa-a-level-computer-science-7517-stacks';
export const keys = ['Push(A)', 'overflow', 'underflow', 'Peek'];

const max = 3; const s = []; let top = -1;
const rows = [['Operation', 'top after', 'Stack, bottom → top', 'Returned or message']];
const show = () => (s.length ? s.join(', ') : 'empty');
const push = (v) => { if (top === max - 1) { rows.push([`Push(${v})`, String(top), show(), 'overflow: top = maxSize − 1']); return; } top++; s[top] = v; rows.push([`Push(${v})`, String(top), show(), '']); };
const pop = () => { if (top === -1) { rows.push(['Pop', String(top), show(), 'underflow']); return; } const v = s[top]; s.length = top; top--; rows.push(['Pop', String(top), show(), v]); };
const peek = () => { rows.push(['Peek', String(top), show(), s[top]]); };
push('A'); push('B'); push('C'); push('D'); pop(); peek(); pop(); pop(); pop();
const exp = [['Push(A)', '0', 'A', ''], ['Push(B)', '1', 'A, B', ''], ['Push(C)', '2', 'A, B, C', ''], ['Push(D)', '2', 'A, B, C', 'overflow: top = maxSize − 1'], ['Pop', '1', 'A, B', 'C'], ['Peek', '1', 'A, B', 'B'], ['Pop', '0', 'A', 'B'], ['Pop', '-1', 'empty', 'A'], ['Pop', '-1', 'empty', 'underflow']];
assert.deepEqual(rows.slice(1), exp);
const shown = rows.map((r) => r.map((c) => (c === '-1' ? '−1' : c)));
export const figures = [{
  name: '01-stack-trace',
  after: '## Worked example 1: tracing a sequence',
  svg: tableFig('Tracing a stack of maxSize 3', [190, 130, 250, 270], shown, { size: 19, aligns: ['l', 'c', 'l', 'l'], foot: ['Peek returned B and the next Pop also returned B, because Peek left it in place.'] }),
  alt: 'Trace of a stack with maxSize 3. Push(A): top 0, stack A. Push(B): top 1, A, B. Push(C): top 2, A, B, C. Push(D): top stays 2, overflow because top equals maxSize minus 1. Pop: top 1, A, B, returns C. Peek: top 1, returns B. Pop: top 0, A, returns B. Pop: top minus 1, empty, returns A. Pop: top minus 1, empty, underflow. Peek returned B and the next Pop also returned B.',
  caption: 'Stack trace with maxSize 3: overflow on the fourth push, underflow on the last pop.',
}];
