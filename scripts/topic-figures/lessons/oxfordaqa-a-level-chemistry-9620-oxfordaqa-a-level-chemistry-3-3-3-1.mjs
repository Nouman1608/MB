// Figure for OxfordAQA A-level Chemistry 9620, 3.3.3.1 Nucleophilic substitution: C-X bond enthalpy and rate.
import { C, t, tc, rect, finish } from './_oxa-chem-g3-helpers.mjs';
export const slug = 'oxfordaqa-a-level-chemistry-9620-oxfordaqa-a-level-chemistry-3-3-3-1';
function fig() {
  const o = [];
  o.push(rect(50, 110, 800, 380, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(70, 146, 'Mean bond enthalpy / kJ mol⁻¹ (one data set) and rate of substitution', { size: 20, weight: 700, fill: C.tealDark }));
  const rows = [['C–F', 467, 'Slowest', C.rockDark], ['C–Cl', 346, 'Slow', C.rust], ['C–Br', 290, 'Faster', C.mustard], ['C–I', 228, 'Fastest', C.tealDark]];
  rows.forEach(([n, v, r, col], i) => {
    const y = 190 + i * 66, w = Math.round(v * 0.78);
    o.push(tc(110, y + 36, n, { size: 24, weight: 700 }));
    o.push(rect(160, y, w, 54, col, C.ink, 2.5, 6));
    o.push(t(160 + w - 12, y + 36, String(v), { size: 24, weight: 700, fill: '#ffffff', anchor: 'end' }));
    o.push(t(160 + w + 16, y + 36, r, { size: 20, weight: 700 }));
  });
  o.push(t(70, 478, 'Carbon–halogen bonds in order of decreasing bond enthalpy, top to bottom', { size: 15, fill: C.muted }));
  return finish(o, 490, 'Bond enthalpy sets the rate', ['Down the group the C–X bond is longer and weaker, so less energy is needed to break it, the activation energy is lower and more collisions are successful. C–I is the least polar C–X bond, so polarity is not the controlling factor.']);
}
export const figures = [{ name: '01-bond-enthalpy', after: '## Bond enthalpy decides the rate', svg: fig(),
  alt: 'Horizontal bars of mean bond enthalpy in kilojoules per mole: C-F 467, slowest; C-Cl 346, slow; C-Br 290, faster; C-I 228, fastest. The weakest bond, C-I, reacts fastest, because less energy is needed to break it so the activation energy is lower. C-I is the least polar C-X bond, so polarity is not the controlling factor.',
  caption: 'Nucleophilic substitution: the weaker the carbon–halogen bond, the faster the reaction (C–I fastest).' }];
