// Figure for AQA A-level Chemistry 7405, Uses of chlorine and chlorate(I): disproportionation of chlorine.
import { C, t, tc, rect, arrow, finish, lines, card } from './_aqa-chem-c04-helpers.mjs';
export const slug = 'aqa-a-level-chemistry-7405-uses-of-chlorine-and-chlorate-i';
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
  lines(o, 480, 200, [['Cold, dilute NaOH', { weight: 700, fill: C.tealDark }], 'Cl₂ + 2OH^−^ → Cl^−^ + ClO^−^ + H₂O', 'The solution contains sodium chlorate(I): household bleach, disinfectant, swimming pool water.'], 345, { size: 17, lh: 1.4 });
  lines(o, 480, 360, [['Water', { weight: 700, fill: C.tealDark }], 'Cl₂(g) + H₂O(l) ⇌ HClO(aq) + HCl(aq)', 'ClO^−^ kills bacteria.'], 345, { size: 17, lh: 1.4 });
  return finish(o, 530, 'Disproportionation of chlorine', ['The numbers at the left are the oxidation state of chlorine. Chlorine goes from 0 to −1 (reduced, in chloride) and from 0 to +1 (oxidised, in chlorate(I)) in the same reaction. The alkali must be cold and dilute.']);
}
export const figures = [{
  name: '01-disproportionation', after: '## Oxidation states and disproportionation', svg: fig(),
  alt: 'Oxidation-state ladder for chlorine: Cl2 at 0 in the middle, chlorate(I) ClO- at +1 above (oxidised, 0 to +1) and chloride Cl- at -1 below (reduced, 0 to -1). Equations: Cl2 + 2OH- gives Cl- + ClO- + H2O with cold dilute NaOH, and Cl2(g) + H2O(l) is in equilibrium with HClO(aq) + HCl(aq). The sodium chlorate(I) solution is used as bleach, disinfectant and for swimming pool water.',
  caption: 'Chlorine disproportionates: 0 → +1 (ClO⁻, oxidised) and 0 → −1 (Cl⁻, reduced) in the same reaction.' }];
