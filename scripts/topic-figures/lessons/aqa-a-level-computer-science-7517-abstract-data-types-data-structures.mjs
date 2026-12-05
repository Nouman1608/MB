// Representing ADTs without built-in support (revision notes 4.2.1.4).
import { tableFig } from '../aqa-a-cs-helpers.mjs';
export const slug = 'aqa-a-level-computer-science-7517-abstract-data-types-data-structures';
export const keys = ['adjacency matrix', 'adjacency list', 'linked nodes'];
const rows = [
  ['ADT', 'Static: fixed size', 'Dynamic: changes at run time'],
  ['Queue', 'array + front + rear (+ size)', 'linked nodes + front/rear refs'],
  ['Stack', 'array + top', 'linked nodes + top ref'],
  ['Graph', 'adjacency matrix (2-D array)', 'adjacency list'],
  ['Tree', 'arrays: data, left, right', 'node records with child refs'],
  ['Hash table', 'array of slots marked empty', 'array of linked lists'],
  ['Dictionary', 'hash table, or array of records', '—'],
  ['Vector', '1-D array', 'list or dictionary index → value'],
];
export const figures = [{
  name: '01-adt-representations',
  after: '## Building ADTs without built-in support',
  svg: tableFig('Representing ADTs without built-in support', [150, 350, 340], rows, { aligns: ['l', 'l', 'l'], size: 18, bold: (r, c) => c === 0 && r > 0, foot: ['Pointers (array indices) and references (addresses of objects created at runtime) link the parts.'] }),
  alt: 'Table of how each abstract data type is represented when a language has no built-in type, static against dynamic. Queue: array with front, rear and optional size, or linked nodes with front and rear references. Stack: array with top, or linked nodes with a top reference. Graph: adjacency matrix, or adjacency list. Tree: arrays for data, left and right, or node records with child references. Hash table: array of slots marked empty, or array of linked lists. Dictionary: hash table or array of records. Vector: one-dimensional array, or a list or dictionary mapping index to value.',
  caption: 'Static and dynamic representations of the seven named ADTs.',
}];
