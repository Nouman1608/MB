import { one, table, steps, band, cols, down, gap, box, u, C } from '../english-urdu-helpers.mjs';
import { t, tl, arrow } from '../style.mjs';

export const slug = 'cambridge-igcse-urdu-language-0539-part-2-topic-conversation';
export const notesAfter = '## ARE: Answer, Reason, Example';
export const figures = one('01-answer-reason-example', 'ARE: Answer, Reason, Example', 'Part 2 topic conversation · 3 to 4 minutes', [
  steps([
    { n: 'A', title: 'Answer', ur: ['جی ہاں، ...', 'میرے خیال میں ...'] },
    { n: 'R', title: 'Reason', ur: ['کیونکہ ... / اس لیے ...', 'ایک وجہ یہ ہے کہ ...'] },
    { n: 'E', title: 'Example', ur: ['مثال کے طور پر ...', 'پچھلے سال ... / میرے گھر میں ...'] },
    { n: '+', title: 'Extra (if time)', ur: ['لیکن ... / اگر ... تو ...', 'مجھے امید ہے کہ ...'], tone: 'cream' },
  ], { urw: 500 }),
  gap(18),
  cols([
    { title: '20 to 40 seconds', items: ['aim for this on an opinion question'], tone: 'teal' },
    { title: '10 to 15 seconds', items: ['aim for this on a simple factual question'], tone: 'teal' },
  ], { align: 'middle' }),
], {
  after: 'none (revision notes only, not placed on the lesson)',
  alt: 'The ARE answer method as a downward sequence: Answer, then Reason, then Example, then an extra step if there is time, each with Urdu sentence starters. Aim for 20 to 40 seconds on an opinion question and 10 to 15 seconds on a factual one.',
  caption: 'Answer, give a reason, add an example, and extend if there is time.',
});
