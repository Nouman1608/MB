import { C, svg, t, arrow, cardRow, cardsFig, tableFig, table, steps, chain, strip, box, para, heading, finish, top, esc } from './_english-literature-helpers.mjs';

export const slug = 'cambridge-igcse-english-literature-0475-unseen-prose-commentary';

const sub = 'example headings that track a change';
let y = top(sub), s = '';
s += heading(y, 'Divide the passage into three or four sections'); y += 32;
const c = chain(y, ['Ordinary day', 'Silent reaction', 'Displaced feeling', 'Suppressed emotion'], { fills: Array(4).fill(C.tealLight) });
s += c.svg; y += c.h;
s += arrow(450, y + 6, 450, y + 40); y += 46;
const f = strip(y, 'Each heading describes what is happening to the question’s focus, and becomes a paragraph.', { head: 'Your paragraph plan' });
s += f.svg; y += f.h + 22;
s += heading(y, 'Inside each paragraph'); y += 32;
const p = chain(y, ['Point', 'Short quotation', 'Method', 'Effect', 'Link to key word'], { ag: 24, headSize: 19 });
s += p.svg; y += p.h;
export const figures = [{ name: '01-section-the-passage', after: '## Tracking shifts', svg: finish('Turn sections into a plan', s, y, sub),
  alt: 'Divide the passage into three or four sections with headings, for example ordinary day, silent reaction, displaced feeling and suppressed emotion. The headings become the paragraph plan. Inside each paragraph: point, short quotation, method, effect on the reader and link to the key word.',
  caption: 'Headings that track the change stop a commentary turning into retelling.' }];
