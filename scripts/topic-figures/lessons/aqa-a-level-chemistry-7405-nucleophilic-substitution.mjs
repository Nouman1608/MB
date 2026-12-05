// Figure for AQA A-level Chemistry 7405, Nucleophilic substitution: C-X bond enthalpy and relative rate.
import { C, t, tc, rect, arrow, finish } from './_aqa-chem-helpers.mjs';
export const slug = 'aqa-a-level-chemistry-7405-nucleophilic-substitution';
function fig() {
  const o = [];
  o.push(rect(50, 110, 800, 380, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(70, 146, 'Mean bond enthalpy / kJ mol⁻¹ (approx.) and relative rate', { size: 20, weight: 700, fill: C.tealDark }));
  const rows = [['C–F', 467, 'Extremely slow', C.rockDark], ['C–Cl', 346, 'Slowest of the three', C.rust], ['C–Br', 290, 'Intermediate', C.mustard], ['C–I', 228, 'Fastest', C.tealDark]];
  rows.forEach(([n, v, r, col], i) => {
    const y = 190 + i * 66, w = Math.round(v * 0.78);
    o.push(tc(110, y + 36, n, { size: 24, weight: 700 }));
    o.push(rect(160, y, w, 54, col, C.ink, 2.5, 6));
    o.push(t(160 + w - 12, y + 36, String(v), { size: 24, weight: 700, fill: '#ffffff', anchor: 'end' }));
    o.push(t(160 + w + 16, y + 36, r, { size: 20, weight: 700 }));
  });
  o.push(t(70, 478, 'Carbon–halogen bonds in order of decreasing bond enthalpy, top to bottom', { size: 15, fill: C.muted }));
  return finish(o, 490, 'Bond enthalpy sets the rate', ['Rate order: iodoalkane > bromoalkane > chloroalkane. The C–X bond must break, and C–I is the weakest, so it has the lowest activation energy. Do not explain the trend with polarity.']);
}
export const figures = [{ name: '01-bond-enthalpy-rate', after: '## Why the carbon–halogen bond enthalpy controls the rate', svg: fig(),
  alt: 'Horizontal bars of mean bond enthalpy in kJ per mol: C-F 467, extremely slow; C-Cl 346, slowest of the three; C-Br 290, intermediate; C-I 228, fastest. The weakest bond, C-I, reacts fastest, so the rate order is iodoalkane, bromoalkane, chloroalkane.',
  caption: 'Nucleophilic substitution: the weaker the carbon–halogen bond, the faster the reaction (C–I fastest).' }];
