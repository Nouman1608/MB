import { fig, tableBody } from './_igcse-ict-helpers.mjs';
export const slug = 'cambridge-igcse-ict-0417-present-data-20-3';
export const figures = [fig({
  name: '01-fully-visible', after: '## Making everything fully visible',
  title: 'Is everything fully visible?',
  alt: 'A table of four things you might see, their cause and the fix. Hash symbols: a number or date too wide for the column; widen the column. Text cut off at the cell edge: the next cell is not empty; widen the column or wrap the text. Formula cut off in formulae view: formulae are longer than results; widen columns in formulae view before printing. Tall font clipped: the row is too short; increase the row height.',
  caption: 'What you see, why it happens and how to fix it so everything is fully visible.',
}, () => tableBody([260, 320, 280], ['You see', 'Cause', 'Fix'], [
  ['#####', 'Number or date too wide for the column', 'Widen the column'],
  ['Text cut off at the cell edge', 'Next cell is not empty', 'Widen the column or wrap the text'],
  ['Formula cut off in formulae view', 'Formulae are longer than results', 'Widen columns in formulae view before printing'],
  ['Tall font clipped', 'Row too short', 'Increase the row height'],
], { size: 18 }))];
