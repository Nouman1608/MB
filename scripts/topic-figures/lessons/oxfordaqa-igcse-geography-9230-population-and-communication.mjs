// Figures for OxfordAQA International GCSE Geography 9230, Population and communication (3.2.3.2).
// Milestones are the lesson's own: 1 billion about 1800; 2 billion late 1920s; 3 billion about 1960; 7 billion 2011; 8 billion 2022;
// projected peak of around 10 billion later this century.
import { C, svg, t, path } from '../style.mjs';
import { axes, dash, dot, note } from '../shapes.mjs';

export const slug = 'oxfordaqa-igcse-geography-9230-population-and-communication';
const W = 900;

function population() {
  const o = [];
  const x0 = 110, y0 = 440, w = 700, h = 320;
  const X = (yr) => x0 + ((yr - 1800) / (2030 - 1800)) * (w - 40);
  const Y = (b) => y0 - (b / 10) * (h - 30);
  o.push(axes(x0, y0, w, h, 'Year', 'World population (billions)'));
  [0, 2, 4, 6, 8, 10].forEach((b) => {
    o.push(t(x0 - 14, Y(b) + 6, `${b}`, { size: 15, anchor: 'end', fill: C.muted }));
    if (b) o.push(dash(x0, Y(b), x0 + w - 30, Y(b), C.panelEdge, 1.5));
  });
  [1800, 1900, 2000].forEach((yr) => o.push(t(X(yr), y0 + 24, `${yr}`, { size: 15, anchor: 'middle', fill: C.muted })));
  const pts = [[1800, 1, 'about 1800', '1 billion'], [1927, 2, 'late 1920s', '2 billion'], [1960, 3, 'about 1960', '3 billion'], [2011, 7, '2011', '7 billion'], [2022, 8, '2022', '8 billion']];
  o.push(path(pts.map(([yr, b], i) => `${i ? 'L' : 'M'}${X(yr).toFixed(1)},${Y(b).toFixed(1)}`).join(' '), { stroke: C.tealDark, w: 4 }));
  pts.forEach(([yr, b, when, lab], i) => {
    o.push(dot(X(yr), Y(b), C.mustard, 9));
    const [dx, a, y1, y2] = [[8, 'start', -40, -24], [-14, 'end', -28, -12], [-14, 'end', -28, -12], [16, 'start', 8, 24], [-14, 'end', -30, -14]][i];
    o.push(t(X(yr) + dx, Y(b) + y1, `${lab}`, { size: 16, weight: 700, anchor: a }));
    o.push(t(X(yr) + dx, Y(b) + y2, `${when}`, { size: 13, anchor: a, fill: C.muted }));
  });
  o.push(dash(x0, Y(10), x0 + w - 30, Y(10), C.rust, 3));
  o.push(t(x0 + 14, Y(10) - 10, 'Projected peak: around 10 billion later this century', { size: 15, weight: 700, fill: C.rust }));
  o.push(t(450, 505, 'Milestones are joined by straight lines for reading only; the dates between them are not shown.', { size: 14, anchor: 'middle', fill: C.muted }));
  const n = note(50, 525, 800, [
    'Growth was very slow for thousands of years, then accelerated; it is now slowing.',
    ['Death rates fall first and birth rates later, which is why growth can be rapid for a time.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 525 + n.height + 40, 'World population milestones', o.join('\n'));
}

export const figures = [
  { name: '01-world-population', after: '## World population change', svg: population(),
    alt: 'Graph of world population milestones: 1 billion about 1800, 2 billion in the late 1920s, 3 billion about 1960, 7 billion in 2011 and 8 billion in 2022, with a dashed line for the projected peak of around 10 billion later this century.',
    caption: 'World population milestones from the lesson, with the projected peak.' },
];
