// Figure for Cambridge A Level Chemistry 9701, Condensation polymerisation: the full equation with n (nylon-6,6 route printed in the notes).
import { C, t, tc, bx, arrow, finish } from './_cam-chem-helpers.mjs';
export const slug = 'cambridge-a-level-chemistry-9701-a-condensation-polymerisation';
function fig() {
  const o = [];
  bx(o, 50, 120, 340, 90, ['hexane-1,6-diamine', 'n H₂N(CH₂)₆NH₂'], { size: 19, fill: '#fbf1d2', edge: C.olive });
  o.push(tc(450, 175, '+', { size: 36, weight: 700 }));
  bx(o, 510, 120, 340, 90, ['hexanedioyl chloride', 'n ClOC(CH₂)₄COCl'], { size: 19, fill: '#fbf1d2', edge: C.olive });
  o.push(arrow(450, 225, 450, 290, { w: 4 }));
  o.push(t(472, 262, 'condensation: 2n HCl lost', { size: 18, weight: 700, fill: C.rust }));
  bx(o, 100, 300, 700, 90, ['polyamide (nylon-6,6), amide link –CONH–', '–[NH(CH₂)₆NHCO(CH₂)₄CO]ₙ– + 2n HCl'], { size: 20 });
  return finish(o, 392, 'Condensation polymerisation: a polyamide', ['Two reactive groups on each monomer; a small molecule (HCl here, because a dioyl chloride reacts) is lost at every link. Use the same n in front of each monomer and in the bracket subscript; the small molecule is 2n for a two-monomer polymer.']);
}
export const figures = [{ name: '01-nylon-equation', after: '## Polyamides', svg: fig(),
  alt: 'n hexane-1,6-diamine H2N(CH2)6NH2 plus n hexanedioyl chloride ClOC(CH2)4COCl react by condensation, losing 2n HCl, to give the polyamide -[NH(CH2)6NHCO(CH2)4CO]n- with amide links.',
  caption: 'Condensation polymerisation: n diamine + n dioyl chloride → polyamide + 2n HCl.' }];
