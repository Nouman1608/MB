import { fig, tableBody } from './_igcse-ict-helpers.mjs';
export const slug = 'cambridge-igcse-ict-0417-manage-files-effectively';
export const figures = [fig({
  name: '01-export-loss', after: '## Saving and exporting in different formats',
  title: 'What is kept and lost on export',
  alt: 'A table of four export formats showing what is kept and what is lost. csv keeps data values in rows and columns and loses formulas, formatting, charts and extra sheets. txt keeps characters only and loses all formatting, images and tables. rtf keeps text and basic formatting and loses some complex layout features. pdf keeps exact layout and appearance and loses easy editing.',
  caption: 'What each generic format keeps and what it loses when you export.',
}, () => tableBody([180, 330, 350], ['Export to', 'Kept', 'Lost'], [
  ['.csv', 'Data values in rows and columns', 'Formulas, formatting, charts, extra sheets'],
  ['.txt', 'Characters only', 'All formatting, images, tables'],
  ['.rtf', 'Text and basic formatting', 'Some complex layout features'],
  ['.pdf', 'Exact layout and appearance', 'Easy editing'],
], { size: 20 }))];
