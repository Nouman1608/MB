// Figure for OxfordAQA A-level Chemistry 9620, 3.2.3.2 Uses of chlorine and chlorate(I): disproportionation of chlorine.
import { C, t, tc, rect, arrow, finish, lines, card } from './_oxa-chem-g3-helpers.mjs';
export const slug = 'oxfordaqa-a-level-chemistry-9620-oxfordaqa-a-level-chemistry-3-2-3-2';
function fig() {
  const o = [];
  card(o, 50, 110, 800, 420, 'Chlorine disproportionates: it is oxidised and reduced in the same reaction', '#ffffff', C.tealDark);
  const bx = 130, bw = 220, bh = 62;
  const nodes = [[175, 'ClO^−^', '+1', C.cream, C.olive], [310, 'Cl₂', '0', C.tealLight, C.tealDark], [445, 'Cl^−^', '−1', C.tealLight, C.tealDark]];
  nodes.forEach(([y, f, os, fill, edge]) => {
    o.push(rect(bx, y, bw, bh, fill, edge, 3, 14));
    o.push(tc(bx + bw / 2, y + 40, f, { size: 27, weight: 700 }));
    o.push(tc(bx - 40, y + 40, os, { size: 24, weight: 700, fill: C.muted }));
  });
  o.push(arrow(bx + 110, 310, bx + 110, 242, { color: C.rust, marker: 'ahR', w: 4 }));
  o.push(arrow(bx + 110, 372, bx + 110, 440, { color: C.blue, marker: 'ah', w: 4 }));
  o.push(t(bx + 128, 280, 'Oxidised: 0 to +1', { size: 17, weight: 700, fill: C.rust }));
  o.push(t(bx + 128, 417, 'Reduced: 0 to −1', { size: 17, weight: 700, fill: C.blue }));
  lines(o, 480, 200, [['Cold, dilute NaOH', { weight: 700, fill: C.tealDark }], 'Cl₂ + 2OH^−^ → Cl^−^ + ClO^−^ + H₂O', 'Sodium chlorate(I), NaClO, is used as bleach and for disinfecting.'], 345, { size: 17, lh: 1.4 });
  lines(o, 480, 360, [['Water', { weight: 700, fill: C.tealDark }], 'Cl₂ + H₂O ⇌ HCl + HClO', 'Chloric(I) acid, HClO, kills bacteria in water treatment.'], 345, { size: 17, lh: 1.4 });
  return finish(o, 530, 'Disproportionation of chlorine', ['The numbers at the left are the oxidation state of chlorine. Chlorine goes from 0 to −1 (reduced, in chloride) and from 0 to +1 (oxidised, in chlorate(I)) in the same reaction. The alkali must be cold and dilute.']);
}
export const figures = [{ name: '01-disproportionation', after: '## Disproportionation', svg: fig(),
  alt: 'Oxidation-state ladder for chlorine: Cl2 at 0 in the middle, chlorate(I) ClO- at +1 above (oxidised, 0 to +1) and chloride Cl- at -1 below (reduced, 0 to -1). Equations: Cl2 + 2OH- gives Cl- + ClO- + H2O with cold dilute NaOH, giving sodium chlorate(I) used as bleach and for disinfecting; and Cl2 + H2O in equilibrium with HCl + HClO, where chloric(I) acid kills bacteria in water treatment.',
  caption: 'Chlorine disproportionates: 0 → +1 (ClO⁻, oxidised) and 0 → −1 (Cl⁻, reduced) in the same reaction.' }];
