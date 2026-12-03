// Figure for AQA GCSE Chemistry 8462, Reactions of acids: the three salt-forming reactions.
import { C, t, tc, rect, arrow, card, lines, finish } from './_aqa-gcse-chem-8462-helpers.mjs';
export const slug = 'aqa-gcse-chemistry-8462-reactions-of-acids';
function fig() {
  const o = []; const x0 = 50, y = 104, rh = 84, gap = 18;
  const rows = [
    ['Acid + metal', 'salt + hydrogen', C.tealLight, C.tealDark],
    ['Acid + alkali or base', 'salt + water', C.cream, C.olive],
    ['Acid + metal carbonate', 'salt + water + carbon dioxide', '#dfe9f6', C.blue],
  ];
  rows.forEach(([a, b, fill, edge], i) => {
    const yy = y + i * (rh + gap);
    o.push(rect(x0, yy, 340, rh, fill, edge, 3, 14)); o.push(tc(x0 + 170, yy + 50, a, { size: 21, weight: 700, fill: edge }));
    o.push(arrow(x0 + 350, yy + rh / 2, x0 + 420, yy + rh / 2, { w: 4 }));
    o.push(rect(x0 + 430, yy, 370, rh, '#ffffff', edge, 3, 14)); o.push(tc(x0 + 615, yy + 50, b, { size: 21, weight: 700 }));
  });
  const yb = y + 3 * (rh + gap) + 6;
  o.push(t(x0, yb + 20, 'Salt name = positive ion of the alkali, base or carbonate + the acid used', { size: 17, weight: 700 }));
  [['Hydrochloric acid, HCl', 'chloride', 'magnesium chloride, MgCl₂'], ['Sulfuric acid, H₂SO₄', 'sulfate', 'zinc sulfate, ZnSO₄'], ['Nitric acid, HNO₃', 'nitrate', 'calcium nitrate, Ca(NO₃)₂']].forEach(([acid, fam, ex], i) => {
    const x = x0 + i * 270;
    o.push(rect(x, yb + 40, 260, 110, '#ffffff', C.panelEdge, 2.5, 12));
    o.push(t(x + 14, yb + 70, acid, { size: 16, weight: 700, fill: C.tealDark }));
    o.push(t(x + 14, yb + 98, 'gives a ' + fam, { size: 16 }));
    o.push(t(x + 14, yb + 126, 'e.g. ' + ex, { size: 15, fill: C.muted }));
  });
  return finish(o, yb + 150, 'Reactions of acids', ['Neutralisation: H⁺(aq) + OH⁻(aq) → H₂O(l). Test for hydrogen: lit splint, squeaky pop. Test for carbon dioxide: limewater turns milky.']);
}
export const figures = [{
  name: '01-acid-reactions-salts', after: '## 4.4.2.2 Neutralisation and salt production', svg: fig(),
  alt: 'Three acid reactions. Acid plus metal gives salt plus hydrogen. Acid plus alkali or base gives salt plus water. Acid plus metal carbonate gives salt plus water plus carbon dioxide. The salt name is the positive ion of the alkali, base or carbonate plus the acid used: hydrochloric acid, HCl, gives a chloride such as magnesium chloride, MgCl2; sulfuric acid, H2SO4, gives a sulfate such as zinc sulfate, ZnSO4; nitric acid, HNO3, gives a nitrate such as calcium nitrate, Ca(NO3)2.',
  caption: 'Acids make salts: with metals, bases and carbonates; the acid decides the salt family.' }];
