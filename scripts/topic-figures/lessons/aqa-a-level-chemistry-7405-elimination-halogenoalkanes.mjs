// Figure for AQA A-level Chemistry 7405, Elimination of halogenoalkanes: two roles of hydroxide with 2-bromopropane.
import { C, t, tc, rect, arrow, finish, node } from './_aqa-chem-c01-helpers.mjs';
export const slug = 'aqa-a-level-chemistry-7405-elimination-halogenoalkanes';
function col(o, x, head, fill, edge, rows) {
  o.push(rect(x, 170, 370, 440, fill, edge, 3, 14));
  o.push(tc(x + 185, 206, head, { size: 20, weight: 700, fill: edge }));
  let y = 240;
  rows.forEach(([k, v, bold]) => {
    o.push(t(x + 20, y, k, { size: 15, weight: 700, fill: C.muted }));
    v.forEach((l, i) => o.push(t(x + 20, y + 26 + i * 24, l, { size: bold ? 17 : 16, weight: bold ? 700 : 400 })));
    y += 26 + v.length * 24 + 18;
  });
}
function fig() {
  const o = [];
  o.push(rect(50, 110, 800, 520, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(tc(450, 146, '2-bromopropane, CH₃CHBrCH₃, with hydroxide: both reactions happen together', { size: 18, weight: 700, fill: C.tealDark }));
  col(o, 70, 'OH^−^ as a nucleophile', '#dce9e7', C.tealDark, [
    ['What it does', ['Donates a lone pair to the δ+ carbon']],
    ['Reaction type', ['Substitution']],
    ['Equation', ['CH₃CHBrCH₃ + OH^−^', '→ CH₃CH(OH)CH₃ + Br^−^'], true],
    ['Products', ['Propan-2-ol and Br^−^']],
    ['Conditions', ['Aqueous KOH or NaOH,', 'warm or heat under reflux']],
  ]);
  col(o, 460, 'OH^−^ as a base', '#f4e3cf', C.rust, [
    ['What it does', ['Takes H^+^ from an adjacent carbon']],
    ['Reaction type', ['Elimination']],
    ['Equation', ['CH₃CHBrCH₃ + OH^−^', '→ CH₃CH=CH₂ + H₂O + Br^−^'], true],
    ['Products', ['Propene, H₂O and Br^−^']],
    ['Conditions', ['KOH in ethanol,', 'heat under reflux']],
  ]);
  return finish(o, 630, 'One reagent, two roles', ['Both reactions occur together, so a mixture of products forms. Always name the solvent and the heating method. Bromine water decolourises (orange to colourless) with the alkene but is unchanged by the alcohol.']);
}
export const figures = [{ name: '01-substitution-vs-elimination', after: '## Two roles for one reagent', svg: fig(),
  alt: 'Two columns for 2-bromopropane with hydroxide. As a nucleophile, hydroxide donates a lone pair to the delta-plus carbon: substitution, giving propan-2-ol and Br-, with aqueous KOH or NaOH warm or under reflux. As a base, hydroxide takes H+ from an adjacent carbon: elimination, giving propene, water and Br-, with KOH in ethanol heated under reflux.',
  caption: 'Hydroxide is both nucleophile (substitution, aqueous) and base (elimination, ethanolic) with 2-bromopropane.' }];
