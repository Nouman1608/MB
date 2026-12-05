// Orders of complexity table from the revision notes (4.4.4.3).
import { tableFig } from '../aqa-a-cs-helpers.mjs';
export const slug = 'aqa-a-level-computer-science-7517-classification-of-algorithms';
export const keys = ['O(n log n)', 'Quasi-linear', 'Merge sort', 'O(2ⁿ)'];
const rows = [
  ['Big-O', 'Name', 'Typical example'],
  ['O(1)', 'Constant', 'Reading an array element'],
  ['O(log n)', 'Logarithmic', 'Binary search; binary tree search (balanced)'],
  ['O(n)', 'Linear', 'Linear search'],
  ['O(n log n)', 'Quasi-linear', 'Merge sort'],
  ['O(n²)', 'Polynomial', 'Bubble sort; nested loops'],
  ['O(2ⁿ)', 'Exponential', 'Trying every subset'],
  ['O(n!)', 'Factorial', 'Trying every ordering'],
];
export const figures = [{
  name: '01-orders-of-complexity',
  after: '## 4.4.4.3 Order of complexity',
  svg: tableFig('Orders of complexity', [190, 220, 430], rows, { size: 20, aligns: ['c', 'l', 'l'], bold: (r, c) => c === 0 && r > 0, foot: ['Big-O keeps the fastest-growing term and drops constant multipliers, so 3n² + 5n + 20 is O(n²). Rows run from slowest-growing to fastest-growing.'] }),
  alt: 'Table of orders of complexity with a typical example each. O(1) constant: reading an array element. O(log n) logarithmic: binary search, balanced binary tree search. O(n) linear: linear search. O(n log n) quasi-linear: merge sort. O(n squared) polynomial: bubble sort, nested loops. O(2 to the n) exponential: trying every subset. O(n factorial) factorial: trying every ordering.',
  caption: 'Orders of complexity from slowest-growing to fastest-growing, with a typical example of each.',
}];
