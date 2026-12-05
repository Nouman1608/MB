import { fig, tableBody } from './_igcse-ict-helpers.mjs';
export const slug = 'cambridge-igcse-ict-0417-design';
export const figures = [fig({
  name: '01-validation-checks', after: '## Validation routines',
  title: 'The seven validation routines',
  alt: 'A table of seven validation checks with a one-line test and a typical field: range, between limits, age 11 to 18; character, only allowed characters, name with no digits; length, right number of characters, PIN of exactly 4 digits; type, right data type, quantity is an integer; format, matches a pattern, ID like AB1234 or date as DD/MM/YYYY; presence, not empty, surname; check digit, final digit matches a calculation on the others, barcode or ISBN.',
  caption: 'Seven validation routines. Validation checks data is sensible; it does not prove it is correct.',
}, () => tableBody([170, 380, 310], ['Check', 'One-line test', 'Typical field'], [
  ['Range', 'Between limits?', 'Age 11 to 18'],
  ['Character', 'Only allowed characters?', 'Name with no digits'],
  ['Length', 'Right number of characters?', 'PIN of exactly 4 digits'],
  ['Type', 'Right data type?', 'Quantity is an integer'],
  ['Format', 'Matches a pattern?', 'ID like AB1234; date as DD/MM/YYYY'],
  ['Presence', 'Not empty?', 'Surname'],
  ['Check digit', 'Final digit matches a calculation on the others?', 'Barcode, ISBN'],
], { size: 18 }))];
