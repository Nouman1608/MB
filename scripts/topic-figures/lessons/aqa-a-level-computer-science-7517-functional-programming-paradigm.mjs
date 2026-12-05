// Partial function application of volume (revision notes 4.12.1).
import assert from 'node:assert/strict';
import { tableFig } from '../aqa-a-cs-helpers.mjs';

export const slug = 'aqa-a-level-computer-science-7517-functional-programming-paradigm';
export const keys = ['volume', 'partial'];

assert.equal(2 * 3 * 4, 24);
const rows = [
  ['Expression', 'Type', 'Value'],
  ['volume', 'integer → integer → integer → integer', 'the function'],
  ['volume 2', 'integer → integer → integer', 'needs w and h'],
  ['volume 2 3', 'integer → integer', 'needs h'],
  ['volume 2 3 4', 'integer', '24'],
];
export const figures = [{
  name: '01-partial-application-volume',
  after: '## Partial function application',
  svg: tableFig('Partial function application: volume l w h', [200, 420, 220], rows, { size: 20, aligns: ['l', 'l', 'l'], subtitle: null, bold: (r, c) => c === 0 && r > 0, foot: ['Each argument supplied removes one type from the front of the type.', 'The number of arrows left is the number of arguments still needed.'] }),
  alt: 'Table of partial application of volume, a function of length, width and height. volume has type integer to integer to integer to integer and is the function. volume 2 has type integer to integer to integer and needs w and h. volume 2 3 has type integer to integer and needs h. volume 2 3 4 has type integer and its value is 24. Each argument supplied removes one type from the front of the type.',
  caption: 'Each argument supplied to volume removes one type from the front; volume 2 3 4 is the integer 24.',
}];
