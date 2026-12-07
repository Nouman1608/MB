// Figure for OxfordAQA A-level Chemistry 9620 3.1.6.1 Collision theory: profile with the notes' worked numbers (0, +160, -70).
import { C, t, tc, rect, finish, bump, vdbl, ax, dash } from './_oxa-chem-g2-helpers.mjs';
export const slug = 'oxfordaqa-a-level-chemistry-9620-oxfordaqa-a-level-chemistry-3-1-6-1';
function fig() {
  const o = [];
  o.push(rect(50, 110, 800, 500, '#ffffff', C.panelEdge, 2.5, 14));
  ax(o, 110, 540, 720, 400, 'Progress of reaction', 'Enthalpy');
  const k = 0.9, R = 330, pk = R - 160 * k, P = R + 70 * k;
  o.push(bump(130, 290, 450, 610, 790, R, pk, P, C.ink));
  o.push(dash(215, pk, 800, pk, C.ink, 2)); o.push(vdbl(215, R, pk));
  o.push(t(228, 262, 'Eₐ (forward)', { size: 16, weight: 700 })); o.push(t(228, 282, '= 160 kJ mol⁻¹', { size: 16 }));
  o.push(dash(640, R, 690, R, C.muted, 2)); o.push(vdbl(690, R, P, C.tealDark));
  o.push(t(640, R - 62, 'ΔH = −70', { size: 17, weight: 700, fill: C.tealDark })); o.push(t(640, R - 40, 'kJ mol⁻¹', { size: 16 }));
  o.push(vdbl(830, P, pk, C.rust));
  o.push(t(818, 230, 'Eₐ (reverse)', { size: 16, weight: 700, fill: C.rust, anchor: 'end' })); o.push(t(818, 250, '= 230 kJ mol⁻¹', { size: 16, anchor: 'end' }));
  o.push(tc(450, pk - 14, 'Peak: +160', { size: 16, weight: 700 }));
  o.push(t(130, R + 26, 'Reactants: 0', { size: 16, weight: 700, fill: C.tealDark }));
  o.push(t(620, P + 26, 'Products: −70', { size: 16, weight: 700, fill: C.tealDark }));
  return finish(o, 610, 'Reading an enthalpy profile', ['Reactants at 0, peak at +160, products at −70 kJ mol⁻¹. Eₐ(forward) = 160, ΔH = −70, and Eₐ(reverse) = 160 − (−70) = 230 kJ mol⁻¹.']);
}
export const figures = [{ name: '01-reading-a-profile', after: '## Enthalpy profiles', svg: fig(),
  alt: 'Enthalpy profile with reactants at 0, the peak at +160 and products at minus 70 kilojoules per mole. The forward activation energy is 160, the enthalpy change is minus 70 and the reverse activation energy is 230 kilojoules per mole.',
  caption: 'Reactants 0, peak +160, products −70 kJ mol⁻¹: Eₐ(forward) 160, ΔH −70, Eₐ(reverse) 230.' }];
