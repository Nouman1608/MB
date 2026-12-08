import { one, table, steps, band, cols, down, gap, box, u, C } from '../english-urdu-helpers.mjs';
import { t, tl, arrow } from '../style.mjs';

export const slug = 'cambridge-igcse-urdu-language-0539-part-1-presentation';
export const notesAfter = '## Five-part structure';
export const figures = one('01-five-part-structure', 'Part 1 presentation: five parts', '2 to 3 minutes · 20 marks · Urdu throughout', [
  steps([
    { title: 'Opening', text: 'greeting, topic, why chosen', ur: ['السلام علیکم، آج میں ...', 'کے بارے میں بتاؤں گا / گی'] },
    { title: 'Background', text: 'what it is', ur: 'یہ ایک ایسی / ایسا ... ہے جس میں ...' },
    { title: 'Detail', text: 'two or three facts and an example', ur: 'مثال کے طور پر' },
    { title: 'Opinion', text: 'view with a reason', ur: 'میرے خیال میں ... کیونکہ ...' },
    { title: 'Close', text: 'summary or hope', ur: 'آخر میں، خلاصہ یہ ہے کہ ... ۔ شکریہ' },
  ], { urw: 440 }),
  gap(18),
  band([{ b: 'One cue card only: in Urdu, a maximum of five headings' }, 'Written copy of the talk: not allowed']),
], {
  after: 'none (revision notes only, not placed on the lesson)',
  alt: 'Five-part structure for the Part 1 presentation, in order: opening, background, detail, opinion and close, each with its purpose and an Urdu phrase to use. A note says one cue card only, in Urdu, with at most five headings.',
  caption: 'The five parts of the presentation, with Urdu language for each.',
});
