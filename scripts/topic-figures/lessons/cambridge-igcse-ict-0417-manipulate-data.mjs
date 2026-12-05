import { fig, tableBody } from './_igcse-ict-helpers.mjs';
export const slug = 'cambridge-igcse-ict-0417-manipulate-data';
export const figures = [fig({
  name: '01-like-wildcards', after: '### LIKE and wildcards',
  title: 'LIKE and wildcards in a query',
  alt: 'A table of four LIKE patterns and what they mean. LIKE "B*" starts with B. LIKE "*son" ends with son. LIKE "*an*" contains an anywhere, including inside words. LIKE "??" is exactly two characters. An asterisk stands for any number of characters and a question mark for exactly one character; some packages use percent and underscore instead. Text criteria go in quotation marks.',
  caption: 'Wildcards in LIKE criteria: * is any number of characters, ? is exactly one.',
}, () => tableBody([260, 600], ['Criterion', 'Meaning'], [
  ['LIKE "B*"', 'Starts with B'],
  ['LIKE "*son"', 'Ends with son'],
  ['LIKE "*an*"', 'Contains an anywhere, including inside words'],
  ['LIKE "??"', 'Exactly two characters'],
  ['*', 'Any number of characters'],
  ['?', 'Exactly one character'],
], { size: 20 }))];
