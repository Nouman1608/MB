// Compiler, interpreter and bytecode routes (revision notes 4.6.3).
import { C, svg, t, panel, ctext, arr, W, box } from '../aqa-a-cs-helpers.mjs';

export const slug = 'aqa-a-level-computer-science-7517-types-of-program-translator';
export const keys = ['Source code', 'Compiler', 'Interpreter', 'Bytecode'];

let b = '';
function route(y, title, items, note) {
  let o = panel(30, y, 840, 150);
  o += t(56, y + 34, title, { size: 19, weight: 700 });
  const n = items.length, bw = n === 4 ? 150 : 190, gap = n === 4 ? 60 : 120, total = n * bw + (n - 1) * gap, x0 = Math.round((W - total) / 2);
  items.forEach(([h, sub, fill], i) => {
    o += box(x0 + i * (bw + gap), y + 52, bw, 52, h, sub ? [sub] : [], { size: 16, fill });
    if (i < n - 1) o += arr(x0 + i * (bw + gap) + bw + 4, y + 78, x0 + (i + 1) * (bw + gap) - 6, y + 78, { w: 3.5 });
  });
  o += ctext(W / 2, y + 134, note, { size: 16, fill: C.muted });
  return o;
}
const S = ['Source code', '', C.cream], T = C.tealLight;
b += route(108, 'Compiler: translates the whole program before it runs', [S, ['Compiler', '', T], ['Object code', 'the processor runs it', '#d6dff0']], 'Translated once; can be run many times without the compiler');
b += route(278, 'Interpreter: translates and runs one statement at a time', [S, ['Interpreter', 'while running', T]], 'No object code file; the source code is needed every time it runs');
b += route(448, 'Bytecode: compile to an intermediate language, then interpret it', [S, ['Compiler', '', T], ['Bytecode', '', '#d6dff0'], ['Virtual machine', 'on each computer', T]], 'The same bytecode runs on any machine with a virtual machine');
export const figures = [{
  name: '01-translator-routes',
  after: '## Compilation against interpretation',
  svg: svg(W, 630, 'Three routes from source code to running program', b),
  alt: 'Three routes. Compiler: source code is translated as a whole before running into object code that the processor runs; translated once and run many times. Interpreter: source code is translated and run one statement at a time while running, with no object code file. Bytecode: source code goes through a compiler to bytecode, which a virtual machine on each computer runs, so the same bytecode runs on any machine with a virtual machine.',
  caption: 'Compiler, interpreter and bytecode routes from source code to a running program.',
}];
