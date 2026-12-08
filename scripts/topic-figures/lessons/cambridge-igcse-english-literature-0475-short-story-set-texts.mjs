import { C, svg, t, arrow, cardRow, cardsFig, tableFig, table, steps, chain, strip, box, para, heading, finish, top, esc } from './_english-literature-helpers.mjs';

export const slug = 'cambridge-igcse-english-literature-0475-short-story-set-texts';

let y = top(), s = '';
const st = steps(y, [
  { head: 'Clue', body: 'Quote the detail, for example “as if someone might need it”.' },
  { head: 'Inference', body: 'What does it imply about feeling or situation?' },
  { head: 'Method', body: 'How is the implication created: an object, a gesture, silence in dialogue?' },
  { head: 'Effect', body: 'What does the reader feel because it is left unsaid?' },
]);
s += st.svg; y += st.h;
export const figures = [{ name: '01-reading-implication', after: '## Worked example: an original passage', svg: finish('Reading between the lines', s, y),
  alt: 'Four steps for analysing implication in a short story: quote the clue, such as as if someone might need it; state the inference about feeling or situation; name the method, such as an object, gesture or silence; and explain the effect of leaving it unsaid.',
  caption: 'Short stories imply much: move from clue to inference, method and effect.' }];
