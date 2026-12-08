import { one, table, steps, band, cols, down, gap, box, u, C } from '../english-urdu-helpers.mjs';
import { t, tl, arrow } from '../style.mjs';

export const slug = 'cambridge-o-level-urdu-language-3248-exercise-1-short-answer-questions';
export const notesAfter = '## Question words';
const r = (w, en, ans) => [{ u: w, size: 38 }, { b: en }, ans];
export const figures = one('01-question-words', 'The question word sets the answer', 'Answer with a single word or phrase', [
  table({ head: ['Question word', 'English', 'Answer type'], widths: [240, 270, 330], rows: [
    r('کیا', 'what', 'thing, action, idea'),
    r('کب', 'when', 'time, date, day'),
    r('کہاں', 'where', 'place'),
    r('کون / کس', 'who / which', 'person, group or thing'),
    r('کتنا / کتنے', 'how much / how many', 'number with unit'),
    r('کیوں', 'why', 'a reason'),
    r('کیسے', 'how', 'method'),
  ], size: 21 }),
], {
  after: '## Reading the question word',
  alt: 'Table of Urdu question words with their English meanings and the kind of answer each needs: what, when, where, who or which, how much or how many, why and how.',
  caption: 'Read the question word before you look for the answer.',
});
