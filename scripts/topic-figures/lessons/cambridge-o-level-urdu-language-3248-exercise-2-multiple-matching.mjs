import { one, table, steps, band, cols, down, gap, box, u, C } from '../english-urdu-helpers.mjs';
import { t, tl, arrow } from '../style.mjs';

export const slug = 'cambridge-o-level-urdu-language-3248-exercise-2-multiple-matching';
export const notesAfter = '## Paraphrase patterns';
const card = (para, sent, pattern) => (y) => {
  const h = 222;
  let s = box(30, y, 840, h, 'plain');
  s += t(52, y + 40, 'Paragraph says', { size: 19, fill: C.muted }) + u(832, y + 50, para, { size: 36 });
  s += arrow(450, y + 68, 450, y + 100);
  s += `<rect x="48" y="${y + 106}" width="804" height="66" rx="10" fill="${C.tealLight}"/>`;
  s += t(62, y + 146, 'Sentence says', { size: 19, fill: C.muted }) + u(822, y + 152, sent, { size: 36 });
  s += t(450, y + 205, pattern, { size: 21, weight: 700, anchor: 'middle', fill: C.tealDark });
  return { svg: s, h: h + 16 };
};
export const figures = one('01-paraphrase-patterns', 'Match the idea, not the words', 'Three ways a sentence can reword a paragraph', [
  card('اپنے چچا سے سیکھا', 'کسی رشتہ دار سے ہنر ملا', 'specific becomes general'),
  card('ڈاک کا خرچ ایک مسئلہ ہے', 'رقم کی تنگی کا سامنا ہے', 'cause becomes category'),
  card('تین سو کتابیں بھیج چکی ہوں', 'سیکڑوں چیزیں پہنچائی ہیں', 'number becomes approximation'),
], {
  after: 'none (revision notes only, not placed on the lesson)',
  alt: 'Three Urdu paraphrase pairs from paragraph to matching sentence: an uncle becomes a relative (specific to general), postage cost becomes a money shortage (cause to category), and three hundred books becomes hundreds of items (number to approximation).',
  caption: 'The matching sentence carries the same idea in different words.',
});
