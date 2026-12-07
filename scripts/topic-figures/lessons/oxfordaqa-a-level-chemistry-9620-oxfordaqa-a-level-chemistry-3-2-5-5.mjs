// Figure for OxfordAQA A-level Chemistry 9620, 3.2.5.5 Variable oxidation states: vanadium colours, step potentials and reduction by zinc.
import { C, t, tc, rect, arrow, circ, finish } from './_oxa-chem-g3-helpers.mjs';
export const slug = 'oxfordaqa-a-level-chemistry-9620-oxfordaqa-a-level-chemistry-3-2-5-5';
function fig() {
  const o = [];
  const st = [['+5', 'VO₂^+^', 'yellow', '#e8d03a'], ['+4', 'VO^2+^', 'blue', '#4f86c6'], ['+3', 'V^3+^', 'green', '#5aa65a'], ['+2', 'V^2+^', 'violet', '#8a5cc0']];
  const es = ['+1.00 V', '+0.34 V', '−0.26 V'];
  st.forEach(([os, ion, name, col], i) => {
    const x = 50 + i * 211.67;
    o.push(rect(x, 120, 150, 204, '#ffffff', C.tealDark, 3, 14));
    o.push(tc(x + 75, 152, `Oxidation state ${os}`, { size: 15, weight: 700, fill: C.tealDark }));
    o.push(circ(x + 75, 215, 36, col, C.ink, 3));
    o.push(tc(x + 75, 284, ion, { size: 24, weight: 700 }));
    o.push(tc(x + 75, 304, name, { size: 15, fill: C.muted }));
    if (i < 3) {
      o.push(arrow(x + 154, 215, x + 207, 215, { w: 3.5 }));
      o.push(tc(x + 181, 192, 'E⦵', { size: 14, weight: 700, fill: C.muted }));
      o.push(tc(x + 181, 250, es[i], { size: 14, weight: 700, fill: C.rust }));
    }
  });
  o.push(rect(50, 344, 800, 190, C.tealLight, C.tealDark, 3, 14));
  o.push(t(70, 376, 'Which reducing agent stops where? Compare E⦵ values', { size: 17, weight: 700, fill: C.tealDark }));
  o.push(t(70, 416, 'Zn²⁺/Zn is −0.76 V, below all three steps: zinc reduces V(V) all the way to V²⁺.', { size: 16 }));
  o.push(t(70, 448, 'Sn²⁺/Sn⁴⁺ is +0.15 V, between +0.34 V and −0.26 V: it reaches V³⁺ and stops.', { size: 16 }));
  o.push(t(70, 490, 'VO₂⁺ + 2H⁺ + e⁻ → VO²⁺ + H₂O', { size: 16 })); o.push(t(470, 490, 'VO²⁺ + 2H⁺ + e⁻ → V³⁺ + H₂O', { size: 16 }));
  o.push(t(70, 520, 'V³⁺ + e⁻ → V²⁺', { size: 16 })); o.push(t(470, 520, 'Zn → Zn²⁺ + 2e⁻', { size: 16 }));
  return finish(o, 534, 'Vanadium: four oxidation states', ['Each circle shows the colour of the ion in solution. A green colour can appear briefly between yellow and blue: it is a mixture of the two.']);
}
export const figures = [{ name: '01-vanadium-oxidation-states', after: '## Vanadium: reduction by zinc', svg: fig(),
  alt: 'Four vanadium ions in order of oxidation state with their colours: +5 VO2+ yellow, +4 VO2+ blue, +3 V3+ green, +2 V2+ violet. Arrows between them carry the standard electrode potentials of each step: +1.00 V, +0.34 V and -0.26 V. Zn2+/Zn at -0.76 V lies below all three so zinc reduces vanadium to V2+; Sn2+/Sn4+ at +0.15 V lies between +0.34 V and -0.26 V so it stops at V3+. Half-equations: VO2+ + 2H+ + e- gives VO2+ + H2O; VO2+ + 2H+ + e- gives V3+ + H2O; V3+ + e- gives V2+; Zn gives Zn2+ + 2e-.',
  caption: 'Vanadium: +5 yellow, +4 blue, +3 green, +2 violet, with the E⦵ of each step. Zinc reduces V(V) to V²⁺; tin(II) stops at V³⁺.' }];
