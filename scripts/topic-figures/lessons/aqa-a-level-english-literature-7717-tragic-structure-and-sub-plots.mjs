import { C, svg, t, arrow, cardRow, cardsFig, tableFig, steps, chain, strip, box, para, heading, finish, top, esc } from './_english-literature-helpers.mjs';

export const slug = 'aqa-a-level-english-literature-7717-tragic-structure-and-sub-plots';

const sub = 'schematic shapes, not measured graphs';
let y = top(sub), s = '';
const cell = (x, y0, title, text, draw, note) => {
  let g = box(x, y0, 412, 320) + para(x + 14, y0 + 14, 384, title, { size: 21, weight: 700, anchor: 'middle' }).svg;
  g += para(x + 14, y0 + 43, 384, text, { size: 19, anchor: 'middle', fill: C.tealDark, italic: true }).svg;
  g += draw(x, y0);
  g += para(x + 20, y0 + 244, 372, note, { size: 18, anchor: 'middle' }).svg;
  return g;
};
const line = (d, col = C.ink, extra = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const lab = (x, yy, v, col = C.ink, anchor = 'start') => t(x, yy, v, { size: 17, weight: 700, fill: col, anchor });
s += cell(30, y, 'Rise to a central hinge', 'Othello', (x, o) =>
  line(`M${x + 50},${o + 214} L${x + 206},${o + 100} L${x + 362},${o + 218}`) + `<circle cx="${x + 206}" cy="${o + 100}" r="9" fill="${C.mustard}" stroke="${C.ink}" stroke-width="3"/>` + lab(x + 228, o + 106, 'Act 3 Scene 3'),
  'Turns a secure husband into a revenger');
s += cell(458, y, 'Double plot converging', 'King Lear', (x, o) =>
  line(`M${x + 40},${o + 108} C${x + 150},${o + 108} ${x + 190},${o + 160} ${x + 270},${o + 160}`, C.tealDark) + line(`M${x + 40},${o + 212} C${x + 150},${o + 212} ${x + 190},${o + 160} ${x + 270},${o + 160}`, C.rust) + line(`M${x + 270},${o + 160} H${x + 372}`) + lab(x + 40, o + 94, 'Lear plot', C.tealDark) + lab(x + 40, o + 236, 'Gloucester plot', C.rust),
  'Mirror, then meet through Edmund');
y += 336;
s += cell(30, y, 'See-saw', 'Richard II', (x, o) =>
  line(`M${x + 60},${o + 106} L${x + 350},${o + 206}`, C.tealDark) + line(`M${x + 60},${o + 206} L${x + 350},${o + 106}`, C.rust) + lab(x + 52, o + 90, 'Richard falls', C.tealDark) + lab(x + 52, o + 232, 'Bolingbroke rises', C.rust),
  'Richard’s image: two buckets in a well');
s += cell(458, y, 'Circular', '“La Belle Dame Sans Merci”', (x, o) =>
  `<path d="M${x + 206},${o + 98} A62,62 0 1 1 ${x + 162},${o + 116}" fill="none" stroke="${C.ink}" stroke-width="5" marker-end="url(#ah)"/>` + `<circle cx="${x + 206}" cy="${o + 98}" r="9" fill="${C.mustard}" stroke="${C.ink}" stroke-width="3"/>` + lab(x + 232, o + 94, 'opening'),
  'The ending returns to the opening and traps the knight');
y += 320;
export const figures = [{ name: '01-structural-shapes', after: '## Shapes of tragic structure', svg: finish('Four tragic shapes', s, y, sub),
  alt: 'Four schematic tragic shapes. Othello rises to a central hinge at Act 3 Scene 3. King Lear runs a double plot, Lear and Gloucester, that converges through Edmund. Richard II is a see-saw: Richard falls as Bolingbroke rises. La Belle Dame Sans Merci is circular: the ending returns to the opening.',
  caption: 'Name the shape, then say what it makes the audience or reader feel and when.' }];
