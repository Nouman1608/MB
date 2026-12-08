import { C, svg, t, arrow, cardRow, cardsFig, tableFig, steps, chain, strip, box, para, heading, finish, top, esc } from './_english-literature-helpers.mjs';

export const slug = 'aqa-a-level-english-literature-7717-punishment-justice-and-the-legal-system';

let y = top(), s = '';
const r = cardRow(y, [
  { head: 'Legal', body: [{ k: 'who acts', v: 'Courts, magistrates, police, prisons, the gallows' }, { k: 'texts', v: 'Oliver Twist, Atonement, “The Ballad of Reading Gaol”' }] },
  { head: 'Retributive or private', body: [{ k: 'who acts', v: 'Revenge, or a detective acting outside the courts' }, { k: 'texts', v: 'Hamlet, “The Laboratory”, The Murder of Roger Ackroyd' }] },
  { head: 'Moral or divine', body: [{ k: 'who acts', v: 'God, fate, conscience, or the narrative’s own punishments' }, { k: 'text', v: 'The Rime of the Ancient Mariner' }] },
]);
s += r.svg; y += r.h + 20;
s += heading(y, 'Paragraph frame for a justice essay'); y += 32;
const c = chain(y, ['Define the kind', 'Locate the key scene', 'Analyse the methods', 'Weigh a second kind', 'Judge: order for whom?'], { ag: 24, headSize: 19, fills: [C.tealLight, C.tealLight, C.tealLight, C.tealLight, C.cream] });
s += c.svg; y += c.h;
export const figures = [{ name: '01-three-kinds-of-justice', after: '## Three kinds of justice', svg: finish('Three kinds of justice', s, y),
  alt: 'Legal justice: courts, police and prisons, as in Oliver Twist, Atonement and The Ballad of Reading Gaol. Retributive or private justice: revenge or a detective outside the courts, as in Hamlet, The Laboratory and The Murder of Roger Ackroyd. Moral or divine justice: God, fate, conscience or the narrative, as in The Rime of the Ancient Mariner. Essay frame: define, locate, analyse, weigh, judge.',
  caption: 'Name which kind of justice the question means, then set a second kind against it.' }];
