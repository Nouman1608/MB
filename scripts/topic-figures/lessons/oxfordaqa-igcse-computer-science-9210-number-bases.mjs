import { C, svg, T, lbox, ctext, box, bitRow, bitW, arrow } from '../oxfordaqa-igcse-cs-helpers.mjs';

export const slug = 'oxfordaqa-igcse-computer-science-9210-number-bases';
export const figures = [];

// 01 One bit pattern, different meanings
{
  const bits = '0100 0001';
  const n = parseInt(bits.replace(' ', ''), 2);
  if (n !== 65 || String.fromCharCode(n) !== 'A') throw new Error('0100 0001');
  const w = bitW(bits), x0 = (900 - w) / 2;
  let b = '';
  b += T(450, 125, 'The same eight bits', { size: 18, weight: 700, anchor: 'middle' });
  b += bitRow(x0, 140, bits).s;
  const items = [
    ['Integer', 'The whole number', '65'],
    ['ASCII character', 'The capital letter', 'A'],
    ['Image data', 'One value in a pixel,', 'for example a brightness'],
    ['Sound data', 'One sample\'s', 'amplitude'],
  ];
  const cw = 198, gap = 16, xs0 = 30;
  items.forEach(([h, l1, l2], i) => {
    const x = xs0 + i * (cw + gap), cx = x + cw / 2;
    b += arrow(450, 198, cx, 262, { w: 3 });
    b += box(x, 270, cw, 150, { fill: '#ffffff', edge: i < 2 ? C.tealDark : C.olive });
    b += `<rect x="${x}" y="270" width="${cw}" height="44" rx="12" fill="${i < 2 ? C.teal : C.cream}" stroke="${i < 2 ? C.tealDark : C.olive}" stroke-width="2.5"/>`;
    b += T(cx, 299, h, { size: 18, weight: 700, anchor: 'middle' });
    b += T(cx, 350, l1, { size: 16, anchor: 'middle', fill: C.muted });
    b += i < 2 ? T(cx, 396, l2, { size: 38, weight: 700, anchor: 'middle', fill: C.tealDark }) : T(cx, 374, l2, { size: 16, anchor: 'middle', fill: C.muted });
  });
  b += lbox(30, 448, 840, 100, [
    ['A bit pattern has no meaning by itself. The way it is interpreted gives the meaning.', { weight: 700 }],
    ['The file format or the program tells the computer how to read the bits.', { fill: C.muted }],
    ['Text, images, sound and integers are all stored as bit patterns.', { fill: C.muted }],
  ], { size: 17, lh: 30 });
  figures.push({
    name: '01-one-pattern-many-meanings',
    svg: svg(900, 578, 'One bit pattern, many meanings', b),
    alt: 'The eight bits 0100 0001 can be interpreted four ways. As an integer it is the whole number 65. As an ASCII character it is the capital letter A. As image data it is one value in a pixel, for example a brightness. As sound data it is one sample\'s amplitude. A bit pattern has no meaning by itself; the file format or program tells the computer how to read it.',
    caption: 'A bit pattern has no meaning on its own; how it is interpreted gives the meaning.',
    after: '## All data is stored as binary',
  });
}
