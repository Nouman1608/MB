import { C, svg, t, arrow } from '../style.mjs';
import { box, tc, W } from './_cambridge-igcse-cs-helpers.mjs';

export const slug = 'cambridge-igcse-computer-science-0478-languages-translators-and-ides';

let b = '';
b += t(135, 130, 'Source code', { size: 18, weight: 700, fill: C.muted, anchor: 'middle' });
b += t(440, 130, 'Translator', { size: 18, weight: 700, fill: C.muted, anchor: 'middle' });
b += t(765, 130, 'Result', { size: 18, weight: 700, fill: C.muted, anchor: 'middle' });
const rows = [
  [['High-level', 'language'], [['Compiler or interpreter', { size: 20 }], ['compiler: whole program at once', { size: 14 }], ['interpreter: one line at a time', { size: 14 }]]],
  [['Assembly', 'language'], [['Assembler', {}]]],
  [['Machine', 'code'], [['None needed', {}]]],
];
rows.forEach(([src, tr], i) => {
  const y = 150 + i * 130;
  b += box(30, y, 210, 90, src, { fill: C.tealLight, edge: C.tealDark, size: 21, head: false });
  b += arrow(242, y + 45, 298, y + 45, { w: 3 });
  b += box(300, y, 280, 90, tr, { fill: C.cream, edge: C.olive, size: 19, head: tr.length > 1, lh: 24 });
  b += arrow(582, y + 45, 648, y + 45, { w: 3 });
});
b += box(650, 150, 220, 350, [['Machine code', { size: 24 }], ['binary instructions', { size: 16, weight: 400 }], ['the processor can', { size: 16, weight: 400 }], ['execute directly', { size: 16, weight: 400 }]], { fill: '#f6d9cc', edge: C.rust, lh: 30 });
b += tc(450, 540, ['Machine code needs no translator: it is executed directly.'], { size: 17, fill: C.muted });

export const figures = [{
  name: '01-translation-chain',
  after: '## Translators: compiler and interpreter',
  svg: svg(W, 570, 'From source code to machine code', b, 'Which translator does each type of code need?'),
  alt: 'Three rows. High-level language is translated by a compiler or an interpreter into machine code; a compiler translates the whole program at once and an interpreter one line at a time. Assembly language is translated by an assembler into machine code. Machine code needs no translator and is executed directly. Machine code is binary instructions that the processor can execute directly.',
  caption: 'High-level code needs a compiler or interpreter, assembly language needs an assembler, and machine code is executed directly.',
}];
