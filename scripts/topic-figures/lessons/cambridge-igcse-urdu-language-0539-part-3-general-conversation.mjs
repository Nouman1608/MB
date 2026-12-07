import { one, table, steps, band, cols, down, gap, box, u, C } from '../english-urdu-helpers.mjs';
import { t, tl, arrow } from '../style.mjs';

export const slug = 'cambridge-igcse-urdu-language-0539-part-3-general-conversation';
export const notesAfter = '## The five areas';
const area = (code, name, words) => [{ b: code + '  ' + name }, { u: words, size: 32 }];
const rowsAB = [
  area('A', 'Everyday activities', 'گھر کے کام، اسکول کا معمول، وقفہ، ناشتہ، صحت مند غذا، ورزش'),
  area('B', 'Personal and social life', 'خاندان، دوست، رشتہ دار، سالگرہ، چھٹیاں، ریستوران'),
];
const rowsCDE = [
  area('C', 'The world around us', 'شہر، موسم، ماحول، آلودگی، خریداری، ٹریفک، تہوار'),
  area('D', 'The world of work', 'اعلیٰ تعلیم، یونیورسٹی، پیشہ، نوکری، مستقبل کے منصوبے'),
  area('E', 'The international world', 'سیاحت، سفر، دوسرے ملک، رسم و رواج، مہمان نوازی'),
];
export const figures = one('01-five-topic-areas', 'Part 3: where the topics come from', 'At least two unseen topics, not overlapping your presentation', [
  band({ b: 'At least one topic from Areas A and B' }, { tone: 'teal', size: 22 }),
  gap(8),
  table({ widths: [300, 540], rows: rowsAB }),
  gap(26),
  band({ b: 'At least one topic from Areas C, D and E' }, { tone: 'cream', size: 22 }),
  gap(8),
  table({ widths: [300, 540], rows: rowsCDE }),
], {
  after: '## The five areas',
  alt: 'The five topic areas in two groups with Urdu vocabulary starters. Group one: A everyday activities and B personal and social life. Group two: C the world around us, D the world of work and E the international world. At least one topic comes from each group.',
  caption: 'One topic comes from Areas A and B, and one from Areas C, D and E.',
});
