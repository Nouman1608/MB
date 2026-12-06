// Figure for OxfordAQA A-level Chemistry 9620, 3.3.3.2 Elimination (halogenoalkanes): 2-bromopropane with hydroxide.
import { C, t, tc, rect, finish } from './_oxa-chem-g3-helpers.mjs';
export const slug = 'oxfordaqa-a-level-chemistry-9620-oxfordaqa-a-level-chemistry-3-3-3-2';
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
    ['What it does', ['Lone pair goes to the δ+ carbon (carbon 2)']],
    ['Reaction type', ['Substitution: 2 curly arrows']],
    ['Equation', ['CH₃CHBrCH₃ + OH^−^', '→ CH₃CH(OH)CH₃ + Br^−^'], true],
    ['Organic product', ['Propan-2-ol']],
    ['Favoured by', ['Water as solvent, warm']],
  ]);
  col(o, 460, 'OH^−^ as a base', '#f4e3cf', C.rust, [
    ['What it does', ['Lone pair goes to an H on carbon 1 or 3']],
    ['Reaction type', ['Elimination: 3 curly arrows']],
    ['Equation', ['CH₃CHBrCH₃ + OH^−^', '→ CH₂=CHCH₃ + H₂O + Br^−^'], true],
    ['Organic product', ['Propene']],
    ['Favoured by', ['Ethanol as solvent, hot']],
  ]);
  return finish(o, 630, 'One reagent, two roles', ['Always name the solvent: "aqueous" for substitution, "ethanolic" for elimination. The three elimination arrows: OH^−^ lone pair to an adjacent H; that C–H bond to form the C=C; the C–Br bond to Br.']);
}
export const figures = [{ name: '01-sub-vs-elim', after: '## One ion, two roles', svg: fig(),
  alt: 'Two columns for 2-bromopropane with hydroxide. As a nucleophile, hydroxide donates a lone pair to the delta-plus carbon C2: substitution with 2 curly arrows, giving propan-2-ol, favoured by water as solvent and warm conditions. As a base, hydroxide takes H+ from an adjacent carbon C1 or C3: elimination with 3 curly arrows, giving propene, water and Br-, favoured by ethanol as solvent and hot conditions.',
  caption: 'Hydroxide is both nucleophile (substitution, aqueous) and base (elimination, ethanolic) with 2-bromopropane.' }];
