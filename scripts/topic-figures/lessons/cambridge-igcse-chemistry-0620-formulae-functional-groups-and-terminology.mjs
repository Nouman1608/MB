// Homologous series: general formula, functional group and a check at n = 2 (0620 11.1).
import { C, t, rect, wtext, done } from './_cambridge-igcse-chem-0620-helpers.mjs';
export const slug = 'cambridge-igcse-chemistry-0620-formulae-functional-groups-and-terminology';
function fig() {
  const o = [];
  const cols = [['Series', 50, 170], ['General formula', 220, 210], ['Functional group', 430, 170], ['Check with n = 2', 600, 250]];
  cols.forEach(([h, x, w]) => { o.push(rect(x, 110, w - 6, 40, C.tealDark, C.tealDark, 2, 8)); o.push(t(x + 14, 137, h, { size: 17, weight: 700, fill: '#ffffff' })); });
  const rows = [
    ['alkanes', 'CₙH₂ₙ₊₂', '—', 'C₂H₆ ethane'],
    ['alkenes', 'CₙH₂ₙ', 'C=C', 'C₂H₄ ethene'],
    ['alcohols', 'CₙH₂ₙ₊₁OH', '–OH', 'C₂H₅OH ethanol'],
    ['carboxylic acids', 'CₙH₂ₙ₊₁COOH', '–COOH', 'C₂H₅COOH propanoic acid'],
  ];
  rows.forEach((r, i) => {
    const y = 160 + i * 66;
    o.push(rect(50, y, 800, 58, i % 2 ? '#ffffff' : C.tealLight, C.panelEdge, 2, 8));
    o.push(t(64, y + 37, r[0], { size: 18, weight: 700, fill: C.tealDark }));
    o.push(t(234, y + 37, r[1], { size: 21 }));
    o.push(t(444, y + 37, r[2], { size: 21, weight: 700, fill: C.rust }));
    o.push(t(614, y + 37, r[3], { size: 18 }));
  });
  o.push(rect(50, 440, 390, 112, C.cream, C.olive, 2.5, 12));
  o.push(t(70, 472, 'Carboxylic acid trap', { size: 18, weight: 700, fill: C.olive }));
  wtext(o, 70, 500, 'C₂H₅COOH has 3 carbons in total: n + 1. Methanoic acid is HCOOH (n = 0).', 350, { size: 16 });
  o.push(rect(460, 440, 390, 112, '#ffffff', C.tealDark, 2.5, 12));
  o.push(t(480, 472, 'Spot the series from a formula', { size: 18, weight: 700, fill: C.tealDark }));
  o.push(t(480, 500, 'H = 2C + 2 → alkane (e.g. C₅H₁₂)', { size: 16 }));
  o.push(t(480, 524, 'H = 2C → alkene (e.g. C₅H₁₀)', { size: 16 }));
  return done(o, 580, 'Homologous series and their general formulae');
}
export const figures = [{
  name: '01-general-formulae-and-groups', after: '## Functional groups and homologous series', svg: fig(),
  alt: 'A table of homologous series. Alkanes: CnH2n+2, check C2H6 ethane. Alkenes: CnH2n, functional group C=C, check C2H4 ethene. Alcohols: CnH2n+1OH, functional group –OH, check C2H5OH ethanol. Carboxylic acids: CnH2n+1COOH, functional group –COOH, check C2H5COOH propanoic acid, which has 3 carbons because the total is n plus 1. Hydrogen equals 2C plus 2 for an alkane and 2C for an alkene.',
  caption: 'General formulae and functional groups of the series in 11.1, with the n = 2 check.' }];
