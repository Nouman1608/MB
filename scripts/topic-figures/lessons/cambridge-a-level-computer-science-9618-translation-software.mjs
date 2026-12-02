// The four compilation stages (revision notes, "The four compilation stages").
import { C, svg, t, panel } from '../style.mjs';
import { W, cell, arr, ctext } from '../_cambridge-a-cs-helpers.mjs';

export const slug = 'cambridge-a-level-computer-science-9618-translation-software';

const stages = [
  { n: '1. Lexical analysis', inp: ['Source code', 'characters'], work: ['Removes spaces and', 'comments; forms tokens;', 'adds identifiers to', 'the symbol table'], out: ['Token sequence,', 'symbol table'] },
  { n: '2. Syntax analysis', inp: ['Tokens'], work: ['Checks the token order', 'obeys the grammar;', 'builds the parse tree;', 'reports syntax errors'], out: ['Parse tree'] },
  { n: '3. Code generation', inp: ['Parse tree,', 'symbol table'], work: ['Produces machine code', 'or intermediate code;', 'replaces identifiers', 'with addresses'], out: ['Object code'] },
  { n: '4. Optimisation', inp: ['Object code'], work: ['Removes redundant', 'instructions; evaluates', 'constant expressions', 'once; moves unchanging', 'work out of loops'], out: ['Faster or smaller', 'object code'] },
];
const bw = 192, gap = 24, x0 = 30;
let body = '';
stages.forEach((s, i) => {
  const x = x0 + i * (bw + gap);
  body += panel(x, 130, bw, 470, '#ffffff', C.panelEdge);
  body += cell(x + 8, 142, bw - 16, 50, s.n, { size: 16.5, weight: 700, fill: C.teal, edge: C.tealDark });
  body += t(x + 16, 224, 'Input', { size: 15, weight: 700, fill: C.muted });
  body += cell(x + 12, 234, bw - 24, 62, s.inp, { size: 16, fill: C.cream, edge: C.olive });
  body += t(x + 16, 326, 'Work done', { size: 15, weight: 700, fill: C.muted });
  s.work.forEach((w, k) => { body += t(x + 14, 352 + k * 24, w, { size: 14.5 }); });
  body += t(x + 16, 494, 'Output', { size: 15, weight: 700, fill: C.muted });
  body += cell(x + 12, 504, bw - 24, 62, s.out, { size: 16, weight: 700, fill: C.tealLight, edge: C.tealDark });
  if (i < 3) body += arr(x + bw + 2, 167, x + bw + gap - 2, 167, { w: 2.5 });
});

export const figures = [{
  name: '01-four-compilation-stages',
  after: '## The stages of compilation',
  svg: svg(W, 640, 'The four stages of compilation', body),
  alt: 'Four compilation stages. Lexical analysis takes source code characters, removes spaces and comments, forms tokens and adds identifiers to the symbol table, and outputs a token sequence and symbol table. Syntax analysis takes the tokens, checks their order obeys the grammar, builds the parse tree and reports syntax errors, and outputs the parse tree. Code generation takes the parse tree and symbol table, produces machine or intermediate code and replaces identifiers with addresses, and outputs object code. Optimisation takes the object code, removes redundant instructions, evaluates constant expressions once and moves unchanging work out of loops, and outputs faster or smaller object code.',
  caption: 'Compilation: lexical analysis, syntax analysis, code generation and optimisation, with each stage\'s input and output.',
}];
