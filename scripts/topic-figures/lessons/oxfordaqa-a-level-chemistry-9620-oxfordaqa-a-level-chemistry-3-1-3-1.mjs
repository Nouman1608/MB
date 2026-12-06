// OxfordAQA A-level Chemistry 9620 3.1.3.1 Ionic bonding: dot-and-cross diagram for CaCl2 (notes example).
import { C, t, tc, rect, finish, ringAtom, brackets } from './_oxa-chem-g1-helpers.mjs';
export const slug = 'oxfordaqa-a-level-chemistry-9620-oxfordaqa-a-level-chemistry-3-1-3-1';
function fig() {
  const o = [];
  const R = 52, yb = 220, ya = 440;
  const all = [0, 45, 90, 135, 180, 225, 270, 315];
  o.push(rect(50, 110, 800, 190, '#ffffff', C.panelEdge, 2.5, 14)); o.push(t(70, 142, 'Before: atoms', { size: 18, weight: 700, fill: C.tealDark }));
  o.push(rect(50, 320, 800, 250, '#ffffff', C.panelEdge, 2.5, 14)); o.push(t(70, 352, 'After: ions', { size: 18, weight: 700, fill: C.tealDark }));
  // before
  ringAtom(o, 220, yb, R, 'Cl', all.filter((a) => a !== 0).map((a) => [a, 'd']));
  ringAtom(o, 450, yb, R, 'Ca', [[180, 'x'], [0, 'x']]);
  ringAtom(o, 680, yb, R, 'Cl', all.filter((a) => a !== 180).map((a) => [a, 'd']));
  [[ [398, yb], [276, yb] ], [ [502, yb], [624, yb] ]].forEach(([a, b]) => o.push(`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${C.rust}" stroke-width="3.5" marker-end="url(#ahR)"/>`));
  o.push(tc(450, 292, 'Ca gives one electron to each Cl', { size: 15, fill: C.muted }));
  // after
  ringAtom(o, 220, ya, R, 'Cl', [...all.filter((a) => a !== 0).map((a) => [a, 'd']), [0, 'x']]);
  brackets(o, 220 - R - 20, ya - R - 14, 2 * R + 40, 2 * R + 28, '');
  o.push(t(220 + R + 24, ya - R + 6, '−', { size: 40, weight: 700 }));
  brackets(o, 450 - 44, ya - 44, 88, 88, '')
  o.push(t(450 + 48, ya - 30, '2+', { size: 28, weight: 700 }));
  o.push(tc(450, ya + 9, 'Ca', { size: 24, weight: 700 }));
  ringAtom(o, 680, ya, R, 'Cl', [...all.filter((a) => a !== 180).map((a) => [a, 'd']), [180, 'x']]);
  brackets(o, 680 - R - 20, ya - R - 14, 2 * R + 40, 2 * R + 28, '');
  o.push(t(680 + R + 24, ya - R + 6, '−', { size: 40, weight: 700 }));
  o.push(tc(450, 548, 'one [Ca]²⁺ and two separate [Cl]⁻: no shared pairs, no bond lines', { size: 15, fill: C.muted }));
  return finish(o, 570, 'Dot-and-cross diagram for CaCl₂', ['Each chloride ion has eight outer electrons, one of them a cross from calcium. Check that the charges on all the ions add to zero: 2+ and 2 × 1−.']);
}
export const figures = [{ name: '01-cacl2-dot-and-cross', after: '### Dot-and-cross diagrams', svg: fig(),
  alt: 'Dot-and-cross diagram for calcium chloride. Before: a calcium atom with two outer electrons (crosses) and two chlorine atoms with seven outer electrons each (dots), with arrows showing calcium giving one electron to each chlorine. After: one calcium ion in square brackets with charge 2+ and two separate chloride ions in square brackets with charge minus, each chloride with eight outer electrons, one of them a cross.',
  caption: 'CaCl₂: calcium transfers one electron to each chlorine, giving [Ca]²⁺ and two separate [Cl]⁻ ions.' }];
