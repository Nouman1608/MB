import { C, svg, t, arrow, cardRow, cardsFig, tableFig, steps, chain, strip, box, para, heading, finish, top, esc } from './_english-literature-helpers.mjs';

export const slug = 'aqa-a-level-english-literature-7717-disguise-discovery-and-the-supernatural';

let y = top(), s = '';
const c = chain(y, [
  { head: 'Disguise or concealment', body: 'opens a gap between identity and appearance' },
  { head: 'Escape', body: 'moves a character out of danger or out of ordinary rules' },
  { head: 'Discovery', body: 'closes the gap and allows resolution' },
], { ag: 40, size: 19, fills: [C.tealLight, C.tealLight, C.tealLight] });
s += c.svg; y += c.h + 18;
let f = strip(y, 'adds the unexplained, which the text may take seriously, mock or explain away.', { head: 'Alongside the sequence: the supernatural' });
s += f.svg; y += f.h + 22;
s += heading(y, 'Ask at every stage'); y += 32;
const r = cardRow(y, [
  { head: 'Who knows?', body: 'Name the characters who see through the gap.' },
  { head: 'Who does not?', body: 'Name the characters who are still misled.' },
  { head: 'What does the audience know?', body: 'This knowledge is the engine of disguise comedy.' },
]);
s += r.svg; y += r.h;
export const figures = [{ name: '01-disguise-to-discovery', after: '## Why these four belong together', svg: finish('From disguise to discovery', s, y),
  alt: 'Sequence: disguise or concealment opens a gap between identity and appearance, escape moves a character out of danger or ordinary rules, discovery closes the gap and allows resolution. The supernatural sits alongside, adding the unexplained. At every stage ask who knows, who does not and what the audience knows.',
  caption: 'Place any moment in the sequence, then ask who knows what.' }];
