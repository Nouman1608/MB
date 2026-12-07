import { one, table, steps, band, cols, down, gap, box, C } from '../english-urdu-helpers.mjs';
import { t, tl, arrow } from '../style.mjs';

export const slug = 'oxfordaqa-igcse-english-language-9270-candidate-record-form-and-commentary';
export const notesAfter = '## The four requirements';
export const figures = one('01-four-requirements', 'Record form: four requirements', 'Check each one before submission', [
  steps([
    { title: 'Source details', text: ['at least five sources, with enough detail for a moderator to access them', { i: 'Check: could a stranger find each one?' }] },
    { title: 'Choice and process', text: ['how and why you chose the sources, and the process you used', { i: 'Check: a reason for each source and a named process' }] },
    { title: 'Note-making example', text: ['one example of your note-making method', { i: 'Check: it shows selection, not copying' }] },
    { title: 'Commentary', text: ['reasons for including or rejecting material; organisation; presentational and stylistic features', { i: 'Check: all three focuses covered' }] },
  ], { arrows: false }),
  gap(18),
  band({ b: 'Explain, do not just describe: use "because" or "so that"' }),
], {
  after: '## The four requirements',
  alt: 'Checklist of the four requirements: details of at least five sources, how and why they were chosen and the process used, one note-making example, and a commentary covering inclusion and rejection, organisation, and presentational and stylistic features.',
  caption: 'The four things the form must contain, with a check for each.',
});
