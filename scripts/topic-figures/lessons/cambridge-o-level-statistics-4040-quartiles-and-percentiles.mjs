// Figures for Cambridge O Level Statistics (4040), Quartiles and percentiles (5.1).
// Data are the lesson's Worked example 1: books read in a month by 27 pupils.
import { C, svg, t } from '../style.mjs';
import { line, rect, note } from '../shapes.mjs';
import { tc } from '../o-level-statistics-helpers.mjs';

export const slug = 'cambridge-o-level-statistics-4040-quartiles-and-percentiles';
const W = 900;
const freq = [3, 6, 8, 5, 3, 2]; // books 0..5
const list = [];
freq.forEach((f, x) => { for (let i = 0; i < f; i++) list.push(x); });
if (list.length !== 27) throw new Error('n');
const med = list[13], q1 = list[6], q3 = list[20]; // 14th, 7th, 21st values
if (q1 !== 1 || med !== 2 || q3 !== 3) throw new Error('quartiles');

function strip() {
  const o = [];
  const cw = 29, x0 = 58, y = 250, ch = 52;
  const cols = ['#dce9e7', '#b5d3cf', '#efdfa8', '#f0c4ae', '#c9d6ea', '#e3d2ea'];
  list.forEach((x, i) => {
    o.push(rect(x0 + i * cw, y, cw, ch, cols[x], C.ink, 2));
    o.push(tc(x0 + i * cw + cw / 2, y + 33, i + 1, { size: 14, fill: C.muted }));
  });
  o.push(tc(450, 128, 'The 27 pupils in order, by number of books read (position 1 to 27)', { size: 18, weight: 700 }));
  // group labels
  let pos = 0;
  freq.forEach((f, x) => {
    const xa = x0 + pos * cw, xb = x0 + (pos + f) * cw;
    o.push(line(xa + 3, y + ch + 16, xb - 3, y + ch + 16, C.ink, 3));
    o.push(tc((xa + xb) / 2, y + ch + 42, x + (x === 1 ? ' book' : ' books'), { size: 16, weight: 700 }));
    o.push(tc((xa + xb) / 2, y + ch + 62, f + (f === 1 ? ' pupil' : ' pupils'), { size: 14, fill: C.muted }));
    pos += f;
  });
  // markers at positions 7, 14, 21
  [[7, 'Q1 = 1', '7th value', C.blue], [14, 'median = 2', '14th value', C.rust], [21, 'Q3 = 3', '21st value', C.tealDark]].forEach(([p, lab, sub, col]) => {
    const cx = x0 + (p - 0.5) * cw;
    o.push(`<polygon points="${cx},${y - 4} ${cx - 11},${y - 28} ${cx + 11},${y - 28}" fill="${col}" stroke="${C.ink}" stroke-width="2.5"/>`);
    o.push(tc(cx, y - 62, lab, { size: 19, weight: 700, fill: col }));
    o.push(tc(cx, y - 40, sub, { size: 14, fill: C.muted }));
  });
  // halves brackets
  o.push(line(x0 + 3, 440, x0 + 13 * cw - 3, 440, C.blue, 3));
  o.push(tc(x0 + 6.5 * cw, 466, 'lower half: values 1 to 13', { size: 16, weight: 700, fill: C.blue }));
  o.push(line(x0 + 14 * cw + 3, 440, x0 + 27 * cw - 3, 440, C.tealDark, 3));
  o.push(tc(x0 + 20.5 * cw, 466, 'upper half: values 15 to 27', { size: 16, weight: 700, fill: C.tealDark }));
  o.push(tc(x0 + 13.5 * cw, 440 + 4, '', {}));
  const n = note(58, 500, 784, [
    'n = 27: median is the 14th value; Q1 and Q3 are the 7th and 21st (median left out of both halves).',
    ['Cumulative frequencies 3, 9, 17, 22, 25, 27 show which value sits at each position. IQR = 3 − 1 = 2 books.', { fill: C.tealDark, size: 16 }],
  ], { head: false });
  o.push(n.svg);
  return svg(W, 500 + n.height + 36, 'Quartiles from an ungrouped frequency table', o.join('\n'));
}

export const figures = [
  { name: '01-quartile-positions', after: '## Quartiles from a list or an ungrouped table', svg: strip(),
    alt: 'A row of 27 numbered squares for 27 pupils ordered by books read: positions 1 to 3 read 0 books, 4 to 9 read 1 book, 10 to 17 read 2 books, 18 to 22 read 3 books, 23 to 25 read 4 books and 26 to 27 read 5 books. Markers show Q1 at the 7th value, which is 1 book, the median at the 14th value, which is 2 books, and Q3 at the 21st value, which is 3 books. The interquartile range is 2 books.',
    caption: 'With n = 27, Q1, the median and Q3 are the 7th, 14th and 21st values: 1, 2 and 3 books, so the IQR is 2.' },
];
