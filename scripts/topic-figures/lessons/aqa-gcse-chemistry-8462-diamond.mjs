// Figure for AQA GCSE Chemistry 8462, Diamond: four bonds per carbon atom and the three properties it explains.
import { C, t, tc, line, circ, card, lines, finish } from './_aqa-gcse-chem-8462-helpers.mjs';
export const slug = 'aqa-gcse-chemistry-8462-diamond';
function fig() {
  const o = []; const y0 = 100, h = 430;
  card(o, 50, y0, 340, h, 'Diamond (carbon, C)', C.tealLight, C.tealDark);
  const cx = 220, cy = 275, d = 75;
  const nb = [[-1, -1], [1, -1], [-1, 1], [1, 1]];
  nb.forEach(([sx, sy]) => {
    const x = cx + sx * d, y = cy + sy * d;
    [[sx, sy], [0, sy], [sx, 0]].forEach(([dx, dy]) => {
      const L = Math.hypot(dx, dy);
      o.push(`<line x1="${x}" y1="${y}" x2="${Math.round(x + (dx / L) * 46)}" y2="${Math.round(y + (dy / L) * 46)}" stroke="${C.tealDark}" stroke-width="3" stroke-dasharray="6 6"/>`);
    });
    o.push(line(cx, cy, x, y, C.ink, 4));
  });
  nb.forEach(([sx, sy]) => { const x = cx + sx * d, y = cy + sy * d; o.push(circ(x, y, 17, '#ffffff', C.ink, 3)); o.push(tc(x, y + 6, 'C', { size: 17, weight: 700 })); });
  o.push(circ(cx, cy, 19, C.mustard, C.ink, 3)); o.push(tc(cx, cy + 7, 'C', { size: 19, weight: 700 }));
  lines(o, 70, 432, ['Each carbon atom is bonded to four others.', 'Dashed lines: the network continues; a 2D drawing shows only part of it.'], 300, { size: 15, lh: 1.35 });
  const rows = [
    ['Very hard', 'Each atom is held by four strong covalent bonds in a rigid 3D network.', C.rust, '#f3d9c8'],
    ['Very high melting point', 'Many strong covalent bonds must be broken, needing a very large amount of energy.', C.olive, C.cream],
    ['Does not conduct electricity', 'All outer electrons are used in bonds, so no delocalised electrons or ions are free to move.', C.blue, '#dfe9f6'],
  ];
  rows.forEach(([hd, tx, edge, fill], i) => {
    const y = y0 + i * 148; card(o, 420, y, 430, 130, hd, fill, edge);
    lines(o, 440, y + 66, [tx], 395, { size: 17, lh: 1.38 });
  });
  return finish(o, y0 + h, 'Diamond: structure explains properties', ['Diamond is a giant covalent structure. It is an element, not a compound.']);
}
export const figures = [{
  name: '01-diamond-structure-properties', after: '## Properties explained', svg: fig(),
  alt: 'Left: a 2D diagram of part of the diamond structure, one carbon atom bonded to four others with dashed lines showing the network continues. Right: three properties and their explanations. Very hard, because each atom is held by four strong covalent bonds in a rigid 3D network. Very high melting point, because many strong covalent bonds must be broken, needing a very large amount of energy. Does not conduct electricity, because all outer electrons are used in bonds so no delocalised electrons or ions are free to move.',
  caption: 'Diamond: four covalent bonds per carbon atom in a rigid 3D network explain its properties.' }];
