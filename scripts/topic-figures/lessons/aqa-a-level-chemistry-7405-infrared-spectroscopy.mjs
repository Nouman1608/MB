// Figure for AQA A-level Chemistry 7405, Infrared spectroscopy: characteristic absorption ranges on a wavenumber axis (ranges from the notes).
import { C, t, tc, rect, line, finish } from './_aqa-chem-c03-helpers.mjs';
export const slug = 'aqa-a-level-chemistry-7405-infrared-spectroscopy';
function fig() {
  const o = [];
  const xL = 300, xR = 820, X = (w) => xL + (4000 - w) * (xR - xL) / 3500; // 4000 at left, 500 at right
  const rows = [['O–H alcohol', 3230, 3550, 'broad', C.rust], ['N–H', 3300, 3500, 'medium', C.blue], ['C–H', 2850, 3100, 'sharp, strong', C.tealDark], ['O–H carboxylic acid', 2500, 3000, 'very broad', C.rust],
    ['C≡N', 2220, 2260, 'sharp', C.olive], ['C=O', 1680, 1750, 'strong, sharp', C.tealDark], ['C=C', 1620, 1680, 'weak to medium', C.blue], ['C–O', 1000, 1300, 'strong', C.olive]];
  const top = 150, rh = 46;
  o.push(rect(50, 110, 800, 70 + rows.length * rh + 100, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(rect(X(1500), top - 10, X(500) - X(1500), rows.length * rh + 14, '#ece7d3', '#ece7d3', 0, 6));
  ['Fingerprint','region','(below about','1500)'].forEach((l, i) => o.push(tc((X(1500) + X(500)) / 2, top + 14 + i * 20, l, { size: 14, weight: 700, fill: C.olive })));
  rows.forEach((r, i) => {
    const y = top + i * rh;
    o.push(t(70, y + 24, r[0], { size: 16.5, weight: 700 }));
    o.push(rect(X(r[2]), y + 4, X(r[1]) - X(r[2]), 26, r[4], r[4], 1, 5));
    o.push(t(X(r[2]) - 10, y + 24, `${r[1]} to ${r[2]}, ${r[3]}`, { size: 14, fill: C.ink, anchor: 'end' }));
  });
  const ay = top + rows.length * rh + 40;
  o.push(line(xL, ay, xR, ay, C.ink, 2.5));
  [4000, 3500, 3000, 2500, 2000, 1500, 1000, 500].forEach((w) => { o.push(line(X(w), ay - 5, X(w), ay + 5, C.ink, 2)); o.push(tc(X(w), ay + 26, String(w), { size: 14 })); });
  o.push(tc((xL + xR) / 2, ay + 50, 'Wavenumber / cm^−1^', { size: 16, weight: 700 }));
  return finish(o, ay + 90, 'Infrared absorption ranges', ['Approximate ranges; use the Data Booklet in the exam. Each bond absorbs at its own characteristic wavenumber, so the spectrum shows troughs where radiation is absorbed.']);
}
export const figures = [{ name: '01-absorption-ranges', after: '## Typical absorption ranges', svg: fig(),
  alt: 'Bars on a wavenumber axis from 4000 down to 500 per centimetre showing approximate infrared absorption ranges: O-H alcohol 3230 to 3550 broad, N-H 3300 to 3500 medium, C-H 2850 to 3100 sharp and strong, O-H carboxylic acid 2500 to 3000 very broad, C triple bond N 2220 to 2260 sharp, C=O 1680 to 1750 strong and sharp, C=C 1620 to 1680 weak to medium, C-O 1000 to 1300 strong. The region below about 1500 is shaded as the fingerprint region.',
  caption: 'Approximate infrared absorption ranges (cm⁻¹), with the fingerprint region below about 1500 cm⁻¹ shaded.' }];
