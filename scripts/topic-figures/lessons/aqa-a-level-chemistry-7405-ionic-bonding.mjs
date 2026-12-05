// Figure for AQA A-level Chemistry 7405, Ionic bonding: writing a formula by balancing charge (examples from the notes).
import { C, t, tc, rect, line, finish } from './_aqa-chem-c03-helpers.mjs';
export const slug = 'aqa-a-level-chemistry-7405-ionic-bonding';
function fig() {
  const o = [];
  const rows = [
    ['Calcium nitrate', '1 × Ca^2+^', '+2', '2 × NO₃^−^', '−2', 'Ca(NO₃)₂'],
    ['Aluminium hydroxide', '1 × Al^3+^', '+3', '3 × OH^−^', '−3', 'Al(OH)₃'],
    ['Ammonium sulfate', '2 × NH₄^+^', '+2', '1 × SO₄^2−^', '−2', '(NH₄)₂SO₄'],
    ['Sodium carbonate', '2 × Na^+^', '+2', '1 × CO₃^2−^', '−2', 'Na₂CO₃'],
    ['Magnesium nitride', '3 × Mg^2+^', '+6', '2 × N^3−^', '−6', 'Mg₃N₂'],
  ];
  const cols = [50, 260, 450, 640];
  o.push(rect(50, 110, 800, 56, C.tealDark, C.tealDark, 2, 12));
  [['Compound', 70], ['Positive ions', 285], ['Negative ions', 475], ['Formula', 690]].forEach(([s, x]) => o.push(t(x, 146, s, { size: 18, weight: 700, fill: '#ffffff' })));
  rows.forEach((r, i) => {
    const y = 176 + i * 78;
    o.push(rect(50, y, 800, 68, i % 2 ? '#ffffff' : C.tealLight, C.panelEdge, 2, 10));
    o.push(t(70, y + 40, r[0], { size: 17, weight: 700, fill: C.tealDark }));
    o.push(t(285, y + 30, r[1], { size: 20, weight: 700, fill: C.rust })); o.push(t(285, y + 54, 'total ' + r[2], { size: 15, fill: C.muted }));
    o.push(t(475, y + 30, r[3], { size: 20, weight: 700, fill: C.blue })); o.push(t(475, y + 54, 'total ' + r[4], { size: 15, fill: C.muted }));
    o.push(t(690, y + 42, r[5], { size: 23, weight: 700 }));
  });
  return finish(o, 570, 'Writing ionic formulae: charges must cancel', ['Find the smallest numbers of each ion that make the total positive charge equal the total negative charge. Brackets go round a compound ion only when more than one is needed.']);
}
export const figures = [{ name: '01-balancing-charge', after: '## Constructing a formula', svg: fig(),
  alt: 'Table showing how charges cancel in ionic formulae. Calcium nitrate: one Ca2+ (+2) and two NO3- (-2) give Ca(NO3)2. Aluminium hydroxide: one Al3+ and three OH- give Al(OH)3. Ammonium sulfate: two NH4+ and one SO4 2- give (NH4)2SO4. Sodium carbonate: two Na+ and one CO3 2- give Na2CO3. Magnesium nitride: three Mg2+ (+6) and two N3- (-6) give Mg3N2.',
  caption: 'Balancing charge to write formulae: Ca(NO₃)₂, Al(OH)₃, (NH₄)₂SO₄, Na₂CO₃ and Mg₃N₂.' }];
