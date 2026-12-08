import { C, svg, t, arrow, cardRow, cardsFig, tableFig, table, steps, chain, strip, box, para, heading, finish, top, esc } from './_english-literature-helpers.mjs';

export const slug = 'cambridge-igcse-english-literature-0475-drama-passage-based-question';

let y = top(), s = '';
s += heading(y, 'First, place the extract (two sentences)'); y += 32;
const r = cardRow(y, [
  { head: 'Just seen', body: 'What has the audience just seen?' },
  { head: 'Who knows what', body: 'What does the audience know that a character does not, or the reverse?' },
  { head: 'Kind of moment', body: 'Turning point, climax, calm before a crisis, or consequence?' },
]);
s += r.svg; y += r.h + 22;
s += heading(y, 'Then follow the extract to its last lines'); y += 32;
const f = strip(y, 'Split it into two or three stages and mark the turning point.');
s += f.svg; y += f.h + 22;
s += heading(y, 'Build each analytical point'); y += 32;
const c = chain(y, [
  { head: 'Point', body: 'answers the question' },
  { head: 'Quotation', body: 'dialogue or stage direction' },
  { head: 'Method', body: 'irony, exit, pause, short lines' },
  { head: 'Effect', body: 'on the audience' },
  { head: 'Link', body: 'to the key word' },
], { ag: 24, headSize: 19, size: 17, fills: Array(5).fill(C.tealLight) });
s += c.svg; y += c.h;
export const figures = [{ name: '01-passage-method', after: '## Step 1: place the extract', svg: finish('Method for a drama passage answer', s, y),
  alt: 'Place the extract in two sentences: what has the audience just seen, who knows what, and what kind of moment it is. Then split the extract into two or three stages, mark the turning point and read to the last lines. Build each point as point, quotation, method, effect on the audience and link to the key word.',
  caption: 'Place the moment briefly, then analyse this extract as something performed.' }];
