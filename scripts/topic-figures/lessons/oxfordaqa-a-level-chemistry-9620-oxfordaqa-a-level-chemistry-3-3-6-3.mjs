// Figure for OxfordAQA A-level Chemistry 9620 3.3.6.3: infrared absorption ranges from the data booklet.
import { C, t, tc, finish, pnl, line, rect, arrow } from './_oxa-chem-g4-helpers.mjs';
export const slug = 'oxfordaqa-a-level-chemistry-9620-oxfordaqa-a-level-chemistry-3-3-6-3';
function fig() {
  const o = []; pnl(o, 110, 450, 'Infrared absorption ranges (data booklet)', 50, 800);
  const X = (w) => 90 + ((4000 - w) / 3500) * 740, top = 170, bot = 460;
  o.push(rect(X(1500), top - 34, X(500) - X(1500), bot - top + 34, '#f1f4e6', 'none', 0, 6));
  o.push(tc((X(1500) + X(500)) / 2, 166, 'fingerprint region', { size: 14.5, weight: 700, fill: C.olive }));
  o.push(tc((X(1500) + X(500)) / 2, 184, '(below about 1500)', { size: 13.5, fill: C.olive }));
  const rows = [
    ['O–H alcohol', 3230, 3550, 'broad', 'r'], ['N–H', 3300, 3500, 'medium', 'r'], ['C–H', 2850, 3300, 'almost always', 'r'],
    ['O–H acid', 2500, 3000, 'very broad', 'r'], ['C≡N', 2220, 2260, 'sharp', 'r'], ['C=O', 1680, 1750, 'strong, sharp', 'l'],
    ['C=C', 1620, 1680, 'medium/weak', 'l'], ['C–O', 1000, 1300, 'fingerprint region', 'r'],
  ];
  rows.forEach(([b, lo, hi, d, side], i) => {
    const y = 205 + i * 31, x1 = X(hi), x2 = X(lo);
    o.push(rect(x1, y, Math.max(x2 - x1, 6), 20, '#b5d3cf', C.tealDark, 2, 4));
    const l1 = `${b}  ${lo}–${hi}`, ax = side === 'r' ? x2 + 10 : x1 - 10, an = side === 'r' ? 'start' : 'end';
    o.push(t(ax, y + 9, l1, { size: 13, weight: 700, anchor: an })); o.push(t(ax, y + 22, d, { size: 12, anchor: an, fill: C.muted }));
  });
  o.push(line(X(4000), bot, X(500), bot, C.ink, 3));
  [4000, 3500, 3000, 2500, 2000, 1500, 1000, 500].forEach((w) => { o.push(line(X(w), bot, X(w), bot + 7, C.ink, 2)); o.push(tc(X(w), bot + 28, String(w), { size: 14, fill: C.muted })); });
  o.push(tc(450, bot + 52, 'wavenumber / cm^−1^ (decreasing to the right)', { size: 15, weight: 700 }));
  return finish(o, 580, 'Which bond absorbs where', ['A broad O–H band with no C=O suggests an alcohol; C=O with no O–H suggests an aldehyde or ketone; a very broad O–H plus C=O suggests a carboxylic acid. Use presence and absence of bands together.']);
}
export const figures = [{ name: '01-ir-ranges', after: '## Reading the spectrum', svg: fig(),
  alt: 'Chart of infrared absorption ranges in cm-1 from 4000 on the left to 500 on the right. O-H alcohol 3230 to 3550 broad; N-H 3300 to 3500 medium; C-H 2850 to 3300 almost always seen; O-H acid 2500 to 3000 very broad; C triple bond N 2220 to 2260 sharp; C=O 1680 to 1750 strong and sharp; C=C 1620 to 1680 medium or weak; C-O 1000 to 1300 in the fingerprint region, which is shaded below about 1500.',
  caption: 'Infrared absorption ranges for the bonds in the data booklet; the fingerprint region lies below about 1500 cm⁻¹.' }];
