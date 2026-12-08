import { one, table, steps, band, cols, down, gap, box, C } from '../english-urdu-helpers.mjs';
import { t, tl, arrow } from '../style.mjs';

export const slug = 'cambridge-o-level-english-language-1123-directed-writing-letter';
export const notesAfter = '## Salutations and sign-offs';
export const figures = one('01-salutation-sign-off', 'Match the greeting to the sign-off', 'Decide who you are writing to, then pair the two', [
  table({ head: ['Recipient', 'Salutation', 'Sign-off'], widths: [250, 300, 290], rows: [
    [{ b: 'Named person' }, 'Dear Mr / Ms / Dr [surname]', { b: 'Yours sincerely' }],
    [{ b: 'Unnamed person' }, 'Dear Sir or Madam', { b: 'Yours faithfully' }],
    [{ b: 'Newspaper editor' }, 'Dear Editor', { b: 'Yours faithfully' }],
    [{ b: 'Friend or relative' }, 'Dear [first name]', { b: 'Best wishes / With love' }],
  ], size: 21 }),
  gap(18),
  band([{ b: 'Memory aid: surname, sincerely; unnamed, faithfully' }]),
], {
  after: '## Openings and closings',
  alt: 'Table pairing salutations with sign-offs: a named person with "Yours sincerely"; "Dear Sir or Madam" and "Dear Editor" with "Yours faithfully"; a friend or relative with "Best wishes" or "With love".',
  caption: 'Surname, sincerely; unnamed, faithfully.',
});
