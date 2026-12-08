import { one, table, steps, band, cols, down, gap, box, u, C } from '../english-urdu-helpers.mjs';
import { t, tl, arrow } from '../style.mjs';

export const slug = 'cambridge-o-level-urdu-language-3248-exercise-1-sentence-transformation';
export const notesAfter = '## One sentence in slow motion';
export const figures = one('01-active-to-passive', 'Active to passive, step by step', 'The meaning must not change', [
  band([{ m: 'Original (active)' }, { u: 'استاد نے طلبہ کو نیا سبق پڑھایا۔', size: 42 }, { i: 'the teacher taught the students a new lesson' }], { tone: 'plain' }),
  gap(10),
  band([{ m: 'Prompt: write the passive sentence' }, { u: 'مجہول جملہ لکھیے۔', size: 36 }], { tone: 'cream' }),
  down(34),
  table({ widths: [320, 520], rows: [
    [{ b: 'Keep' }, { u: 'طلبہ کو، نیا سبق' }],
    [{ b: 'Change the verb to' }, { u: 'پڑھایا گیا' }],
    [{ b: 'The doer: may be left out' }, { u: 'استاد نے' }],
  ], size: 21 }),
  down(34),
  band([{ m: 'New sentence (passive)' }, { u: 'طلبہ کو نیا سبق پڑھایا گیا۔', size: 42 }], { tone: 'teal' }),
  gap(16),
  band(['Check: the verb agrees with the masculine singular word for "lesson", the meaning is the same, and the sentence ends with an Urdu full stop.'], { tone: 'plain', size: 19 }),
], {
  after: '## A method for each sentence',
  alt: 'An Urdu active sentence meaning the teacher taught the students a new lesson is made passive: the students and the new lesson are kept, the verb changes to its passive form, the teacher as agent can be dropped, and the meaning stays the same.',
  caption: 'One transformation: decide what stays, what changes, then check.',
});
