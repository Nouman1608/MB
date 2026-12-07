// Figure for OxfordAQA A-level Chemistry 9620 3.3.4.3: propene to poly(propene) repeating unit, and counting repeating units.
import { C, t, tc, finish, pnl, A, dbond, bond, rarrow, brackets, node } from './_oxa-chem-g4-helpers.mjs';
export const slug = 'oxfordaqa-a-level-chemistry-9620-oxfordaqa-a-level-chemistry-3-3-4-3';
function fig() {
  const o = []; pnl(o, 110, 340, 'Propene to poly(propene)', 50, 800);
  const H = (x, y) => A(o, x, y, 'H', { fill: '#ffffff', r: 14, size: 20 });
  const M = (x, y) => A(o, x, y, 'CH₃', { fill: '#ffffff', r: 24, size: 20 });
  o.push(tc(80, 285, 'n', { size: 26, weight: 700 }));
  // monomer
  const a = [150, 270], b = [250, 270];
  o.push(dbond(...a, ...b, 5));
  [[a, [115, 215]], [a, [115, 325]], [b, [285, 215]]].forEach(([p, q]) => { o.push(bond(p[0], p[1], q[0], q[1], { gap1: 16, gap2: 14 })); H(...q); });
  o.push(bond(b[0], b[1], 285, 325, { gap1: 16, gap2: 22 })); M(285, 325);
  A(o, ...a, 'C', { fill: '#ffffff' }); A(o, ...b, 'C', { fill: '#ffffff' });
  rarrow(o, 335, 425, 270, ['addition', 'polymerisation']);
  // repeating unit
  const c = [560, 270], d = [660, 270];
  o.push(bond(c[0], c[1], d[0], d[1], { gap1: 16, gap2: 16 }));
  o.push(bond(455, 270, c[0], c[1], { gap2: 16 })); o.push(bond(d[0], d[1], 790, 270, { gap1: 16 }));
  [[c, [525, 215]], [c, [525, 325]], [d, [695, 215]]].forEach(([p, q]) => { o.push(bond(p[0], p[1], q[0], q[1], { gap1: 16, gap2: 14 })); H(...q); });
  o.push(bond(d[0], d[1], 695, 325, { gap1: 16, gap2: 22 })); M(695, 325);
  A(o, ...c, 'C', { fill: '#ffffff' }); A(o, ...d, 'C', { fill: '#ffffff' });
  brackets(o, 485, 175, 270, 190);
  o.push(tc(776, 385, 'n', { size: 24, weight: 700 }));
  o.push(tc(300, 420, 'monomer: CH₂=CHCH₃', { size: 16, weight: 700, fill: C.tealDark }));
  o.push(tc(620, 436, 'repeating unit: –[CH₂–CH(CH₃)]–, poly(propene)', { size: 16, weight: 700, fill: C.tealDark }));
  // chain length calc
  pnl(o, 470, 130, 'Counting repeating units: poly(chloroethene)', 50, 800);
  o.push(tc(450, 550, 'Monomer Mr = 2(12.0) + 3(1.0) + 35.5 = 62.5     Units = 1.25 × 10^5^ ÷ 62.5 = 2000', { size: 17 }));
  o.push(tc(450, 578, '2 backbone carbons per unit, so 4000 backbone carbons per chain', { size: 16, fill: C.muted }));
  return finish(o, 620, 'Addition polymers: monomer to repeating unit', ['C=C becomes C–C; substituents stay on their own carbons; the repeating unit has two backbone carbons, with extension bonds through the brackets.']);
}
export const figures = [{ name: '01-propene-repeating-unit', after: '## From monomer to repeating unit', svg: fig(),
  alt: 'Propene, CH2=CHCH3, with n molecules joining by addition polymerisation to give poly(propene), drawn as a bracketed repeating unit with a two-carbon backbone, a hydrogen on each carbon, and a methyl group on one carbon, with extension bonds through the brackets and the subscript n. A second panel shows that poly(chloroethene) of Mr 1.25 times 10 to the 5 divided by monomer Mr 62.5 gives 2000 repeating units, or 4000 backbone carbons.',
  caption: 'Propene to poly(propene): C=C becomes C–C, giving a two-carbon repeating unit; chain length = polymer Mr ÷ monomer Mr.' }];
