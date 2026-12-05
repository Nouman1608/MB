// Figure for AQA A-level Chemistry 7405, Variable oxidation states: vanadium colours and reduction by zinc.
import { C, t, tc, rect, arrow, circ, finish } from './_aqa-chem-c04-helpers.mjs';
export const slug = 'aqa-a-level-chemistry-7405-variable-oxidation-states';
function fig() {
  const o = [];
  const st = [['+5', 'VO₂^+^', 'Yellow', '#e8d03a'], ['+4', 'VO^2+^', 'Blue', '#4f86c6'], ['+3', 'V^3+^', 'Green', '#5aa65a'], ['+2', 'V^2+^', 'Violet', '#8a5cc0']];
  st.forEach(([os, ion, name, col], i) => {
    const x = 50 + i * 211.67;
    o.push(rect(x, 120, 165, 204, '#ffffff', C.tealDark, 3, 14));
    o.push(tc(x + 82, 152, `Oxidation state ${os}`, { size: 16, weight: 700, fill: C.tealDark }));
    o.push(circ(x + 82, 215, 36, col, C.ink, 3));
    o.push(tc(x + 82, 284, ion, { size: 24, weight: 700 }));
    o.push(tc(x + 82, 304, name, { size: 15, fill: C.muted }));
    if (i < 3) o.push(arrow(x + 169, 215, x + 207, 215, { w: 3.5 }));
  });
  o.push(rect(50, 344, 800, 150, C.tealLight, C.tealDark, 3, 14));
  o.push(t(70, 376, 'Zinc (E = −0.76 V) reduces vanadium in acid, step by step, all the way to V(II)', { size: 17, weight: 700, fill: C.tealDark }));
  const eqs = ['VO₂^+^ + 2H^+^ + e^−^ → VO^2+^ + H₂O', 'VO^2+^ + 2H^+^ + e^−^ → V^3+^ + H₂O', 'V^3+^ + e^−^ → V^2+^', 'Zn → Zn^2+^ + 2e^−^'];
  eqs.forEach((e, i) => o.push(t(70 + (i % 2) * 400, 416 + Math.floor(i / 2) * 38, e, { size: 18 })));
  return finish(o, 494, 'Vanadium: four oxidation states', ['Each circle shows the colour of the ion in solution. The 4s and 3d electrons are close in energy, so transition metals can lose different numbers of electrons.']);
}
export const figures = [{
  name: '01-vanadium-oxidation-states', after: '## Vanadium: four oxidation states', svg: fig(),
  alt: 'Four vanadium ions in order of oxidation state with their colours: +5 VO2+ yellow, +4 VO2+ blue, +3 V3+ green, +2 V2+ violet. Below, the half-equations VO2+ + 2H+ + e- gives VO2+ + H2O; VO2+ + 2H+ + e- gives V3+ + H2O; V3+ + e- gives V2+; and Zn gives Zn2+ + 2e-. Zinc, E = -0.76 V, reduces vanadium(V) all the way to vanadium(II).',
  caption: 'Vanadium: +5 yellow, +4 blue, +3 green, +2 violet. Zinc reduces V(V) step by step to V(II).' }];
