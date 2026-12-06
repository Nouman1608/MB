// OxfordAQA A-level Chemistry 9620 3.1.4.4 Bond enthalpies: H2 + F2 -> 2HF with bond enthalpy energy levels (notes reverse problem).
import { C, t, tc, rect, line, dash, finish } from './_oxa-chem-g1-helpers.mjs';
export const slug = 'oxfordaqa-a-level-chemistry-9620-oxfordaqa-a-level-chemistry-3-1-4-4';
function fig() {
  const o = [];
  o.push(rect(50, 110, 800, 460, '#ffffff', C.panelEdge, 2.5, 14));
  const s = 0.25, yR = 335, yA = yR - 594 * s, yP = yR + 542 * s;
  o.push(`<line x1="90" y1="${yP + 20}" x2="90" y2="${yA - 20}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`);
  o.push(`<text x="70" y="335" font-size="15" font-weight="700" fill="${C.ink}" text-anchor="middle" transform="rotate(-90 70 335)">Enthalpy</text>`);
  o.push(line(130, yR, 290, yR, C.ink, 5)); o.push(tc(210, yR - 14, 'H₂(g) + F₂(g)', { size: 17, weight: 700 }));
  o.push(line(380, yA, 540, yA, C.rust, 5)); o.push(tc(460, yA - 14, '2H(g) + 2F(g)', { size: 17, weight: 700, fill: C.rust }));
  o.push(line(630, yP, 790, yP, C.tealDark, 5)); o.push(tc(710, yP + 28, '2HF(g)', { size: 17, weight: 700, fill: C.tealDark }));
  o.push(`<line x1="290" y1="${yR - 6}" x2="400" y2="${yA + 10}" stroke="${C.ink}" stroke-width="3.5" marker-end="url(#ah)"/>`);
  o.push(`<line x1="540" y1="${yA + 6}" x2="650" y2="${yP - 10}" stroke="${C.tealDark}" stroke-width="3.5" marker-end="url(#ahT)"/>`);
  o.push(t(120, yA + 40, 'Bonds broken: 436 + 158 = 594', { size: 15, weight: 700 })); o.push(t(120, yA + 62, '(H–H and F–F)', { size: 14, fill: C.muted }));
  o.push(t(610, yA + 50, 'Bonds formed: 2x', { size: 15, weight: 700, fill: C.tealDark })); o.push(t(610, yA + 72, '(2 H–F)', { size: 14, fill: C.muted }));
  o.push(dash(290, yR, 700, yR, C.muted, 2));
  o.push(`<line x1="700" y1="${yR + 4}" x2="700" y2="${yP - 4}" stroke="${C.rust}" stroke-width="4" marker-end="url(#ahR)"/>`);
  o.push(t(712, yR + 70, 'ΔH = −542', { size: 17, weight: 700, fill: C.rust }));
  o.push(tc(450, 548, '(436 + 158) − 2x = −542, so 2x = 594 + 542 = 1136 and x = 568 kJ mol⁻¹ (H–F)', { size: 17, weight: 700 }));
  o.push(t(70, 142, 'H₂ + F₂ → 2HF: finding the H–F bond enthalpy', { size: 18, weight: 700, fill: C.tealDark }));
  return finish(o, 570, 'Energy levels for bond breaking and bond making', ['Bonds broken take in energy; bonds formed release it. ΔH = Σ(bonds broken) − Σ(bonds formed). Energies in kJ mol⁻¹. Heights are drawn to scale.']);
}
export const figures = [{ name: '01-hf-bond-enthalpy-levels', after: '## The calculation', svg: fig(),
  alt: 'Energy level diagram for H2(g) + F2(g) forming 2HF(g). Breaking the H-H bond (436) and the F-F bond (158) takes the reactants up by 594 kilojoules per mole to gaseous atoms 2H + 2F. Forming two H-F bonds releases 2x, taking the atoms down to 2HF, which is 542 below the reactants. So 594 minus 2x equals minus 542, and x, the H-F bond enthalpy, is 568 kilojoules per mole.',
  caption: 'H₂ + F₂ → 2HF, ΔH = −542: (436 + 158) − 2x = −542 gives x = 568 kJ mol⁻¹ for H–F.' }];
