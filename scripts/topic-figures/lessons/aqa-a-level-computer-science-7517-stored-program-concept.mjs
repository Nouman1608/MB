// Four-instruction toy program in memory and its trace (revision notes 4.7.2). Opcodes and data are the notes' invented ones; the trace is simulated.
import assert from 'node:assert/strict';
import { C, svg, t, ctext, W, tbl } from '../aqa-a-cs-helpers.mjs';

export const slug = 'aqa-a-level-computer-science-7517-stored-program-concept';
export const keys = ['0001 1000', 'LOAD 8', '0000 1100'];

const nib = (n, w = 4) => n.toString(2).padStart(w, '0');
const OP = { LOAD: 1, ADD: 2, STORE: 3, HALT: 15 };
const prog = [['LOAD', 8], ['ADD', 9], ['STORE', 10], ['HALT', 0]];
const mem = { 8: 7, 9: 5, 10: 0 };
const words = prog.map(([o, a]) => `${nib(OP[o])} ${nib(a)}`);
assert.deepEqual(words, ['0001 1000', '0010 1001', '0011 1010', '1111 0000']);
let acc = 0; const trace = [];
prog.forEach(([o, a], pc) => {
  if (o === 'LOAD') acc = mem[a]; else if (o === 'ADD') acc += mem[a]; else if (o === 'STORE') mem[a] = acc;
  trace.push([String(pc), o === 'HALT' ? 'HALT' : `${o} ${a}`, o === 'STORE' ? `mem[10] ← ${nib(mem[10], 8).replace(/(\d{4})(\d{4})/, '$1 $2')}` : o === 'HALT' ? 'halts' : String(acc)]);
});
assert.equal(mem[10], 12); assert.equal(nib(12, 8), '00001100');
assert.deepEqual(trace.map((r) => r[2]), ['7', '12', 'mem[10] ← 0000 1100', 'halts']);

const memRows = [['Address', 'Contents', 'Meaning'], ...prog.map(([o, a], i) => [String(i), words[i], o === 'HALT' ? 'HALT' : `${o} ${a}`]),
  ['8', `${nib(7, 8).replace(/(\d{4})(\d{4})/, '$1 $2')}`, 'data: 7'], ['9', `${nib(5, 8).replace(/(\d{4})(\d{4})/, '$1 $2')}`, 'data: 5'], ['10', '0000 0000', 'data: result']];
const trRows = [['PC', 'Instruction', 'Accumulator / memory'], ...trace];
let b = t(40, 134, 'Main memory', { size: 20, weight: 700 }) + tbl(40, 152, [90, 150, 160], memRows, { size: 18, bold: (r, c) => c === 0 && r > 0 }).svg;
b += t(480, 134, 'Fetch-execute trace', { size: 20, weight: 700 }) + tbl(480, 152, [50, 120, 220], trRows, { size: 18 }).svg;
b += ctext(W / 2, 512, 'Instructions run in address order because the program counter increases by one each time.', { size: 18, weight: 700, fill: C.tealDark });
b += ctext(W / 2, 544, 'Toy processor: 8-bit instruction, 4-bit opcode, 4-bit operand. Opcodes 0001 LOAD, 0010 ADD, 0011 STORE, 1111 HALT.', { size: 15, fill: C.muted });
export const figures = [{
  name: '01-toy-program-trace',
  after: '## Worked example: a four-instruction program',
  svg: svg(W, 570, 'A program stored in memory', b),
  alt: 'Memory holds the program at addresses 0 to 3: 0001 1000 is LOAD 8, 0010 1001 is ADD 9, 0011 1010 is STORE 10, 1111 0000 is HALT; and data at addresses 8, 9 and 10: 0000 0111 is 7, 0000 0101 is 5, 0000 0000 is the result. Trace: LOAD 8 makes the accumulator 7, ADD 9 makes it 12, STORE 10 writes 0000 1100 to address 10, and HALT stops the processor.',
  caption: 'A four-instruction program stored in memory: the accumulator becomes 7, then 12, and 12 is stored at address 10.',
}];
