import { C, svg, panel, t, line, dash, rect, dot, rt, make } from '../oxa-phys-helpers.mjs';
const { slug, figures, add } = make('oxfordaqa-a-level-physics-9630-estimation-of-physical-quantities-oxfordaqa');
export { slug, figures };

{
  // logarithmic number line from 10^3.5 to 10^6.5
  const x0 = 80, sc = 245; // px per decade
  const X = (e) => x0 + (e - 3.5) * sc;
  const y0 = 330;
  let b = panel(30, 100, 840, 440);
  const zones = [[3.5, 4.5, C.tealDark, 'order 10⁴'], [4.5, 5.5, C.mustard, 'order 10⁵'], [5.5, 6.5, C.rust, 'order 10⁶']];
  for (const [a, c, col, lab] of zones) {
    b += `<rect x="${X(a)}" y="${y0 - 40}" width="${X(c) - X(a)}" height="80" fill="${col}" fill-opacity="0.28"/>`;
    b += rt((X(a) + X(c)) / 2, y0 + 80, lab.replace('10⁴', '10^{4}').replace('10⁵', '10^{5}').replace('10⁶', '10^{6}'), { size: 20, weight: 700, anchor: 'middle' });
  }
  b += line(x0, y0, X(6.5), y0, C.ink, 4);
  for (const e of [4, 5, 6]) { b += line(X(e), y0 - 14, X(e), y0 + 14, C.ink, 3.5) + rt(X(e), y0 + 40, `10^{${e}}`, { size: 20, weight: 700, anchor: 'middle' }); }
  for (const e of [4.5, 5.5]) { b += dash(X(e), y0 - 100, X(e), y0 + 40, C.ink, 3); }
  b += rt(X(4.5), y0 - 112, '3.16 × 10^{4}', { size: 18, weight: 700, anchor: 'middle' });
  b += rt(X(5.5), y0 - 112, '3.16 × 10^{5}', { size: 18, weight: 700, anchor: 'middle' });
  // example points
  const pts = [[Math.log10(3e4), '3 × 10^{4}', -1], [Math.log10(4e4), '4 × 10^{4}', 1], [Math.log10(4.5e5), '4.5 × 10^{5}', 1]];
  for (const [e, lab, side] of pts) { b += dot(X(e), y0, C.mustard, 9); }
  b += rt(X(pts[0][0]) - 14, y0 - 24, pts[0][1], { size: 17, weight: 700, anchor: 'end' });
  b += rt(X(pts[1][0]) + 16, y0 - 24, pts[1][1], { size: 17, weight: 700, anchor: 'start' });
  b += rt(X(pts[2][0]) + 14, y0 - 24, pts[2][1], { size: 17, weight: 700, anchor: 'start' });
  b += rt(450, 150, 'The boundary between 10^{n} and 10^{n+1} is at 3.16 × 10^{n} (√10 × 10^{n})', { size: 19, weight: 700, anchor: 'middle' });
  b += t(450, 182, 'Below 3.16: round down.  Above 3.16: round up.', { size: 18, anchor: 'middle', fill: C.tealDark });
  b += rt(450, 440, '3 × 10^{4} is order 10^{4}; 4 × 10^{4} is order 10^{5}', { size: 18, anchor: 'middle' });
  b += rt(450, 472, '4.5 × 10^{5} is order 10^{6}, not 10^{5}', { size: 18, anchor: 'middle' });
  b += t(450, 510, '(logarithmic scale)', { size: 15, fill: C.muted, anchor: 'middle' });
  add('01-order-of-magnitude-rounding',
    svg(900, 570, 'Rounding to the nearest order of magnitude', b),
    'A logarithmic number line showing powers of ten 10 to the 4, 10 to the 5 and 10 to the 6 with boundaries at 3.16 times 10 to the 4 and 3.16 times 10 to the 5. Values below the boundary round down and values above round up: 3 times 10 to the 4 is order 10 to the 4, 4 times 10 to the 4 is order 10 to the 5, and 4.5 times 10 to the 5 is order 10 to the 6.',
    'The boundary between orders of magnitude is at 3.16 × 10ⁿ: below it round down, above it round up.',
    '## Order of magnitude');
}
