import { C, svg, T, lbox, ctext, box, arrow } from '../oxfordaqa-igcse-cs-helpers.mjs';

export const slug = 'oxfordaqa-igcse-computer-science-9210-hardware-and-software';
export const figures = [];

// 01 Hardware and software: what each is, and how they depend on each other
{
  let b = '';
  const col = (x, title, def, items, fill, edge) =>
    box(x, 120, 330, 250, { fill: '#ffffff', edge }) +
    `<rect x="${x}" y="120" width="330" height="62" rx="12" fill="${fill}" stroke="${edge}" stroke-width="2.5"/>` +
    T(x + 165, 160, title, { size: 24, weight: 700, anchor: 'middle' }) +
    ctext(x + 165, 212, def, { size: 16, tfill: C.muted }) +
    items.map((s, i) => T(x + 28, 258 + i * 28, '• ' + s, { size: 17 })).join('');
  b += col(30, 'Hardware', ['The physical components', 'of a computer system'],
    ['CPU, motherboard', 'RAM, ROM', 'Hard disk drive, solid state drive', 'Keyboard, mouse, monitor, speaker'], C.teal, C.tealDark);
  b += col(540, 'Software', ['The programs: instructions that', 'tell the hardware what to do'],
    ['Operating system', 'Word processor, web browser', 'Games', 'Utility programs such as anti-virus'], C.cream, C.olive);
  // arrows between
  b += arrow(532, 240, 368, 240, { w: 4, marker: 'ahO', color: C.olive });
  b += T(450, 222, 'instructions', { size: 17, weight: 700, anchor: 'middle', fill: C.olive });
  b += arrow(368, 310, 532, 310, { w: 4, marker: 'ahT', color: C.tealDark });
  b += T(450, 338, 'stores and runs', { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark });
  // sequence strip
  b += T(450, 412, 'How a program runs', { size: 19, weight: 700, anchor: 'middle' });
  const steps = [['Secondary storage', 'holds the program'], ['RAM', 'the program is copied here'], ['Processor', ['fetches and executes', 'the instructions']]];
  steps.forEach(([h, d], i) => {
    const x = 30 + i * 300, w = 240;
    b += box(x, 432, w, 98, { fill: C.tealLight, edge: C.tealDark });
    b += T(x + w / 2, 462, h, { size: 19, weight: 700, anchor: 'middle' });
    b += [].concat(d).map((l, k) => T(x + w / 2, 490 + k * 19, l, { size: 15, anchor: 'middle', fill: C.muted })).join('');
    if (i < 2) b += arrow(x + w + 6, 481, x + 300 - 6, 481, { w: 3.5 });
  });
  b += lbox(30, 556, 840, 74, [
    ['Hardware needs software to do anything useful; software needs hardware to be stored and run.', { weight: 700 }],
    ['A file is data held on hardware. It is not hardware.', { fill: C.muted }],
  ], { size: 17 });
  figures.push({
    name: '01-hardware-software-relationship',
    svg: svg(900, 660, 'Hardware and software depend on each other', b),
    alt: 'Two panels. Hardware is the physical components of a computer system, such as the CPU, RAM and ROM, hard disk and solid state drives, and keyboard, mouse, monitor and speaker. Software is the programs, instructions that tell the hardware what to do, such as the operating system, word processor, web browser, games and utility programs. Hardware runs software and software supplies the instructions. A strip shows a program held in secondary storage, copied to RAM, then fetched and executed by the processor.',
    caption: 'Hardware needs software to do anything useful, and software needs hardware to be stored and run.',
    after: '## The relationship between hardware and software',
  });
}
