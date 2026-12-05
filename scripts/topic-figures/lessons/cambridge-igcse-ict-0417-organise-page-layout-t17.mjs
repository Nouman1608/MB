import { fig, C, card, table, TOP } from './_igcse-ict-helpers.mjs';
export const slug = 'cambridge-igcse-ict-0417-organise-page-layout-t17';
export const figures = [fig({
  name: '01-paper-sizes-formulae', after: '## Page size',
  title: 'Paper sizes and layout formulae',
  alt: 'A table of paper sizes: A4 21.0 by 29.7 cm, A5 14.8 by 21.0 cm which is half of A4, A3 29.7 by 42.0 cm which is double A4, and Letter 21.59 by 27.94 cm. Three formulae: text width equals page width minus left margin minus right margin; equal column width equals text width minus columns minus 1 times spacing, divided by columns; check that columns times width plus columns minus 1 times spacing equals text width.',
  caption: 'Paper sizes, and the formulae for text width and column width.',
}, () => {
  const tb = table(20, TOP, [140, 280], ['Paper', 'Size (width × height)'], [
    ['A4', '21.0 × 29.7 cm'],
    ['A5', '14.8 × 21.0 cm (half of A4)'],
    ['A3', '29.7 × 42.0 cm (double A4)'],
    ['Letter', '21.59 × 27.94 cm'],
  ], { size: 17 });
  let s = tb.svg;
  const x = 470, w = 410;
  const f = [
    ['Text width', 'page width − left margin − right margin'],
    ['Equal column width', '(text width − (columns − 1) × spacing) ÷ columns'],
    ['Check', '(columns × width) + ((columns − 1) × spacing) = text width'],
  ];
  let y = TOP;
  f.forEach(([a, b]) => { const c = card(x, y, w, a, b, { size: 16, headSize: 17, fill: C.cream, edge: C.olive, align: 'center', minH: 80 }); s += c.svg; y += c.h + 14; });
  return { svg: s, h: Math.max(TOP + tb.h, y - 14) };
})];
