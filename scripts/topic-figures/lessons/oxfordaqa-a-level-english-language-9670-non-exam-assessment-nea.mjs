import { one, table, steps, band, cols, down, gap, box, C } from '../english-urdu-helpers.mjs';
import { t, tl, arrow } from '../style.mjs';

export const slug = 'oxfordaqa-a-level-english-language-9670-non-exam-assessment-nea';
export const notesAfter = '## Six sections of the report';
export const figures = one('01-six-report-sections', 'Six sections of the investigation', 'About 2,500 words, data excluded; the word split is a suggestion', [
  table({ head: ['Section', 'Content', 'Words'], widths: [250, 480, 110], rows: [
    [{ b: '1. Aim(s)' }, 'a statement of the aim or aims', '150'],
    [{ b: '2. Method' }, 'the data, how collected, how it will be analysed', '350'],
    [{ b: '3. Analysis' }, 'findings in suitable categories, explored in detail', { b: '1,600' }],
    [{ b: '4. Conclusion' }, 'conclusions connected with the aims', '400'],
  ], size: 20, tones: ['plain', 'plain', 'teal', 'plain'] }),
  gap(14),
  table({ widths: [250, 480, 110], rows: [
    [{ b: '5. References' }, 'sources cited', '—'],
    [{ b: '6. Appendix: Data' }, 'the data themselves', '—'],
  ], size: 20, tones: ['cream', 'cream'] }),
  gap(14),
  band([{ b: 'Sections 5 and 6 are outside the word count' }, 'The specification overview says 2,500 to 3,000 words:', 'check which figure your centre uses.'], { tone: 'cream' }),
], {
  after: '## The report structure',
  alt: 'Six sections of the investigation report with a suggested word split: aims 150, method 350, analysis 1,600 and conclusion 400, totalling 2,500. References and the data appendix are outside the word count.',
  caption: 'Analysis takes the largest share; references and data are not counted.',
});
