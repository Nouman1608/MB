import { one, table, steps, band, cols, down, gap, box, C } from '../english-urdu-helpers.mjs';
import { t, tl, arrow } from '../style.mjs';

export const slug = 'cambridge-o-level-english-language-1123-directed-writing-report';
export const notesAfter = '## Report skeleton (about 300 words)';
export const figures = one('01-report-skeleton', 'Report skeleton', 'A plan for about 300 words', [
  table({ head: ['Part', 'Words', 'What goes in it'], widths: [260, 110, 470], rows: [
    [{ b: 'Title' }, '—', 'subject and reader'],
    [{ b: 'Purpose' }, '20–30', 'why the report was written and what it covers'],
    [{ b: 'Findings 1' }, '70–80', 'one theme: points from both sources, developed and evaluated'],
    [{ b: 'Findings 2' }, '70–80', 'a second theme'],
    [{ b: 'Findings 3 (optional)' }, '40–60', 'practical issues or costs'],
    [{ b: 'Conclusion and recommendations' }, '60–80', 'overall judgement, then two or three specific actions'],
  ], size: 20, tones: ['plain', 'plain', 'teal', 'teal', 'teal', 'cream'] }),
  gap(18),
  band({ b: 'Group findings by theme, not by source' }),
], {
  after: 'none (revision notes only, not placed on the lesson)',
  alt: 'Report skeleton with suggested word counts: title; purpose 20 to 30; first findings section 70 to 80; second findings section 70 to 80; optional third section 40 to 60; conclusion and recommendations 60 to 80. Findings are grouped by theme.',
  caption: 'A report plan: purpose, themed findings, then conclusion and recommendations.',
});
