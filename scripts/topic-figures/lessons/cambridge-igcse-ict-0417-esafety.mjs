import { fig, C, cardGrid, TOP } from './_igcse-ict-helpers.mjs';
export const slug = 'cambridge-igcse-ict-0417-esafety';
export const figures = [fig({
  name: '01-data-principles', after: '## Principles of a typical data protection act',
  title: 'Data protection principles: data must be...',
  alt: 'Eight numbered principles. 1 Fair: processed fairly and lawfully. 2 Purpose: used only for the stated purpose. 3 Amount: adequate, relevant, not excessive. 4 Accurate: accurate and up to date. 5 Time: not kept longer than necessary. 6 Rights: processed in line with the data subject\'s rights. 7 Secure: kept secure. 8 Abroad: not transferred to countries without adequate protection.',
  caption: 'The eight data protection principles, with the one-word memory aid for each.',
}, () => cardGrid(TOP + 4, [
  ['1 Fair', 'Processed fairly and lawfully'],
  ['2 Purpose', 'Used only for the stated purpose'],
  ['3 Amount', 'Adequate, relevant, not excessive'],
  ['4 Accurate', 'Accurate and up to date'],
  ['5 Time', 'Not kept longer than necessary'],
  ['6 Rights', "Processed in line with the data subject's rights"],
  ['7 Secure', 'Kept secure'],
  ['8 Abroad', 'Not transferred to countries without adequate protection'],
].map(([head, body], i) => ({ head, body, fill: i % 2 ? C.cream : C.tealLight, edge: i % 2 ? C.olive : C.tealDark })), 4, { size: 17, minH: 130, gap: 16 }))];
