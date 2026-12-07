import { C, svg, t, arrow, cardRow, cardsFig, tableFig, table, steps, chain, strip, box, para, heading, finish, top, esc } from './_english-literature-helpers.mjs';

export const slug = 'cambridge-igcse-english-literature-0475-poetry-and-short-story-coursework';

let y = top('either structure is acceptable'), s = '';
const col = (x, title, parts) => {
  let g = box(x, y, 412, 52, C.teal, C.tealDark) + para(x, y + 12, 412, title, { size: 21, weight: 700, anchor: 'middle' }).svg;
  const st = steps(y + 64, parts, { x, w: 412, gap: 30, numbered: false, size: 17 });
  return { svg: g + st.svg, h: 64 + st.h };
};
const a = col(30, 'Sequential', [
  { head: 'Introduction' },
  { head: 'Piece 1', body: 'two or three paragraphs' },
  { head: 'Linking sentence', body: 'connects the second half to the first', fill: '#f2e7b8' },
  { head: 'Piece 2', body: 'two or three paragraphs' },
  { head: 'Conclusion', body: 'draws both together' },
]);
const b = col(458, 'Integrated', [
  { head: 'Introduction' },
  { head: 'Aspect 1', body: 'both pieces' },
  { head: 'Aspect 2', body: 'both pieces' },
  { head: 'Aspect 3', body: 'both pieces' },
  { head: 'Conclusion', body: 'draws the aspects together' },
]);
s += a.svg + b.svg; y += Math.max(a.h, b.h) + 18;
const f = strip(y, 'Sequential is easier to control; integrated can produce a more developed argument. Comparison is not required.');
s += f.svg; y += f.h;
export const figures = [{ name: '01-sequential-or-integrated', after: '## Structuring without comparison', svg: finish('Two structures for two pieces', s, y, 'either structure is acceptable'),
  alt: 'Sequential structure: introduction, piece one, linking sentence, piece two, conclusion drawing both together. Integrated structure: introduction, three aspects each covering both pieces, conclusion. Sequential is easier to control; integrated can give a more developed argument. Comparison is not required.',
  caption: 'Both structures need one shared argument across the pieces.' }];
