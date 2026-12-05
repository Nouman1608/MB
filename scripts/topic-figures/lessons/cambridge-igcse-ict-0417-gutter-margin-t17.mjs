import { fig, tableBody } from './_igcse-ict-helpers.mjs';
export const slug = 'cambridge-igcse-ict-0417-gutter-margin-t17';
export const figures = [fig({
  name: '01-gutter-position', after: '## Which edge? Gutter position',
  title: 'Where the gutter goes',
  alt: 'A table of four situations and where the gutter goes. Single-sided and bound on the left, such as a report or ring binder: left. Single-sided and bound at the top, such as a calendar or notepad: top. Double-sided and bound like a book, such as a booklet or handbook: mirror margins, inside edge of every page. Not bound, such as a letter or loose leaflet: none needed.',
  caption: 'Where to put the gutter margin for each way of binding a document.',
}, () => tableBody([520, 340], ['Situation', 'Gutter'], [
  ['Single-sided, bound on the left (report, ring binder)', 'Left'],
  ['Single-sided, bound at the top (calendar, notepad)', 'Top'],
  ['Double-sided, bound like a book (booklet, handbook)', 'Mirror margins: inside edge of every page'],
  ['Not bound (a letter, a loose leaflet)', 'None needed'],
], { size: 19, firstBold: false }))];
