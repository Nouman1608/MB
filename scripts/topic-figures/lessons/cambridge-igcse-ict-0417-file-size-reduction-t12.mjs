import { fig, C, T, card, table, TOP } from './_igcse-ict-helpers.mjs';
export const slug = 'cambridge-igcse-ict-0417-file-size-reduction-t12';
export const figures = [fig({
  name: '01-formula-colour-depth', after: '## Colour depth',
  title: 'Image file size: formula and colour depth',
  alt: 'The formula: uncompressed size in bytes equals width in pixels times height in pixels times colour depth in bits, divided by 8. Divide by 1 000 000 for megabytes unless the question uses 1 048 576. A table gives the number of colours for each colour depth: 1 bit 2, 4 bits 16, 8 bits 256, 16 bits 65 536, 24 bits 16 777 216. Two rules: halving width and height makes the file a quarter of the size; reducing 24 bits to 8 bits makes it one third.',
  caption: 'The uncompressed file size formula, colours available at each colour depth, and the two scale rules.',
}, () => {
  let s = '';
  s += card(20, TOP, 860, 'Uncompressed size (bytes) = width in pixels × height in pixels × colour depth in bits ÷ 8', 'Divide by 1 000 000 for megabytes (unless the question uses 1 048 576)', { h: 96, size: 17, headSize: 19, fill: C.tealLight, edge: C.tealDark, align: 'center' }).svg;
  const y = TOP + 96 + 28;
  const tb = table(20, y, [170, 230], ['Bits per pixel', 'Colours'], [['1', '2'], ['4', '16'], ['8', '256'], ['16', '65 536'], ['24', '16 777 216']], { size: 19, firstBold: true });
  s += tb.svg;
  s += card(450, y, 430, 'Halve width and height', 'The file becomes a quarter of the size', { h: 110, size: 18, headSize: 19, fill: C.cream, edge: C.olive, align: 'center' }).svg;
  s += card(450, y + 110 + 20, 430, '24 bits down to 8 bits', 'The file becomes one third of the size', { h: 110, size: 18, headSize: 19, fill: C.cream, edge: C.olive, align: 'center' }).svg;
  return { svg: s, h: y + Math.max(tb.h, 240) };
})];
