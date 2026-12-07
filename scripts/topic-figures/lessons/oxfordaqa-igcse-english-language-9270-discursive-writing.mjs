import { one, table, steps, band, cols, down, gap, box, C } from '../english-urdu-helpers.mjs';
import { t, tl, arrow } from '../style.mjs';

export const slug = 'oxfordaqa-igcse-english-language-9270-discursive-writing';
export const notesAfter = '## Three structures';
// Small page diagrams: each bar is a paragraph; A = one view, B = the other.
const bar = (x, y, w, label, fill) => `<rect x="${x}" y="${y}" width="${w}" height="38" rx="6" fill="${fill}" stroke="${C.ink}" stroke-width="2"/>` + t(x + w / 2, y + 26, label, { size: 18, weight: 700, anchor: 'middle' });
const draw = (y) => {
  const heads = ['Block', 'Alternating', 'Thematic'];
  const notes = [['One side, then the', 'other. Weighing is', 'left to the end.'], ['Each paragraph weighs', 'both sides of one', 'aspect. Usually', 'the strongest.'], ['Paragraphs by theme,', 'each theme weighed.']];
  let s = '';
  heads.forEach((h, i) => {
    const x = 30 + i * 286, w = 268;
    s += box(x, y, w, 394, 'plain');
    s += t(x + w / 2, y + 36, h, { size: 23, weight: 700, anchor: 'middle' });
    const px = x + 18, pw = w - 36, half = (pw - 6) / 2;
    if (i === 0) {
      ['Side A', 'Side A', 'Side B', 'Side B'].forEach((l, k) => { s += bar(px, y + 56 + k * 47, pw, l, k < 2 ? C.cream : C.teal); });
    } else {
      const labels = i === 1 ? ['Aspect 1', 'Aspect 2', 'Aspect 3'] : ['Individuals', 'Families', 'Society'];
      labels.forEach((l, k) => {
        s += t(px, y + 66 + k * 63, l, { size: 17, weight: 700 });
        s += bar(px, y + 72 + k * 63, half, 'A', C.cream) + bar(px + half + 6, y + 72 + k * 63, half, 'B', C.teal);
      });
    }
    s += bar(px, y + 258, pw, 'Conclusion', C.mustard);
    s += tl(x + w / 2, y + 320, notes[i], { size: 18, anchor: 'middle' }, 21);
  });
  return { svg: s, h: 412 };
};
export const figures = one('01-three-structures', 'Three discursive structures', 'A = one view · B = the other view', [
  draw,
  band([{ b: 'Whichever you choose, end with a judgement' }, 'qualified view, conditional view, or a reframed question']),
], {
  after: '## Three structures',
  alt: 'Three paragraph layouts. Block: all of side A, then all of side B, then a conclusion. Alternating: three aspects, each weighing view A against view B, then a conclusion. Thematic: themes such as individuals, families and society, each weighed, then a conclusion.',
  caption: 'Block, alternating and thematic structures compared.',
});
