import { C, svg, t, arrow, cardRow, cardsFig, tableFig, steps, chain, strip, box, para, heading, finish, top, esc } from './_english-literature-helpers.mjs';

export const slug = 'aqa-a-level-english-literature-7717-smaller-world-and-larger-world';

let y = top('trace a line through at least two levels'), s = '';
const r = cardRow(y, [
  { head: 'Domestic', body: 'Home, marriage, family' },
  { head: 'Workplace', body: 'Factory, mill, bank, farm' },
  { head: 'Local government', body: 'Town, parish, village, landowner' },
  { head: 'National government', body: 'Court, state, regime, war' },
], { gap: 12 });
s += r.svg; y += r.h + 22;
s += heading(y, 'One chain of cause: Hard Times'); y += 32;
const c = chain(y, [
  { head: 'Schoolroom', body: 'Gradgrind’s lessons in facts' },
  { head: 'Factory', body: 'the minds that run Coketown’s factories' },
  { head: 'Parliament', body: 'Gradgrind himself enters it' },
], { fills: [C.tealLight, C.tealLight, C.tealLight] });
s += c.svg; y += c.h + 14;
const f = strip(y, 'The same philosophy damages the Gradgrind family and Louisa’s marriage.', { head: 'And in private life' });
s += f.svg; y += f.h;
export const figures = [{ name: '01-levels-of-organisation', after: '## Why scale matters in protest writing', svg: finish('Four levels of human organisation', s, y, 'trace a line through at least two levels'),
  alt: 'Four levels of organisation: domestic (home, marriage, family), workplace (factory, mill, bank, farm), local government (town, parish, village, landowner) and national government (court, state, regime, war). A chain of cause in Hard Times runs from Gradgrind’s schoolroom to Coketown’s factories to Parliament, and the same philosophy damages the Gradgrind family and Louisa’s marriage.',
  caption: 'Connect a smaller world to a larger one, and name the method that links them.' }];
