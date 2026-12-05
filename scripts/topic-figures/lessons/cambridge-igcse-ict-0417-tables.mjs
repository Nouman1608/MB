import { fig, C, T, tableBody } from './_igcse-ict-helpers.mjs';
export const slug = 'cambridge-igcse-ict-0417-tables';
export const figures = [fig({
  name: '01-cell-alignment', after: '### Horizontal cell alignment',
  title: 'Usual cell alignment',
  alt: 'A table of usual alignment for table content. Text such as names: left. Numbers and prices: right. Headings: centre, and middle vertically if asked. Long text in a wide cell: fully justified. A note says horizontal alignment can be left, right, centre or fully justified, and vertical alignment top, middle or bottom, and vertical alignment is only visible when the row is taller than its contents.',
  caption: 'Usual horizontal alignment for each kind of table content.',
}, () => {
  const t = tableBody([430, 430], ['Content', 'Usual alignment'], [
    ['Text such as names', 'Left'],
    ['Numbers and prices', 'Right'],
    ['Headings', 'Centre (and middle vertically if asked)'],
    ['Long text in a wide cell', 'Fully justified'],
  ], { size: 20 });
  const y = t.h + 34;
  return { svg: t.svg + T(450, y, 'Vertical alignment (top, middle, bottom) shows only when the row is taller than its contents.', { size: 17, anchor: 'middle', fill: C.muted }), h: y + 8 };
})];
