// Figure for AQA A-level Chemistry 7405, Condensation polymers: nylon 6,6 from diacid and diamine.
import { C, t, tc, rect, arrow, finish, node } from './_aqa-chem-c01-helpers.mjs';
export const slug = 'aqa-a-level-chemistry-7405-condensation-polymers';
function fig() {
  const o = [];
  o.push(rect(50, 110, 800, 440, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(tc(450, 146, 'Nylon 6,6: a polyamide', { size: 20, weight: 700, fill: C.tealDark }));
  node(o, 80, 170, 330, 90, ['Hexanedioic acid', 'HOOC–(CH₂)₄–COOH'], { size: 17, fill: '#dce9e7', edge: C.tealDark });
  o.push(tc(450, 224, '+', { size: 30, weight: 700 }));
  node(o, 490, 170, 330, 90, ['1,6-diaminohexane', 'H₂N–(CH₂)₆–NH₂'], { size: 17, fill: '#f2e7b8', edge: C.olive });
  o.push(arrow(450, 272, 450, 320, { w: 4 }));
  o.push(t(470, 304, 'condensation: H₂O is lost at each link', { size: 16, weight: 700, fill: C.rust }));
  // repeating unit: two blocks joined by amide links
  node(o, 130, 335, 250, 80, ['–CO–(CH₂)₄–CO–', 'from the diacid'], { size: 18, fill: '#dce9e7', edge: C.tealDark });
  node(o, 520, 335, 250, 80, ['–NH–(CH₂)₆–NH–', 'from the diamine'], { size: 18, fill: '#f2e7b8', edge: C.olive });
  o.push(t(72, 383, '–[', { size: 32, weight: 700 }));
  o.push(t(782, 383, ']ₙ–', { size: 32, weight: 700 }));
  o.push(tc(450, 383, 'amide link', { size: 17, weight: 700, fill: C.rust }));
  o.push(arrow(450, 392, 384, 392, { w: 3.5, marker: 'ahR', color: C.rust })); o.push(arrow(450, 392, 516, 392, { w: 3.5, marker: 'ahR', color: C.rust }));
  o.push(tc(450, 440, 'Repeating unit: –[CO–(CH₂)₄–CO–NH–(CH₂)₆–NH]ₙ–   link: –CO–NH–', { size: 17, weight: 700 }));
  o.push(tc(450, 480, 'M~r~ of repeating unit = 146.0 + 116.0 − 2 × 18.0 = 226.0', { size: 17 }));
  o.push(tc(450, 516, 'Hydrogen bonds between N–H and C=O hold the chains together.', { size: 16, fill: C.muted }));
  return finish(o, 550, 'Condensation polymerisation: nylon 6,6', ['Each repeating unit contains one unit of each monomer. Two molecules of water are lost per repeating unit, so a condensation polymer has an atom economy below 100%.']);
}
export const figures = [{ name: '01-nylon-66', after: '## Polyamides: nylon 6,6 and Kevlar', svg: fig(),
  alt: 'Nylon 6,6 forms from hexanedioic acid, HOOC-(CH2)4-COOH, and 1,6-diaminohexane, H2N-(CH2)6-NH2, with water lost at each link. The repeating unit is -[CO-(CH2)4-CO-NH-(CH2)6-NH]n-, joined by amide links -CO-NH-. The Mr of the repeating unit is 146.0 plus 116.0 minus 2 times 18.0, which is 226.0.',
  caption: 'Nylon 6,6: diacid + diamine, losing H₂O to form amide links; repeating unit Mᵣ = 146.0 + 116.0 − 2 × 18.0 = 226.0.' }];
