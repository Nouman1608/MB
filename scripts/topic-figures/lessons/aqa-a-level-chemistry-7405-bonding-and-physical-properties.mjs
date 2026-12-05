// Figure for AQA A-level Chemistry 7405, Bonding and physical properties: the four crystal types.
import { C, t, tc, circ, line, rect, lines, finish } from './_aqa-chem-c03-helpers.mjs';
export const slug = 'aqa-a-level-chemistry-7405-bonding-and-physical-properties';
const TYPES = [
  { h: 'Ionic (NaCl)', pal: [C.tealLight, C.tealDark], part: 'Ions', over: 'Electrostatic attraction between ions', sol: 'No', mol: 'Yes', mp: 'High' },
  { h: 'Metallic (Mg)', pal: ['#f6ecd0', C.olive], part: 'Ions and delocalised electrons', over: 'Metallic bonding (attraction between ions and delocalised electrons)', sol: 'Yes', mol: 'Yes', mp: 'High' },
  { h: 'Macromolecular (diamond, graphite)', pal: ['#f3e0d4', C.rust], part: 'Atoms', over: 'Covalent bonds between atoms', sol: 'No (graphite yes)', mol: 'No', mp: 'Very high' },
  { h: 'Molecular (ice, iodine)', pal: ['#e3ebf6', C.blue], part: 'Molecules', over: 'Intermolecular forces only; covalent bonds within molecules stay intact', sol: 'No', mol: 'No', mp: 'Low' },
];
function sketch(o, k, x, y) {
  // sketch area x..x+350, y..y+90
  if (k === 0) {
    for (let r = 0; r < 3; r++) for (let c = 0; c < 7; c++) {
      const pos = (r + c) % 2 === 0; const cx = x + 45 + c * 43, cy = y + 14 + r * 32;
      o.push(circ(cx, cy, 13, pos ? '#f3d9c8' : '#dfe9f6', pos ? C.rust : C.blue, 2.5)); o.push(tc(cx, cy + 7, pos ? '+' : '−', { size: 20, weight: 700, fill: pos ? C.rust : C.blue }));
    }
  } else if (k === 1) {
    for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) {
      const cx = x + 50 + c * 62, cy = y + 14 + r * 32;
      o.push(circ(cx, cy, 13, '#f3d9c8', C.rust, 2.5)); o.push(tc(cx, cy + 7, '+', { size: 20, weight: 700, fill: C.rust }));
    }
    for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) for (const dy of [-6, 6]) o.push(`<circle cx="${x + 81 + c * 62}" cy="${y + 14 + r * 32 + dy}" r="4" fill="${C.blue}"/>`);
  } else if (k === 2) {
    for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) {
      const cx = x + 55 + c * 50, cy = y + 14 + r * 32;
      if (c < 5) o.push(line(cx, cy, cx + 50, cy, C.ink, 3)); if (r < 2) o.push(line(cx, cy, cx, cy + 32, C.ink, 3));
    }
    for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) o.push(circ(x + 55 + c * 50, y + 14 + r * 32, 8, C.mustard, C.ink, 2));
  } else {
    for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) {
      const cx = x + 40 + c * 80, cy = y + 14 + r * 32;
      o.push(line(cx, cy, cx + 24, cy, C.ink, 3)); o.push(circ(cx, cy, 9, '#dfe9f6', C.blue, 2)); o.push(circ(cx + 24, cy, 9, '#dfe9f6', C.blue, 2));
    }
  }
}
function fig() {
  const o = [];
  TYPES.forEach((T, i) => {
    const x = 50 + (i % 2) * 410, y = 110 + Math.floor(i / 2) * 350;
    o.push(rect(x, y, 390, 330, T.pal[0], T.pal[1], 3, 14));
    o.push(t(x + 18, y + 32, T.h, { size: i === 2 ? 17 : 19, weight: 700, fill: T.pal[1] }));
    sketch(o, i, x + 20, y + 58);
    let yy = y + 178;
    yy = lines(o, x + 18, yy, [['Particles: ' + T.part]], 356, { size: 15.5, lh: 1.3 }) + 5;
    yy = lines(o, x + 18, yy, [['Overcome on melting: ' + T.over]], 356, { size: 15.5, lh: 1.3 }) + 5;
    yy = lines(o, x + 18, yy, [['Melting point: ' + T.mp]], 356, { size: 15.5, lh: 1.3 }) + 5;
    lines(o, x + 18, yy, [['Conducts: solid ' + T.sol + '; liquid ' + T.mol]], 356, { size: 15.5, lh: 1.3 });
  });
  return finish(o, 790, 'The four types of crystal structure', ['Each panel is a schematic; not drawn to scale. For molecular substances the covalent bonds within molecules stay intact on melting.']);
}
export const figures = [{ name: '01-four-crystal-types', after: '## The four types', svg: fig(),
  alt: 'Four panels. Ionic, for example NaCl: a lattice of alternating positive and negative ions, electrostatic attraction between ions overcome on melting, high melting point, conducts when liquid but not solid. Metallic, for example Mg: positive ions with delocalised electrons, high melting point, conducts solid and liquid. Macromolecular, for example diamond and graphite: atoms joined by covalent bonds, very high melting point, does not conduct (graphite does). Molecular, for example ice and iodine: molecules held by intermolecular forces, low melting point, no conduction; covalent bonds within molecules stay intact.',
  caption: 'The four crystal types: particles, what is overcome on melting, melting point and conductivity.' }];
