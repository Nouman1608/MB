import { fig, C, T, card, arrow, TOP } from './_igcse-ict-helpers.mjs';
export const slug = 'cambridge-igcse-ict-0417-pagination-t17';
const rows = [
  ['1', 'Only a new page needed, same settings?', 'Page break', C.tealLight, C.tealDark],
  ['2', 'A page setting changes (orientation, columns, margins, headers, numbering)?', 'Section break, next page or continuous', C.cream, C.olive],
  ['3', 'Move text to the next column?', 'Column break', C.sand, C.olive],
];
export const figures = [fig({
  name: '01-decision-rule', after: '## The purpose of column breaks',
  title: 'Which break to use',
  alt: 'Three decision rules. If only a new page is needed with the same settings, use a page break. If a page setting changes, such as orientation, columns, margins, headers or numbering, use a section break, either next page or continuous. If text must move to the next column, use a column break.',
  caption: 'Decision rule: page break, section break or column break.',
}, () => {
  let s = '';
  let y = TOP + 6;
  const h = 100;
  rows.forEach(([n, q, a, f, e]) => {
    s += `<circle cx="42" cy="${y + h / 2}" r="18" fill="${C.mustard}" stroke="${C.ink}" stroke-width="2.5"/>` + T(42, y + h / 2 + 7, n, { size: 19, weight: 700, anchor: 'middle' });
    s += card(80, y, 460, q, '', { h, size: 17, align: 'center' }).svg;
    s += arrow(546, y + h / 2, 604, y + h / 2, {});
    s += card(610, y, 270, a, '', { h, size: 18, fill: f, edge: e, align: 'center' }).svg;
    y += h + 22;
  });
  return { svg: s, h: y - 22 };
})];
