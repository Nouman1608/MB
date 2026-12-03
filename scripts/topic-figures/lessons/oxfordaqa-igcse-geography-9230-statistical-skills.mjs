// Figures for OxfordAQA International GCSE Geography 9230, Statistical skills (3.3.1.4).
// Lesson example: 50 pebbles; cumulative frequencies (10,4) (20,14) (30,32) (40,44) (50,50);
// median 26.1, LQ 18.5, UQ 34.6, IQR 16.1 mm (linear interpolation between plotted points).
import { C, svg, t, path } from '../style.mjs';
import { axes, dash, line, dot, note } from '../shapes.mjs';

export const slug = 'oxfordaqa-igcse-geography-9230-statistical-skills';
const W = 900;

function cumfreq() {
  const o = [];
  const x0 = 110, y0 = 450, X = (mm) => x0 + mm * 14, Y = (cf) => y0 - cf * 6.4;
  o.push(axes(x0, y0, 730, 340, 'Pebble size (mm)', 'Cumulative frequency'));
  for (let v = 0; v <= 50; v += 10) o.push(t(X(v), y0 + 22, `${v}`, { size: 15, anchor: 'middle', fill: C.muted }), line(X(v), y0, X(v), y0 + 6, C.ink, 2));
  for (let v = 0; v <= 50; v += 10) o.push(t(x0 - 12, Y(v) + 5, `${v}`, { size: 15, anchor: 'end', fill: C.muted }), v ? dash(x0, Y(v), X(50), Y(v), C.panelEdge, 1.2) : '');
  const pts = [[10, 4], [20, 14], [30, 32], [40, 44], [50, 50]];
  o.push(path(pts.map(([a, b], i) => `${i ? 'L' : 'M'}${X(a)},${Y(b)}`).join(' '), { stroke: C.tealDark, w: 4.5 }));
  pts.forEach(([a, b]) => o.push(dot(X(a), Y(b), C.mustard, 7)));
  const reads = [[12.5, 18.5, 'LQ', 'lower quartile', C.olive], [25, 26.1, 'Median', '', C.rust], [37.5, 34.6, 'UQ', 'upper quartile', C.blue]];
  reads.forEach(([cf, mm, lab, , col]) => {
    o.push(dash(x0, Y(cf), X(mm), Y(cf), col, 2.5), dash(X(mm), Y(cf), X(mm), y0, col, 2.5));
    o.push(dot(X(mm), Y(cf), col, 6));
    if (lab === 'Median') { o.push(t(X(mm) + 10, Y(cf) + 22, 'Median', { size: 15, weight: 700, fill: col }), t(X(mm) + 10, Y(cf) + 41, `${mm} mm`, { size: 15, weight: 700, fill: col })); }
    else o.push(t(X(mm) + (lab === 'LQ' ? -10 : 10), Y(cf) + (lab === 'LQ' ? -10 : 22), `${lab} ${mm} mm`, { size: 15, weight: 700, fill: col, anchor: lab === 'LQ' ? 'end' : 'start' }));
    o.push(t(x0 + 8, Y(cf) - 6, `${cf}`, { size: 13, fill: col, weight: 700 }));
  });
  o.push(line(X(18.5), y0 + 38, X(34.6), y0 + 38, C.tealDark, 4));
  o.push(t(X(26.55), y0 + 62, 'IQR = 34.6 − 18.5 = 16.1 mm', { size: 16, weight: 700, anchor: 'middle', fill: C.tealDark }));
  const n = note(50, 545, 800, [
    'Plot each cumulative frequency against the upper class limit.',
    ['Median at 50 ÷ 2 = 25, LQ at 50 ÷ 4 = 12.5, UQ at 3 × 50 ÷ 4 = 37.5.', { fill: C.tealDark }],
    ['Points are joined by straight lines so the readings match the calculation; in an exam draw a smooth curve.', { fill: C.muted, size: 15 }],
  ]);
  o.push(n.svg);
  return svg(W, 545 + n.height + 40, 'Cumulative frequency graph: 50 pebbles', o.join('\n'));
}

export const figures = [
  { name: '01-cumulative-frequency', after: '## Grouped data and cumulative frequency', svg: cumfreq(),
    alt: 'Cumulative frequency graph of 50 pebbles with points at 10, 20, 30, 40 and 50 mm, and dashed readings: lower quartile 18.5 mm, median 26.1 mm, upper quartile 34.6 mm, giving an inter-quartile range of 16.1 mm.',
    caption: 'The lesson’s worked cumulative frequency example, with median and quartiles read off.' },
];
