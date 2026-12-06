// Figure for Cambridge A Level Chemistry 9701 (AS), Shapes of molecules: the seven named VSEPR shapes (notes table).
import { C, bx, finish } from './_cam-chem-helpers.mjs';
export const slug = 'cambridge-a-level-chemistry-9701-as-shapes-of-molecules';
function fig() {
  const o = [];
  const sh = [['linear', 'CO₂', '2 bonds, 0 lone pairs', '180°'], ['trigonal planar', 'BF₃', '3 bonds, 0 lone pairs', '120°'], ['tetrahedral', 'CH₄', '4 bonds, 0 lone pairs', '109.5°'], ['pyramidal', 'NH₃', '3 bonds, 1 lone pair', '107°'], ['non-linear', 'H₂O', '2 bonds, 2 lone pairs', '104.5°'], ['trigonal bipyramidal', 'PF₅', '5 bonds, 0 lone pairs', '120° and 90°'], ['octahedral', 'SF₆', '6 bonds, 0 lone pairs', '90°']];
  sh.forEach((s, i) => {
    const r = Math.floor(i / 4), c = i % 4;
    bx(o, 50 + c * 203, 110 + r * 160, 190, 140, s, { size: 16, fill: r === 0 ? C.tealLight : '#d9e4f3', edge: r === 0 ? C.tealDark : C.blue });
  });
  bx(o, 50 + 3 * 203, 270, 190, 140, ['lone pair–lone pair >', 'lone pair–bonding pair >', 'bonding pair–bonding pair', 'repulsion'], { size: 14, fill: '#fbf1d2', edge: C.olive });
  return finish(o, 430, 'The seven named shapes (VSEPR)', ['Electron pairs repel and get as far apart as possible. Each lone pair closes the remaining bond angles by about 2 to 3°. A double or triple bond counts as one region. The shape name describes the atoms only.']);
}
export const figures = [{ name: '01-seven-shapes', after: '## The seven named shapes', svg: fig(),
  alt: 'The seven shapes: linear CO2 180 degrees; trigonal planar BF3 120; tetrahedral CH4 109.5; pyramidal NH3 107; non-linear H2O 104.5; trigonal bipyramidal PF5 120 and 90; octahedral SF6 90. Repulsion order: lone pair-lone pair, then lone pair-bonding pair, then bonding pair-bonding pair.',
  caption: 'The seven shapes and bond angles to learn, with the VSEPR repulsion order.' }];
