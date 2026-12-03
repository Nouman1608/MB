// Figures for Cambridge O Level Statistics (4040), Linear transformation to a given mean and sd (6.2).
// Numbers are the lesson's Worked example 1: Amina scores 64 on Test A (mean 56, sd 8) and 62 on
// Test B (mean 48, sd 12); both tests are scaled to mean 50 and sd 10.
import { C, svg, t } from '../style.mjs';
import { line, rect, note } from '../shapes.mjs';
import { lin, tc, fx } from '../o-level-statistics-helpers.mjs';

export const slug = 'cambridge-o-level-statistics-4040-linear-transformation-to-given-mean-and-sd';
const W = 900;
const A = { mean: 56, sd: 8, mark: 64 }, B = { mean: 48, sd: 12, mark: 62 };
const M = 50, S = 10;
const scaled = (T) => { const b = S / T.sd, a = M - b * T.mean; return a + b * T.mark; };
if (fx(scaled(A), 1) !== '60' || fx(scaled(B), 1) !== '61.7') throw new Error('scaled');
const zA = (A.mark - A.mean) / A.sd, zB = (B.mark - B.mean) / B.sd;
if (fx(zA, 2) !== '1' || fx(zB, 2) !== '1.17') throw new Error('z');

function rows() {
  const o = [];
  const x0 = 150, x1 = 830;
  // each row: mean, sd, mark, label; domain is mean +/- 3 sd so one sd is the same width on every line
  const R = [
    ['Test A, raw marks', A.mean, A.sd, A.mark, C.blue, '#cfd9e8', 'mean 56, sd 8: mark 64'],
    ['Test A, scaled', M, S, scaled(A), C.tealDark, '#cde3df', 'mean 50, sd 10: mark 60'],
    ['Test B, raw marks', B.mean, B.sd, B.mark, C.rust, '#e9d8cc', 'mean 48, sd 12: mark 62'],
    ['Test B, scaled', M, S, scaled(B), C.olive, '#efe5b8', 'mean 50, sd 10: mark 61.7'],
  ];
  R.forEach(([name, m, s, mark, col, fill, sub], i) => {
    const y = 175 + i * 130 + (i >= 2 ? 20 : 0);
    const sx = lin(m - 3 * s, m + 3 * s, x0, x1);
    o.push(t(50, y - 52, name, { size: 18, weight: 700, fill: col }));
    o.push(t(50 + 190, y - 52, sub, { size: 15, fill: C.muted }));
    o.push(rect(sx(m - s), y - 20, sx(m + s) - sx(m - s), 34, fill, col, 2.5, 6));
    o.push(line(sx(m), y - 28, sx(m), y + 22, col, 4));
    o.push(line(x0, y + 22, x1, y + 22, C.ink, 3));
    for (let k = -3; k <= 3; k++) { const v = m + k * s; o.push(line(sx(v), y + 22, sx(v), y + 30, C.ink, 2)); o.push(tc(sx(v), y + 50, fx(v, 0), { size: 14, fill: C.muted })); }
    o.push(`<polygon points="${sx(mark)},${y - 6} ${sx(mark) - 11},${y - 36} ${sx(mark) + 11},${y - 36}" fill="${C.mustard}" stroke="${C.ink}" stroke-width="2.5"/>`);
    o.push(t(sx(mark) + 16, y - 46, fx(mark, 1) + '  (' + fx((mark - m) / s, 2) + ' sd above the mean)', { size: 15, weight: 700 }));
  });
  const n = note(50, 690, 800, [
    'Raw mark higher on Test A (64 against 62), scaled mark higher on Test B (61.7 against 60).',
    ['A linear transformation keeps each mark’s distance from the mean in standard deviations.', { fill: C.tealDark }],
  ], { head: false });
  o.push(n.svg);
  return svg(W, 690 + n.height + 36, 'Scaling two tests to mean 50 and sd 10', o.join('\n'));
}

export const figures = [
  { name: '01-two-tests-scaled', after: '## Worked example 1: comparing performances on two tests', svg: rows(),
    alt: 'Four number lines. Test A raw marks have mean 56 and standard deviation 8, and Amina’s mark of 64 is 1 standard deviation above the mean. Test A scaled to mean 50 and standard deviation 10 gives her 60. Test B raw marks have mean 48 and standard deviation 12, and her mark of 62 is 1.17 standard deviations above the mean. Test B scaled gives her 61.7. Her scaled mark is higher on Test B.',
    caption: 'After scaling to mean 50 and sd 10, Amina’s 64 on Test A becomes 60 and her 62 on Test B becomes 61.7: she did relatively better on Test B.' },
];
