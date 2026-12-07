// Figure for OxfordAQA A-level Chemistry 9620 3.3.6.1: test tube tests for functional groups, with colour swatches.
import { C, t, tc, finish, pnl, rect, circ, arrow } from './_oxa-chem-g4-helpers.mjs';
export const slug = 'oxfordaqa-a-level-chemistry-9620-oxfordaqa-a-level-chemistry-3-3-6-1';
const COL = { orange: '#e8912d', none: '#ffffff', green: '#4c9a4c', blue: '#3f7fd0', red: '#b5301e', silver: '#c3c8cc', white: '#ffffff' };
function fig() {
  const o = [];
  const X = [55, 215, 410, 700];
  o.push(rect(40, 110, 820, 44, C.tealDark, C.tealDark, 2, 10));
  ['Group', 'Reagent and method', 'Positive result', 'Negative result'].forEach((h, i) => o.push(t(X[i] + 8, 139, h, { size: 16, weight: 700, fill: '#ffffff' })));
  const rows = [
    ['C=C (alkene)', ['bromine water,', 'shake'], ['orange', 'none'], 'orange → colourless', 'stays orange'],
    ['Primary or secondary alcohol', ['acidified K₂Cr₂O₇,', 'warm (water bath)'], ['orange', 'green'], 'orange → green', 'stays orange'],
    ['Aldehyde', ['Fehling\'s solution,', 'warm'], ['blue', 'red'], 'blue → red precipitate', 'stays blue'],
    ['Aldehyde', ['Tollens\' reagent,', 'warm'], ['none', 'silver'], 'silver mirror', 'no silver mirror'],
    ['Carboxylic acid', ['Na₂CO₃ (or NaHCO₃)', 'solution'], null, 'effervescence; CO₂ turns limewater milky', 'no fizzing'],
  ];
  let y = 162;
  rows.forEach((r, k) => {
    const h = 88; o.push(rect(40, y, 820, h, k % 2 ? '#ffffff' : C.tealLight, C.panelEdge, 2, 8));
    const g = r[0].length > 18 ? ['Primary or', 'secondary alcohol'] : [r[0]];
    g.forEach((s, i) => o.push(t(X[0] + 8, y + (g.length > 1 ? 38 : 50) + i * 20, s, { size: 16, weight: 700, fill: C.tealDark })));
    r[1].forEach((s, i) => o.push(t(X[1] + 8, y + 38 + i * 20, s, { size: 15.5 })));
    if (r[2]) {
      o.push(circ(X[2] + 20, y + 44, 13, COL[r[2][0]], C.ink, 2.5)); o.push(arrow(X[2] + 38, y + 44, X[2] + 58, y + 44, { w: 3 }));
      o.push(circ(X[2] + 78, y + 44, 13, COL[r[2][1]], C.ink, 2.5));
      o.push(t(X[2] + 102, y + 50, r[3], { size: 14.5, weight: 700 }));
    } else {
      o.push(t(X[2] + 8, y + 38, 'effervescence;', { size: 15, weight: 700 })); o.push(t(X[2] + 8, y + 58, 'CO₂ turns limewater milky', { size: 15, weight: 700 }));
    }
    o.push(t(X[3] + 8, y + 50, r[4], { size: 15 }));
    y += h + 4;
  });
  return finish(o, 650, 'Test tube tests for functional groups', ['Test order: sodium carbonate (acid), Fehling\'s or Tollens\' (aldehyde), bromine water (alkene), then acidified dichromate(VI) (primary or secondary alcohol, now that aldehydes are excluded). Warm in a water bath, never a naked flame.']);
}
export const figures = [{ name: '01-test-tube-tests', after: '## The four groups and their tests', svg: fig(),
  alt: 'Table of test tube tests. Bromine water: alkene turns orange to colourless, otherwise stays orange. Acidified potassium dichromate warmed in a water bath: primary or secondary alcohol turns orange to green, otherwise stays orange. Fehling solution warmed: aldehyde turns blue to a red precipitate, otherwise stays blue. Tollens reagent warmed: aldehyde gives a silver mirror, otherwise no mirror. Sodium carbonate solution: carboxylic acid gives effervescence of CO2 that turns limewater milky, otherwise no fizzing.',
  caption: 'Positive and negative results of the five test tube tests, with the colour changes shown as swatches.' }];
