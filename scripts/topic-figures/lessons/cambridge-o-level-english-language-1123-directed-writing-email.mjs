import { one, table, steps, band, cols, down, gap, box, C } from '../english-urdu-helpers.mjs';
import { t, tl, arrow } from '../style.mjs';

export const slug = 'cambridge-o-level-english-language-1123-directed-writing-email';
export const notesAfter = '## Paragraph jobs (about 300 words)';
export const figures = one('01-email-paragraph-jobs', 'Email: one job for each paragraph', 'About 300 words, from top to bottom', [
  steps([
    { title: 'Greeting and purpose', text: 'say why you are writing and give your view or request' },
    { title: 'Point or option one', text: 'source used and developed' },
    { title: 'Point or option two', text: 'source evaluated' },
    { title: 'Recommendation', text: 'or an answer to the other side' },
    { title: 'Request or next step', text: 'what the reader should do, or what you offer to do' },
    { title: 'Sign-off and name', text: 'matched to the recipient, for example "Kind regards"' },
  ], { arrows: false, size: 21 }),
  gap(18),
  band({ b: 'Email in three words: direct, organised, appropriate' }, { tone: 'teal' }),
], {
  after: '## Organising the body',
  alt: 'Six parts of a directed writing email in order: greeting and purpose, first point with the source developed, second point with the source evaluated, recommendation or answer to the other side, request or next step, and sign-off with name.',
  caption: 'Give each short paragraph a single job.',
});
