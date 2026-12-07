import { C, svg, t, arrow, cardRow, cardsFig, tableFig, table, steps, chain, strip, box, para, heading, finish, top, esc } from './_english-literature-helpers.mjs';

export const slug = 'cambridge-igcse-english-literature-0475-unseen-poetry-commentary';

const sub = 'for the 20 minutes of reading and planning';
export const figures = [{ name: '01-four-pass-routine', after: '## A reading routine for the 20 minutes',
  svg: (() => {
    let y = top(sub);
    const st = steps(y, [
      { head: 'Literal sense', body: ['Speaker, addressee, situation, title, any printed note', { k: 'output', v: 'two sentences of plain understanding' }] },
      { head: 'Question focus', body: ['Underline the key words; mark relevant lines', { k: 'output', v: 'lines starred for relevance' }] },
      { head: 'Methods', body: ['Imagery, sound, structure, form', { k: 'output', v: 'margin notes on effects' }] },
      { head: 'Shape and plan', body: ['How the poem moves; four or five points', { k: 'output', v: 'a one-sentence answer and a plan' }] },
    ], { size: 19 });
    return finish('The four-pass reading routine', st.svg, y + st.h, sub);
  })(),
  alt: 'Four reading passes: literal sense, giving two sentences of understanding; question focus, giving starred lines; methods, giving margin notes on effects; shape and plan, giving a one-sentence answer and a plan of four or five points.',
  caption: 'Read four times with a different purpose each time, and finish with a one-sentence answer.' }];
