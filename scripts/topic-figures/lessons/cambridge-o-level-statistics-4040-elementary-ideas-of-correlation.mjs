// Figures for Cambridge O Level Statistics (4040), Elementary ideas of correlation (9.1).
// Data are the lesson's Worked example 1: revision hours and test marks for ten students.
import { C, svg, t } from '../style.mjs';
import { note } from '../shapes.mjs';
import { lin, tc, frame, xTicks, yTicks, cross } from '../o-level-statistics-helpers.mjs';

export const slug = 'cambridge-o-level-statistics-4040-elementary-ideas-of-correlation';
const W = 900;
const hours = [2, 4, 5, 6, 7, 8, 9, 10, 11, 12];
const marks = [31, 38, 45, 43, 52, 18, 58, 61, 60, 68];

function scatter() {
  const o = [];
  const x0 = 110, y0 = 520, pw = 680, ph = 360;
  const sx = lin(0, 14, x0, x0 + pw), sy = lin(0, 80, y0, y0 - ph);
  o.push(xTicks(sx, [0, 2, 4, 6, 8, 10, 12, 14], y0, { gridTo: y0 - ph }));
  o.push(yTicks(sy, [0, 20, 40, 60, 80], x0, { gridTo: x0 + pw }));
  o.push(frame(x0, y0, pw, ph));
  o.push(tc(x0 + pw / 2, y0 + 62, 'Hours spent on revision, x', { size: 17, weight: 700 }));
  o.push(t(x0 - 70, y0 - ph - 22, 'Test mark, y', { size: 17, weight: 700 }));
  hours.forEach((h, i) => {
    const out = h === 8 && marks[i] === 18;
    o.push(cross(sx(h), sy(marks[i]), out ? C.rust : C.ink, 8, 3.5));
  });
  o.push(t(sx(8) + 16, sy(18) + 6, '(8, 18): outlier', { size: 17, weight: 700, fill: C.rust }));
  o.push(t(sx(2) - 4, sy(31) + 34, '(2, 31)', { size: 15, fill: C.muted }));
  o.push(t(sx(12) - 70, sy(68) - 20, '(12, 68)', { size: 15, fill: C.muted }));
  const n = note(110, 610, 680, [
    'Apart from one point: strong positive correlation.',
    ['More revision hours tended to go with higher marks. The outlier weakens the pattern.', { fill: C.tealDark, size: 16 }],
  ]);
  o.push(n.svg);
  return svg(W, 610 + n.height + 36, 'Ten students: revision hours and test marks', o.join('\n'));
}

export const figures = [
  { name: '01-scatter-with-outlier', after: '## Worked example 1: describing and interpreting', svg: scatter(),
    alt: 'A scatter diagram of revision hours (horizontal axis, 0 to 14) against test mark (vertical axis, 0 to 80) for ten students. Nine crosses form a rising pattern from (2, 31) to (12, 68). One cross at (8, 18), marked as an outlier, lies far below the rest.',
    caption: 'Nine points rise in a narrow band (strong positive correlation); the point (8, 18) is an outlier.' },
];
