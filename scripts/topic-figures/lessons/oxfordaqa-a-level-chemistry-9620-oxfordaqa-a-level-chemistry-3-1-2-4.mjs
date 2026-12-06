// OxfordAQA A-level Chemistry 9620 3.1.2.4 Empirical and molecular formula: combustion analysis table (notes example).
import { C, t, tc, rect, finish } from './_oxa-chem-g1-helpers.mjs';
export const slug = 'oxfordaqa-a-level-chemistry-9620-oxfordaqa-a-level-chemistry-3-1-2-4';
function fig() {
  const o = [];
  o.push(rect(50, 110, 800, 62, C.cream, C.olive, 3, 12));
  o.push(tc(450, 138, '0.440 g of a compound burns completely', { size: 18, weight: 700 }));
  o.push(tc(450, 162, 'giving 0.880 g CO₂ and 0.360 g H₂O', { size: 18 }));
  const cols = [50, 180, 470, 640];
  const hd = ['Element', 'Moles from the data', 'Mass in sample', 'Ratio'];
  o.push(rect(50, 196, 800, 44, C.tealDark, C.tealDark, 2, 8));
  hd.forEach((h, i) => o.push(t(cols[i] + 14, 225, h, { size: 17, weight: 700, fill: '#ffffff' })));
  const rows = [['C', 'n(C) = n(CO₂) = 0.880 ÷ 44.0 = 0.0200', '0.240 g', '2'], ['H', 'n(H) = 2 × 0.360 ÷ 18.0 = 0.0400', '0.0400 g', '4'], ['O', 'by difference: 0.440 − 0.240 − 0.0400 = 0.160 g; ÷ 16.0 = 0.0100', '0.160 g', '1']];
  rows.forEach((r, i) => {
    const y = 248 + i * 76;
    o.push(rect(50, y, 800, 68, i % 2 ? '#ffffff' : C.tealLight, C.panelEdge, 2, 8));
    o.push(t(cols[0] + 14, y + 42, r[0], { size: 24, weight: 700, fill: C.tealDark }));
    const words = r[1].split(' by difference: ');
    if (i === 2) { o.push(t(cols[1] + 14, y + 30, 'O = total − mass of C − mass of H', { size: 15 })); o.push(t(cols[1] + 14, y + 54, '0.440 − 0.240 − 0.0400 = 0.160 g', { size: 15 })); }
    else o.push(t(cols[1] + 14, y + 40, r[1], { size: 15 }));
    o.push(t(cols[2] + 14, y + 42, r[2], { size: 17 }));
    o.push(t(cols[3] + 14, y + 42, r[3], { size: 24, weight: 700, fill: C.rust }));
  });
  o.push(tc(450, 505, 'n(O) = 0.160 ÷ 16.0 = 0.0100 mol. Mole ratio C : H : O = 2 : 4 : 1', { size: 17 }));
  o.push(tc(450, 540, 'Empirical formula C₂H₄O', { size: 24, weight: 700, fill: C.rust }));
  return finish(o, 556, 'Combustion analysis to an empirical formula', ['Complete combustion turns all C into CO₂ and all H into H₂O. Divide the moles by the smallest (0.0100) to get the ratio.']);
}
export const figures = [{ name: '01-combustion-analysis', after: '## The method', svg: fig(),
  alt: 'Worked table for 0.440 g of a compound burned to give 0.880 g CO2 and 0.360 g H2O. Carbon: n equals 0.880 divided by 44.0, which is 0.0200 mol, mass 0.240 g. Hydrogen: n equals 2 times 0.360 divided by 18.0, which is 0.0400 mol, mass 0.0400 g. Oxygen by difference is 0.160 g, 0.0100 mol. The ratio C to H to O is 2 to 4 to 1, so the empirical formula is C2H4O.',
  caption: 'Combustion analysis: 0.0200 mol C, 0.0400 mol H and 0.0100 mol O give the empirical formula C₂H₄O.' }];
