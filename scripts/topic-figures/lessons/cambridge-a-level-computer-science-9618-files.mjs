// What the file holds after each mode (revision notes, "What is in the file? A mode trace").
import assert from 'node:assert/strict';
import { C, svg, t, panel } from '../style.mjs';
import { W, cell, arr, ctext } from '../_cambridge-a-cs-helpers.mjs';

export const slug = 'cambridge-a-level-computer-science-9618-files';

// simulate: WRITE replaces, APPEND adds, READ changes nothing
let file = [];
const hist = [];
file = ['A', 'B']; hist.push([...file]);              // step 1: WRITE A, B
file = [...file, 'C']; hist.push([...file]);          // step 2: APPEND C
hist.push([...file]);                                 // step 3: READ twice
file = ['D']; hist.push([...file]);                   // step 4: WRITE D
assert.deepEqual(hist, [['A', 'B'], ['A', 'B', 'C'], ['A', 'B', 'C'], ['D']]);

const rows = [
  ['1', 'OPENFILE FOR WRITE; WRITEFILE "A"; WRITEFILE "B"; CLOSEFILE', hist[0], ''],
  ['2', 'OPENFILE FOR APPEND; WRITEFILE "C"; CLOSEFILE', hist[1], ''],
  ['3', 'OPENFILE FOR READ; READFILE twice; CLOSEFILE', hist[2], 'reading changes nothing'],
  ['4', 'OPENFILE FOR WRITE; WRITEFILE "D"; CLOSEFILE', hist[3], 'A, B and C are thrown away'],
];
let body = '';
body += t(70, 144, 'Step', { size: 17, weight: 700, fill: C.muted });
body += t(130, 144, 'Statements', { size: 17, weight: 700, fill: C.muted });
body += t(690, 144, 'File now holds', { size: 17, weight: 700, fill: C.muted, anchor: 'middle' });
rows.forEach(([n, stm, held, note], i) => {
  const y = 160 + i * 112, bad = i === 3;
  body += panel(30, y, 840, 98, bad ? '#f6d9cc' : '#ffffff', bad ? C.rust : C.panelEdge);
  body += cell(46, y + 29, 40, 40, n, { size: 20, weight: 700, fill: C.teal, edge: C.tealDark, rx: 20 });
  const parts = stm.split('; ');
  parts.forEach((p, k) => { body += t(104, y + 30 + k * 0, '', {}); });
  body += t(104, y + 42, parts.slice(0, 2).join('; ') + (parts.length > 2 ? ';' : ''), { size: 15, weight: 700 });
  if (parts.length > 2) body += t(104, y + 66, parts.slice(2).join('; '), { size: 15, weight: 700 });
  held.forEach((h, k) => { body += cell(610 + k * 56, y + 14, 52, 46, h, { size: 22, weight: 700, rx: 4, fill: bad ? C.cream : C.tealLight, edge: bad ? C.rust : C.tealDark }); });
  if (note) body += t(690, y + 84, note, { size: 15, weight: 700, fill: bad ? C.rust : C.muted, anchor: 'middle' });
});
body += ctext(W / 2, 636, 'Opening FOR WRITE throws away the old contents before anything is written.', { size: 17, weight: 700, fill: C.rust });

export const figures = [{
  name: '01-file-mode-trace',
  after: '## The file statements',
  svg: svg(W, 670, 'What is in the file after each mode?', body),
  alt: 'Four steps. Step 1: open for WRITE, write A and B, close; the file holds A, B. Step 2: open for APPEND, write C, close; the file holds A, B, C. Step 3: open for READ and read twice; the file still holds A, B, C because reading changes nothing. Step 4: open for WRITE, write D, close; the file holds D only, because WRITE throws away A, B and C.',
  caption: 'WRITE replaces, APPEND adds and READ changes nothing: the file ends holding D only.',
}];
