import { fig, tableBody } from './_igcse-ict-helpers.mjs';
export const slug = 'cambridge-igcse-ict-0417-find-and-replace-text-t17';
export const figures = [fig({
  name: '01-find-options', after: '## The two options in the syllabus',
  title: 'What each find option matches',
  alt: 'A table for searching for the word ten. With no options it is found in Ten, ten, TEN, often and tent. With match case it is found in ten, often and tent. With whole words it is found in Ten, ten and TEN. With both match case and whole words it is found only in ten.',
  caption: 'Searching for ten: which of Ten, ten, TEN, often and tent each combination of options finds.',
}, () => tableBody([220, 128, 128, 128, 128, 128], ['Search for ten in:', 'Ten', 'ten', 'TEN', 'often', 'tent'], [
  ['No options', 'found', 'found', 'found', 'found', 'found'],
  ['Match case', '', 'found', '', 'found', 'found'],
  ['Whole words', 'found', 'found', 'found', '', ''],
  ['Both', '', 'found', '', '', ''],
], { size: 19 }))];
