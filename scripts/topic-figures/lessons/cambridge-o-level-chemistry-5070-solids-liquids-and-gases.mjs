// Figure for Cambridge O Level Chemistry 5070, Solids, liquids and gases: particle arrangement and a heating curve.
import { C, t, tc, rect, circ, line, path, axes2, finish } from './_o-level-chem-helpers.mjs';
export const slug = 'cambridge-o-level-chemistry-5070-solids-liquids-and-gases';
function fig() {
  const o = [];
  const bx = [50, 322, 594];
  const heads = [['Solid', 'regular lattice, vibrate on the spot'], ['Liquid', 'irregular, close, slide past each other'], ['Gas', 'far apart, random, fast']];
  bx.forEach((x, i) => { o.push(rect(x, 100, 256, 200, '#ffffff', C.panelEdge, 2.5, 14)); o.push(t(x + 14, 128, heads[i][0], { size: 19, weight: 700, fill: C.tealDark })); o.push(t(x + 14, 286, heads[i][1], { size: 13.5, fill: C.muted })); });
  // solid: regular rows touching
  for (let r = 0; r < 4; r++) for (let c = 0; c < 8; c++) o.push(circ(bx[0] + 34 + c * 26, 158 + r * 26, 12, C.teal, C.ink, 1.8));
  // liquid: touching but irregular
  const off = [0, 9, 4, 14, 7];
  for (let r = 0; r < 4; r++) for (let c = 0; c < (r % 2 ? 7 : 8); c++) o.push(circ(bx[1] + 34 + c * 26 + (off[r] % 9) - (r % 2 ? -3 : 0) + (r % 2 ? 11 : 0), 158 + r * 26 + (c % 3) * 2, 12, C.teal, C.ink, 1.8));
  // gas: few particles far apart
  [[40, 160], [120, 190], [190, 150], [70, 240], [160, 250], [215, 215]].forEach(([dx, dy]) => o.push(circ(bx[2] + dx, dy, 12, C.teal, C.ink, 1.8)));
  // heating curve
  o.push(rect(50, 320, 800, 280, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(70, 350, 'Heating curve', { size: 18, weight: 700, fill: C.tealDark }));
  axes2(o, 130, 560, 640, 180, 'Time', 'Temperature');
  const P = [[140, 540], [260, 470], [330, 470], [430, 410], [610, 410], [700, 360]];
  o.push(path('M' + P.map(([x, y]) => `${x},${y}`).join(' L'), { w: 4.5, stroke: C.rust }));
  [[200, 520, 'solid'], [215, 448, 'melting: s + l'], [425, 448, 'liquid'], [520, 392, 'boiling: l + g'], [685, 400, 'gas']].forEach(([x, y, s], i) => o.push(t(x, y, s, { size: 15, weight: 700, anchor: "start" })));
  return finish(o, 600, 'Particles in solids, liquids and gases', ['Sloping parts of the curve: one state, energy raises kinetic energy so temperature rises. Flat parts: two states present, energy overcomes the forces between particles. The boiling plateau is longer than the melting plateau.']);
}
export const figures = [{
  name: '01-particles-and-heating-curve', after: '## Heating and cooling curves', notesAfter: '## Heating curve, section by section',
  check: ['plateau', 'melting', 'boiling'], svg: fig(),
  alt: 'Three particle diagrams and a heating curve. Solid: particles in a regular lattice, very close and touching, vibrating on the spot. Liquid: particles close and touching but in an irregular arrangement, sliding past each other. Gas: particles far apart, random and fast. The heating curve of temperature against time has a sloping solid section, a flat melting plateau where solid and liquid are present, a sloping liquid section, a longer flat boiling plateau where liquid and gas are present, and a sloping gas section.',
  caption: 'Particle arrangements in the three states, and a heating curve with melting and boiling plateaus.' }];
