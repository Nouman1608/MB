import { fig, tableBody } from './_igcse-ict-helpers.mjs';
export const slug = 'cambridge-igcse-ict-0417-format-text-t17';
export const figures = [fig({
  name: '01-four-tabs', after: '## Tabulation',
  title: 'The four kinds of tab',
  alt: 'A table of four tab types. Left: text aligns from the stop rightwards, used for lists of names or items. Right: text ends at the stop, used for text against the right margin and page numbers. Centred: text is centred around the stop, used for short column headings. Decimal: text aligns on the decimal point, used for prices and measurements.',
  caption: 'Left, right, centred and decimal tabs: how text aligns and when to use each.',
}, () => tableBody([190, 330, 340], ['Tab', 'Text aligns', 'Use'], [
  ['Left', 'From the stop rightwards', 'Lists of names or items'],
  ['Right', 'Ending at the stop', 'Text against the right margin, page numbers'],
  ['Centred', 'Around the stop', 'Short column headings'],
  ['Decimal', 'On the decimal point', 'Prices, measurements'],
], { size: 20 }))];
