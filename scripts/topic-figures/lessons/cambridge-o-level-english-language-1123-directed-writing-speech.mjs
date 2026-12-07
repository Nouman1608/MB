import { one, table, steps, band, cols, down, gap, box, C } from '../english-urdu-helpers.mjs';
import { t, tl, arrow } from '../style.mjs';

export const slug = 'cambridge-o-level-english-language-1123-directed-writing-speech';
export const notesAfter = '## Reworking a source point';
export const figures = one('01-rework-a-source-point', 'Turning a source point into speech', null, [
  band([{ m: 'Source point' }, { b: '"The canteen plans to raise prices by ten per cent."' }], { tone: 'plain' }),
  down(34),
  steps([
    { title: 'State it briefly', text: 'in your own words' },
    { title: 'Apply it to this audience', text: '"for those of us who..."' },
    { title: 'Question it', text: 'its evidence, bias or completeness' },
    { title: 'Give it spoken rhythm', text: 'a question, a short sentence, a direct appeal' },
  ], { size: 21 }),
  down(34),
  band([{ m: 'One possible version for classmates' }, { b: '"From next term, your lunch will cost ten per cent more. For some of us, that is the difference between a meal and an empty stomach."' }], { tone: 'teal' }),
], {
  after: '## From source sentence to spoken argument',
  alt: 'Four steps for reworking a source point in a speech: state it briefly in your own words, apply it to the audience, question its evidence, and give it spoken rhythm. An example turns a ten per cent canteen price rise into a direct line to classmates.',
  caption: 'Rework source material so that it sounds spoken to this audience.',
});
