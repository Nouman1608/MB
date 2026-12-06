// Figure for OxfordAQA A-level Chemistry 9620 3.1.6.5 Catalysts: profile with and without catalyst, using the notes' worked values.
import { C, t, tc, rect, finish, path, bump, vdbl, ax, dash } from './_oxa-chem-g2-helpers.mjs';
export const slug = 'oxfordaqa-a-level-chemistry-9620-oxfordaqa-a-level-chemistry-3-1-6-5';
function fig() {
  const o = [];
  o.push(rect(50, 110, 800, 500, '#ffffff', C.panelEdge, 2.5, 14));
  ax(o, 110, 540, 720, 400, 'Progress of reaction', 'Enthalpy');
  const R = 380, pk1 = R - 180, pk2 = R - 120, P = R + 40;
  o.push(bump(130, 290, 450, 610, 790, R, pk1, P, C.ink));
  o.push(`<path d="${'M130,' + R + ' L290,' + R + ' C345,' + R + ' 395,' + pk2 + ' 450,' + pk2 + ' C505,' + pk2 + ' 555,' + P + ' 610,' + P + ' L790,' + P}" fill="none" stroke="${C.rust}" stroke-width="4" stroke-dasharray="12 8" stroke-linecap="round"/>`);
  // forward barriers (left)
  o.push(dash(170, pk1, 450, pk1, C.muted, 2)); o.push(vdbl(170, R, pk1));
  o.push(t(160, R - 90, '180', { size: 17, weight: 700, anchor: 'end' }));
  o.push(dash(240, pk2, 450, pk2, C.muted, 2)); o.push(vdbl(240, R, pk2, C.rust));
  o.push(t(252, R - 55, '120', { size: 17, weight: 700, fill: C.rust }));
  // reverse barriers (right)
  o.push(dash(450, pk1, 800, pk1, C.muted, 2)); o.push(vdbl(800, P, pk1));
  o.push(tc(800, pk1 - 12, '220', { size: 17, weight: 700 }));
  o.push(dash(450, pk2, 830, pk2, C.muted, 2)); o.push(vdbl(830, P, pk2, C.rust));
  o.push(tc(830, pk2 - 12, '160', { size: 17, weight: 700, fill: C.rust }));
  o.push(t(130, R + 26, 'Reactants: 0', { size: 16, weight: 700, fill: C.tealDark }));
  o.push(t(560, P + 30, 'Products: −40', { size: 16, weight: 700, fill: C.tealDark }));
  // key
  o.push(`<line x1="140" y1="440" x2="190" y2="440" stroke="${C.ink}" stroke-width="4"/>`); o.push(t(202, 446, 'without catalyst', { size: 16 }));
  o.push(`<line x1="140" y1="470" x2="190" y2="470" stroke="${C.rust}" stroke-width="4" stroke-dasharray="12 8"/>`); o.push(t(202, 476, 'with catalyst (lower Eₐ)', { size: 16 }));
  return finish(o, 610, 'A catalyst lowers both barriers', ['ΔH = −40 kJ mol⁻¹ is unchanged. Eₐ(forward) falls from +180 to +120 kJ mol⁻¹ and Eₐ(reverse) from +220 to +160 kJ mol⁻¹: both fall by 60 kJ mol⁻¹.']);
}
export const figures = [{ name: '01-catalysed-profile', after: '## Enthalpy profiles for catalysed reactions', svg: fig(),
  alt: 'Enthalpy profile with reactants at 0 and products at minus 40 kilojoules per mole, drawn twice. Without a catalyst the forward activation energy is 180 and the reverse is 220. With a catalyst the peak is lower, the forward activation energy is 120 and the reverse is 160. Both barriers fall by 60 and the enthalpy change is unchanged.',
  caption: 'Same reactants and products, lower peak: Eₐ(forward) 180 → 120, Eₐ(reverse) 220 → 160 kJ mol⁻¹, ΔH unchanged.' }];
