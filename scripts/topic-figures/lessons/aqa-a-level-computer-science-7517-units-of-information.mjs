// How many bits are needed (revision notes 4.5.3): smallest n with 2^n >= N. The bit counts are recomputed.
import assert from 'node:assert/strict';
import { tableFig } from '../aqa-a-cs-helpers.mjs';

export const slug = 'aqa-a-level-computer-science-7517-units-of-information';
export const keys = ['26', '100', '257', '1,000'];

const bits = (N) => { let n = 0; while (2 ** n < N) n++; return n; };
const data = [[26, 5, '2^4 = 16 is too few; 2^5 = 32'], [100, 7, '2^6 = 64 is too few; 2^7 = 128'], [257, 9, '2^8 = 256 is one short'], [1000, 10, '2^9 = 512 is too few; 2^10 = 1,024']];
data.forEach(([N, n]) => assert.equal(bits(N), n));
const rows = [['Values to store', 'Bits needed', 'Check'], ...data.map(([N, n, c]) => [N.toLocaleString('en-GB'), String(n), c])];
export const figures = [{
  name: '01-bits-needed',
  after: '### How many bits are needed?',
  svg: tableFig('How many bits are needed?', [200, 180, 460], rows, { size: 21, aligns: ['c', 'c', 'l'], bold: (r, c) => c === 1 && r > 0, foot: ['Find the smallest n with 2^n at least the number of values: round up.'] }),
  alt: 'Table of how many bits are needed. 26 values need 5 bits because 2 to the 4 is 16, too few, and 2 to the 5 is 32. 100 values need 7 bits because 2 to the 6 is 64, too few, and 2 to the 7 is 128. 257 values need 9 bits because 2 to the 8 is 256, one short. 1,000 values need 10 bits because 2 to the 9 is 512, too few, and 2 to the 10 is 1,024.',
  caption: 'Bits needed for 26, 100, 257 and 1,000 values: the smallest n with 2^n at least the number of values.',
}];
