// Figure for Cambridge A Level Chemistry 9701, Electrolysis: product rules for aqueous solutions (notes).
import { C, t, tc, bx, finish, rect } from './_cam-chem-helpers.mjs';
export const slug = 'cambridge-a-level-chemistry-9701-a-electrolysis';
function side(o, x, head, sub, rows, fill, edge) {
  o.push(rect(x, 110, 390, 400, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(tc(x + 195, 148, head, { size: 21, weight: 700, fill: edge }));
  o.push(tc(x + 195, 174, sub, { size: 15, fill: C.muted }));
  rows.forEach((r, i) => {
    const y = 196 + i * 100;
    bx(o, x + 20, y, 350, 84, r, { size: 16, fill, edge });
  });
}
function fig() {
  const o = [];
  side(o, 50, 'Cathode (negative): reduction', 'the more positive E⦵ is reduced', [
    ['Ag⁺ (+0.80 V), Cu²⁺ (+0.34 V)', 'the metal is deposited'],
    ['Na⁺, K⁺, Mg²⁺, Al³⁺ (very negative E⦵)', 'hydrogen from water'],
  ], '#d9e4f3', C.blue);
  side(o, 460, 'Anode (positive, inert): oxidation', 'the less positive E⦵ is oxidised; O₂/H₂O is +1.23 V', [
    ['I⁻ (+0.54 V), Br⁻ (+1.07 V)', 'halogen, even when dilute'],
    ['Cl⁻ (+1.36 V)', 'chlorine if concentrated', 'oxygen if dilute'],
    ['SO₄²⁻, NO₃⁻', 'oxygen from water'],
  ].slice(0, 3), '#f6dccc', C.rust);
  return finish(o, 520, 'Electrolysis of aqueous solutions', ['Molten binary compound: metal at the cathode, non-metal at the anode. With an active copper anode: Cu → Cu²⁺ + 2e⁻ and no gas.']);
}
export const figures = [{ name: '01-aqueous-products', after: '## Predicting the products: a three-step method', svg: fig(),
  alt: 'Two panels. Cathode: Ag+ (+0.80 V) and Cu2+ (+0.34 V) give the metal; Na+, K+, Mg2+ and Al3+ give hydrogen from water. Inert anode: I- (+0.54 V) and Br- (+1.07 V) give a halogen even when dilute; Cl- (+1.36 V) gives chlorine if concentrated and oxygen if dilute; SO4 2- and NO3- give oxygen from water. O2/H2O is +1.23 V.',
  caption: 'Products at inert electrodes from aqueous solutions: compare E⦵ values, and allow for concentration with chloride.' }];
