import { C, svg, t, arrow, cardRow, cardsFig, tableFig, table, steps, chain, strip, box, para, heading, finish, top, esc } from './_english-literature-helpers.mjs';

export const slug = 'cambridge-igcse-english-literature-0475-empathic-response-coursework';

let y = top('written entirely in the character’s voice'), s = '';
const r = cardRow(y, [
  { head: 'Before you draft', body: [
    'Choose the moment',
    'Fix what the character knows, and does not know',
    'Make a voice sheet',
    'Select five or six details the character would recall',
  ] },
]);
s += r.svg; y += r.h + 22;
s += heading(y, 'The shape of the piece'); y += 32;
const c = chain(y, [
  { head: 'Reaction', body: 'to the moment' },
  { head: 'Memory', body: 'of earlier events' },
  { head: 'Struggle', body: 'between feelings' },
  { head: 'Ending', body: 'where the character arrives' },
], { fills: Array(4).fill(C.tealLight) });
s += c.svg; y += c.h + 18;
const f = strip(y, 'The ending must fit what happens next in the text, with no hindsight.', { head: 'Check consistency' });
s += f.svg; y += f.h;
export const figures = [{ name: '01-planning-and-shape', after: '## Step 4: give the piece a shape', svg: finish('Planning an empathic response', s, y, 'written entirely in the character’s voice'),
  alt: 'Before drafting: choose the moment, fix what the character knows and does not know, make a voice sheet and select five or six details. Shape the piece as reaction, memory, struggle and where the character ends. Check that the ending fits what happens next in the text.',
  caption: 'A strong piece moves somewhere while staying inside what the character knows.' }];
