import { fig, tableBody } from './_igcse-ict-helpers.mjs';
export const slug = 'cambridge-igcse-ict-0417-create-a-database-structure';
export const figures = [fig({
  name: '01-data-types', after: '## Data types, sub-types and display formats',
  title: 'Choosing a data type',
  alt: 'A table matching eight kinds of data to a data type and format: name or code with letters is text; phone number or postcode is text, keeping leading zeros; count of items is numeric integer with 0 decimal places; weight or distance is numeric decimal; price or fee is numeric currency with a symbol and 2 decimal places; discount rate is numeric percentage; date or time is date/time; a yes/no fact is Boolean/logical.',
  caption: 'Choosing the data type and format for each kind of data. Display format changes the look, not the stored value.',
}, () => tableBody([280, 270, 310], ['Data', 'Type', 'Format'], [
  ['Name, town, code with letters', 'Text', 'n/a'],
  ['Phone number, postcode', 'Text', 'n/a (leading zeros kept)'],
  ['Count of items', 'Numeric: integer', '0 decimal places'],
  ['Weight, distance', 'Numeric: decimal', 'Places as instructed'],
  ['Price, fee', 'Numeric: currency', 'Symbol, 2 decimal places'],
  ['Discount rate', 'Numeric', 'Percentage (0.15 shown as 15%)'],
  ['Date, time', 'Date/time', 'For example DD/MM/YYYY, 24-hour time'],
  ['Yes/no fact', 'Boolean/logical', 'Yes/No, True/False or checkbox'],
], { size: 17 }))];
