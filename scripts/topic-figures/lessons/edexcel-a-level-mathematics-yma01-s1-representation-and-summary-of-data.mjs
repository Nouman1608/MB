// Figure for Edexcel IAL Maths YMA01 S1, Representation and summary of data: the notes' mini example, combining two groups.
import { C, W, fig, eq, t, arrow, rect, pw } from './_edexcel-a-maths-helpers.mjs';
export const slug = 'edexcel-a-level-mathematics-yma01-s1-representation-and-summary-of-data';

function combined() {
  const g1 = { n: 10, m: 12, sd: 3 }, g2 = { n: 15, m: 14, sd: 2 };
  const sx1 = g1.n * g1.m, sxx1 = g1.n * (g1.sd ** 2 + g1.m ** 2);
  const sx2 = g2.n * g2.m, sxx2 = g2.n * (g2.sd ** 2 + g2.m ** 2);
  eq(sx1, 120); eq(sxx1, 1530); eq(sx2, 210); eq(sxx2, 3000);
  const n = g1.n + g2.n, sx = sx1 + sx2, sxx = sxx1 + sxx2;
  eq(sx, 330); eq(sxx, 4530);
  const mean = sx / n, variance = sxx / n - mean ** 2;
  eq(+mean.toFixed(9), 13.2); eq(+variance.toFixed(9), 6.96); eq(+Math.sqrt(variance).toFixed(2), 2.64);
  const o = [];
  const box = (x, y, w, h, fill, head, lines) => {
    o.push(rect(x, y, w, h, fill, C.panelEdge, 2.5, 14));
    o.push(t(x + w / 2, y + 38, head, { size: 21, weight: 700, anchor: 'middle' }));
    lines.forEach((l, i) => o.push(t(x + w / 2, y + 82 + i * 38, l, { size: 20, anchor: 'middle', weight: l.startsWith('Σ') ? 700 : 400 })));
  };
  box(40, 130, 390, 210, '#ffffff', 'Group 1', ['n = 10, x̄ = 12, sd = 3', pw('Σx = 120'), pw('Σx^2 = 10(3^2 + 12^2) = 1530')]);
  box(470, 130, 390, 210, '#ffffff', 'Group 2', ['n = 15, x̄ = 14, sd = 2', pw('Σx = 210'), pw('Σx^2 = 15(2^2 + 14^2) = 3000')]);
  o.push(arrow(235, 346, 380, 410, { w: 4 }), arrow(665, 346, 520, 410, { w: 4 }));
  box(130, 416, 640, 250, C.cream, 'Combined: add the sums, then rebuild', [pw('n = 25, Σx = 330, Σx^2 = 4530')]);
  o.push(t(450, 534, 'x̄ = 330/25 = 13.2', { size: 22, weight: 700, anchor: 'middle' }));
  o.push(t(450, 576, pw('variance = 4530/25 − 13.2^2 = 6.96'), { size: 22, weight: 700, anchor: 'middle' }));
  o.push(t(450, 618, 'sd = 2.64', { size: 22, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(t(450, 710, 'You cannot average two standard deviations.', { size: 20, weight: 700, anchor: 'middle', fill: C.rust }));
  return fig(750, 'Combining two groups of data', o.join('\n'));
}

export const figures = [
  { name: '01-combined-groups', after: '## Variance with S notation', svg: combined(),
    alt: 'Group 1 (n = 10, mean 12, sd 3) and group 2 (n = 15, mean 14, sd 2) are first turned back into sums: Σx = 120 and 210, Σx² = 1530 and 3000. Adding gives n = 25, Σx = 330 and Σx² = 4530, so the mean is 13.2, the variance is 6.96 and the standard deviation is 2.64.',
    caption: 'Combining two groups: rebuild Σx and Σx² for each, add them, then find the combined mean 13.2, variance 6.96 and sd 2.64.' },
];
