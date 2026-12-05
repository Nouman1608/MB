// Figure for AQA A-level Chemistry 7405, Collision theory: enthalpy profile with the notes' worked numbers (0, +85, -120 kJ/mol).
import { C, t, tc, rect, finish, bump, vdbl, ax, dash } from './_aqa-chem-c01-helpers.mjs';
export const slug = 'aqa-a-level-chemistry-7405-collision-theory';
function fig() {
  const o = [];
  o.push(rect(50, 110, 800, 500, '#ffffff', C.panelEdge, 2.5, 14));
  ax(o, 110, 540, 720, 400, 'Progress of reaction', 'Enthalpy');
  const k = 1.1, R = 320, pk = R - 85 * k, P = R + 120 * k;
  o.push(bump(130, 290, 450, 610, 790, R, pk, P, C.ink));
  o.push(dash(215, pk, 800, pk, C.ink, 2)); o.push(vdbl(215, R, pk));
  o.push(t(228, 290, 'Eₐ (forward)', { size: 16, weight: 700 })); o.push(t(228, 310, '= 85 kJ mol⁻¹', { size: 16 }));
  o.push(dash(640, R, 690, R, C.muted, 2)); o.push(vdbl(690, R, P, C.tealDark));
  o.push(t(700, 372, 'ΔH', { size: 17, weight: 700, fill: C.tealDark })); o.push(t(700, 394, '= −120', { size: 16 })); o.push(t(700, 414, 'kJ mol⁻¹', { size: 16 }));
  o.push(vdbl(830, P, pk, C.rust));
  o.push(t(818, 250, 'Eₐ (reverse)', { size: 16, weight: 700, fill: C.rust, anchor: 'end' })); o.push(t(818, 270, '= 205 kJ mol⁻¹', { size: 16, anchor: 'end' }));
  o.push(tc(450, pk - 14, 'Peak: +85', { size: 16, weight: 700 }));
  o.push(t(130, R + 26, 'Reactants: 0', { size: 16, weight: 700, fill: C.tealDark }));
  o.push(t(620, P + 26, 'Products: −120', { size: 16, weight: 700, fill: C.tealDark }));
  return finish(o, 610, 'Activation energy on an enthalpy profile', ['Take reactants as 0, the peak as +85 and the products as −120 kJ mol⁻¹. Eₐ(forward) = 85 − 0 = 85, ΔH = −120 (exothermic) and Eₐ(reverse) = 85 − (−120) = 205 kJ mol⁻¹. Measure Eₐ from the starting level of the reaction you are discussing, up to the peak.']);
}
export const figures = [{ name: '01-enthalpy-profile-numbers', after: '## Activation energy', svg: fig(),
  alt: 'Enthalpy profile for an exothermic reaction with reactants at 0, the peak at +85 and products at minus 120 kilojoules per mole. The forward activation energy is 85, the enthalpy change is minus 120, and the reverse activation energy is 205 kilojoules per mole.',
  caption: 'Reactants at 0, peak at +85, products at −120 kJ mol⁻¹: Eₐ(forward) 85, ΔH −120, Eₐ(reverse) 205.' }];
