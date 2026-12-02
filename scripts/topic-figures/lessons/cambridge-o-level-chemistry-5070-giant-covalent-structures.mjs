// Figure for Cambridge O Level Chemistry 5070, Giant covalent structures: diamond, graphite and silicon(IV) oxide.
import { C, t, tc, rect, line, dash, circ, atom, tbl, finish } from './_o-level-chem-helpers.mjs';
export const slug = 'cambridge-o-level-chemistry-5070-giant-covalent-structures';
function ext(o, x, y, dx, dy) { const sx = Math.sign(dx), sy = Math.sign(dy); o.push(dash(x + sx * 12, y + sy * 9, x + sx * 38, y + sy * 28, C.muted, 2.5)); }
function fig() {
  const o = [];
  const w = 256, gap = 16;
  ['Diamond', 'Graphite', 'Silicon(IV) oxide'].forEach((h, i) => {
    const x = 50 + i * (w + gap);
    o.push(rect(x, 100, w, 200, '#ffffff', C.panelEdge, 2.5, 14));
    o.push(tc(x + w / 2, 128, h, { size: 18, weight: 700, fill: C.tealDark }));
  });
  // diamond: C with 4 neighbours
  let cx = 50 + w / 2, cy = 210;
  [[-52, -38], [52, -38], [-52, 38], [52, 38]].forEach(([dx, dy]) => { o.push(line(cx, cy, cx + dx, cy + dy, C.ink, 3)); ext(o, cx + dx, cy + dy, Math.sign(dx) * 20, Math.sign(dy) * 15); });
  [[-52, -38], [52, -38], [-52, 38], [52, 38]].forEach(([dx, dy]) => atom(o, cx + dx, cy + dy, 'C', 13, C.cream, 14));
  atom(o, cx, cy, 'C', 15, C.cream, 15);
  o.push(tc(cx, 288, '4 bonds per C: tetrahedral, 3D', { size: 14 }));
  // graphite: one hexagonal ring in a flat layer
  cx = 50 + (w + gap) + w / 2; cy = 205;
  const pts = [0, 1, 2, 3, 4, 5].map((k) => [cx + 40 * Math.cos((Math.PI / 3) * k + Math.PI / 6), cy + 40 * Math.sin((Math.PI / 3) * k + Math.PI / 6)]);
  pts.forEach(([x, y], k) => { const [x2, y2] = pts[(k + 1) % 6]; o.push(line(x, y, x2, y2, C.ink, 3)); });
  pts.forEach(([x, y]) => { const ax = x - cx, ay = y - cy; o.push(line(x, y, x + ax * 0.55, y + ay * 0.55, C.ink, 3)); });
  pts.forEach(([x, y]) => atom(o, x, y, 'C', 12, C.cream, 13));
  o.push(tc(cx, 288, '3 bonds per C: flat hexagonal layers', { size: 14 }));
  // SiO2: Si with four O
  cx = 50 + 2 * (w + gap) + w / 2; cy = 210;
  [[-52, -38], [52, -38], [-52, 38], [52, 38]].forEach(([dx, dy]) => { o.push(line(cx, cy, cx + dx, cy + dy, C.ink, 3)); ext(o, cx + dx, cy + dy, Math.sign(dx) * 20, Math.sign(dy) * 15); });
  [[-52, -38], [52, -38], [-52, 38], [52, 38]].forEach(([dx, dy]) => atom(o, cx + dx, cy + dy, 'O', 13, '#f3d9c8', 14));
  atom(o, cx, cy, 'Si', 17, C.teal, 14);
  o.push(tc(cx, 288, '4 bonds per Si; 2 per O', { size: 14 }));
  const y = tbl(o, ['', 'Diamond', 'Graphite', 'Silicon(IV) oxide'], [170, 190, 220, 220], [
    ['Delocalised electrons', 'none', '1 per C, move along layers', 'none'],
    ['Weak forces', 'none', 'between layers', 'none'],
    ['Hard or soft', 'very hard', 'soft, slippery', 'very hard'],
    ['Conducts?', 'no', 'yes', 'no'],
    ['Melting point', 'very high', 'very high', 'very high'],
  ], { x0: 50, y0: 320, size: 15 });
  return finish(o, y, 'Three giant covalent structures', ['Giant covalent: a 3D network of atoms joined by strong covalent bonds, with no separate molecules. Dashed lines show the network continuing. Melting means breaking many strong covalent bonds.']);
}
export const figures = [{
  name: '01-giant-covalent-structures', after: '## Diamond and graphite compared', notesAfter: '## Structures in one table',
  check: ['delocalised', 'hexagonal', 'tetrahedral'], svg: fig(),
  alt: 'Three small structure diagrams and a comparison table. Diamond: each carbon has 4 bonds in a tetrahedral 3D network. Graphite: each carbon has 3 bonds in flat hexagonal layers. Silicon(IV) oxide: 4 bonds per silicon and 2 per oxygen in a 3D network. Table: diamond has no delocalised electrons, no weak forces, is very hard, does not conduct and has a very high melting point. Graphite has 1 delocalised electron per carbon that moves along the layers, weak forces between layers, is soft and slippery, conducts and has a very high melting point. Silicon(IV) oxide has no delocalised electrons, no weak forces, is very hard, does not conduct and has a very high melting point.',
  caption: 'Diamond, graphite and silicon(IV) oxide: structure, delocalised electrons and properties.' }];
