import { svg } from '../style.mjs';
import { W, table } from './_cambridge-a-ict-helpers.mjs';

export const slug = 'cambridge-a-level-ict-9626-data-dictionary';

const rows = [
  ['Text', 'Words and characters not used in calculations', 'Surname'],
  ['Alphanumeric', 'Letters and digits mixed', 'Product code AB1234'],
  ['Integer', 'Whole numbers', 'Quantity in stock'],
  ['Decimal', 'Numbers with a fraction', 'Weight 62.5 kg'],
  ['Currency', 'Money', 'Price 12.99'],
  ['Percentage', 'Parts of a hundred', 'Discount 15%'],
  ['Date and time', 'Dates and times of day', 'Date of birth, 09:30'],
  ['Boolean / logical', 'Two values only', 'Yes/No, True/False'],
];
const t = table(20, 112, [210, 380, 270], ['Data type', 'Use for', 'Example'], rows, { size: 18 });

export const figures = [{
  name: '01-data-types',
  after: '## Data types',
  svg: svg(W, Math.ceil(112 + t.h + 30), 'Data types in a data dictionary', t.svg),
  alt: 'A table of the eight data types: text, alphanumeric, integer, decimal, currency, percentage, date and time, and Boolean. Each row gives what the type is used for and an example, such as product code AB1234 for alphanumeric and Yes/No for Boolean.',
  caption: 'The eight data types named in the syllabus, what each is used for, and an example field.',
}];
