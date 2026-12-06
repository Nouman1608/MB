// Figure for Cambridge A Level Chemistry 9701, Enthalpies of solution and hydration: CaCl2 cycle (values from the notes).
import { C, t, tc, arrow, finish, lvl, dline } from './_cam-chem-helpers.mjs';
export const slug = 'cambridge-a-level-chemistry-9701-a-enthalpies-of-solution-and-hydration';
function fig() {
  const o = [];
  const k = 320 / 2378, Y = (E) => Math.round(150 - E * k);
  lvl(o, 160, 740, Y(0), C.tealDark);
  o.push(tc(450, Y(0) - 16, 'Ca²⁺(g) + 2Cl⁻(g)', { size: 20, weight: 700 }));
  lvl(o, 70, 300, Y(-2258), C.tealDark); lvl(o, 590, 830, Y(-2378), C.tealDark);
  o.push(tc(185, Y(-2258) - 16, 'CaCl₂(s)', { size: 20, weight: 700 }));
  o.push(tc(710, Y(-2378) + 34, 'Ca²⁺(aq) + 2Cl⁻(aq)', { size: 20, weight: 700 }));
  o.push(arrow(185, Y(0) + 6, 185, Y(-2258) - 40, { color: C.blue, marker: 'ah', w: 3.5 }));
  o.push(t(200, 290, 'ΔH~latt~ = −2258', { size: 19, weight: 700, fill: C.blue }));
  o.push(arrow(710, Y(0) + 6, 710, Y(-2378) - 6, { color: C.blue, marker: 'ah', w: 3.5 }));
  o.push(t(696, 270, 'ΔH~hyd~ (total)', { size: 18, weight: 700, fill: C.blue, anchor: 'end' }));
  o.push(t(696, 294, '−1650 + 2(−364)', { size: 18, fill: C.blue, anchor: 'end' }));
  o.push(t(696, 318, '= −2378', { size: 18, weight: 700, fill: C.blue, anchor: 'end' }));
  o.push(arrow(306, Y(-2258) + 2, 584, Y(-2378) - 2, { color: C.rust, marker: 'ahR', w: 3.5 }));
  o.push(tc(445, Y(-2258) + 38, 'ΔH~sol~ = −120', { size: 19, weight: 700, fill: C.rust }));
  o.push(t(60, 120, 'Energy / kJ mol⁻¹ (drawn to scale)', { size: 15, fill: C.muted }));
  return finish(o, 520, 'Enthalpy cycle for CaCl₂', ['ΔH~sol~ = −ΔH~latt~ + ΣΔH~hyd~ = +2258 − 1650 − 2(364) = −120 kJ mol⁻¹ (data supplied for practice).']);
}
export const figures = [{ name: '01-cacl2-cycle', after: '## Building the energy cycle', svg: fig(),
  alt: 'Enthalpy cycle for calcium chloride. Gaseous ions Ca2+(g) and 2Cl-(g) are at the top. An arrow down to CaCl2(s) is the lattice energy, -2258 kJ per mole. An arrow down to Ca2+(aq) and 2Cl-(aq) is the total hydration enthalpy, -1650 plus 2 times -364 = -2378. The enthalpy of solution from the solid to the aqueous ions is -120 kJ per mole.',
  caption: 'CaCl₂: ΔH(solution) = −ΔH(lattice) + ΣΔH(hydration) = +2258 − 2378 = −120 kJ mol⁻¹.' }];
