// Figure for AQA GCSE Chemistry 8462, Giant covalent structures: silicon dioxide network.
import { C, t, tc, line, circ, card, lines, finish } from './_aqa-gcse-chem-8462-helpers.mjs';
export const slug = 'aqa-gcse-chemistry-8462-giant-covalent-structures';
function fig() {
  const o = []; const y0 = 100, h = 420;
  card(o, 50, y0, 470, h, 'Silicon dioxide (part of the network)', C.tealLight, C.tealDark);
  const sx = [150, 260, 370], sy = [225, 350];
  const stub = (x, y, dx, dy) => o.push(`<line x1="${x}" y1="${y}" x2="${x + dx}" y2="${y + dy}" stroke="${C.tealDark}" stroke-width="3" stroke-dasharray="6 6"/>`);
  // Si-O-Si bonds in rows and columns
  sy.forEach((y) => { for (let i = 0; i < 2; i++) o.push(line(sx[i] + 20, y, sx[i + 1] - 20, y, C.ink, 3.5)); });
  sx.forEach((x) => o.push(line(x, sy[0] + 20, x, sy[1] - 20, C.ink, 3.5)));
  // dashed stubs: network continues
  sy.forEach((y) => { stub(sx[0] - 20, y, -34, 0); stub(sx[2] + 20, y, 34, 0); });
  sx.forEach((x) => { stub(x, sy[0] - 20, 0, -34); stub(x, sy[1] + 20, 0, 34); });
  // second dashed stub beyond each end oxygen: each O is also bonded to another Si
  sy.forEach((y) => { stub(sx[0] - 54 - 14, y, -24, 0); stub(sx[2] + 54 + 14, y, 24, 0); });
  sx.forEach((x) => { stub(x, sy[0] - 54 - 14, 0, -24); stub(x, sy[1] + 54 + 14, 0, 24); });
  // atoms
  const oxy = (x, y) => { o.push(circ(x, y, 14, '#f3d9c8', C.rust, 2.5)); o.push(tc(x, y + 6, 'O', { size: 16, weight: 700, fill: C.rust })); };
  sy.forEach((y) => { for (let i = 0; i < 2; i++) oxy((sx[i] + sx[i + 1]) / 2, y); });
  sx.forEach((x) => oxy(x, (sy[0] + sy[1]) / 2));
  // end oxygen atoms on stubs
  sy.forEach((y) => { oxy(sx[0] - 20 - 34, y); oxy(sx[2] + 20 + 34, y); });
  sx.forEach((x) => { oxy(x, sy[0] - 20 - 34); oxy(x, sy[1] + 20 + 34); });
  sx.forEach((x) => sy.forEach((y) => { o.push(circ(x, y, 20, '#dfe9f6', C.blue, 3)); o.push(tc(x, y + 7, 'Si', { size: 18, weight: 700, fill: C.blue })); }));
  lines(o, 70, 468, ['A 2D diagram shows only a small part. The real structure is three-dimensional and continues in all directions.'], 430, { size: 15, lh: 1.35 });
  card(o, 550, y0, 300, h, 'Silicon dioxide, SiO₂', C.cream, C.olive);
  let y = y0 + 66;
  const rows = [['Bonding', 'Each Si is bonded to 4 O; each O is bonded to 2 Si.'], ['Why SiO₂', '4 ÷ 2 = 2 oxygen atoms for each silicon atom.'], ['Found in', 'Sand and quartz.'], ['Melting point', '1710 °C'], ['Conducts?', 'No']];
  rows.forEach(([a, b]) => { y = lines(o, 570, y, [[a, { weight: 700, fill: C.olive }], b], 262, { size: 16, lh: 1.35 }) + 12; });
  return finish(o, y0 + h, 'Silicon dioxide: a giant covalent structure', ['All the atoms are linked by strong covalent bonds, which must be broken to melt it.']);
}
export const figures = [{
  name: '01-silicon-dioxide-network', after: '## Silicon dioxide', svg: fig(),
  alt: 'Left: a 2D diagram of part of the silicon dioxide network, with silicon atoms joined through oxygen atoms and dashed lines showing the network continues. Right: facts about silicon dioxide, SiO₂. Each silicon is bonded to 4 oxygen and each oxygen to 2 silicon, so 4 ÷ 2 gives 2 oxygen atoms for each silicon atom. It is found in sand and quartz, has a melting point of 1710 °C and does not conduct.',
  caption: 'Silicon dioxide: each Si is bonded to 4 O and each O to 2 Si, giving SiO₂ in a giant covalent structure.' }];
