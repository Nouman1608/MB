import { C, svg, tx, pill, dline } from './_o-level-cs-2210-helpers.mjs';

export const slug = 'cambridge-o-level-computer-science-2210-programming-languages-translators-and-ides';
export const figures = [];

{
  let b = '';
  const rows = [
    { src: ['Assembly language', 'mnemonics'], tr: 'Assembler', out: ['Machine code'], sub: '', fill: C.cream, edge: C.olive },
    { src: ['High-level language', 'the whole program'], tr: 'Compiler', out: ['Executable file', 'produced'], fill: C.tealLight, edge: C.tealDark },
    { src: ['High-level language', 'one line at a time'], tr: 'Interpreter', out: ['Runs each line', 'no executable file'], fill: '#f3d9c8', edge: C.rust },
  ];
  const y0 = 120, rh = 110, step = 135;
  b += tx(160, 108, 'Source code', { size: 19, weight: 700, anchor: 'middle', fill: C.muted });
  b += tx(450, 108, 'Translator', { size: 19, weight: 700, anchor: 'middle', fill: C.muted });
  b += tx(740, 108, 'Result', { size: 19, weight: 700, anchor: 'middle', fill: C.muted });
  rows.forEach((r, i) => {
    const y = y0 + i * step + 10;
    b += pill(40, y, 240, rh - 10, r.src, { fill: '#ffffff', edge: C.ink, size: 18 });
    b += pill(350, y, 200, rh - 10, [r.tr], { fill: r.fill, edge: r.edge, size: 22 });
    b += pill(620, y, 240, rh - 10, r.out, { fill: '#ffffff', edge: C.ink, size: 18 });
    b += dline(280, y + (rh - 10) / 2, 348, y + (rh - 10) / 2);
    b += dline(550, y + (rh - 10) / 2, 618, y + (rh - 10) / 2);
  });
  b += tx(450, 545, 'Machine code is binary: the only code a processor can run directly.', { size: 18, anchor: 'middle', weight: 600 });
  figures.push({
    name: '01-translators',
    svg: svg(900, 575, 'The three translators', b),
    alt: 'Three rows. An assembler translates assembly language, which uses mnemonics, into machine code. A compiler translates the whole high-level program and produces an executable file. An interpreter translates a high-level program one line at a time and runs each line without producing an executable file.',
    caption: 'An assembler, a compiler and an interpreter each translate code in a different way.',
    after: '## Part 4: compilers and interpreters',
  });
}
