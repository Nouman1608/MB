import { C, svg, panel, t, rt, poly, ray, dash, dot, line, make, circ } from '../cam-phys-helpers.mjs';
const { slug, figures, add } = make('cambridge-a-level-physics-9702-a-internal-energy');
export { slug, figures };
{
  let b = '';
  const cols = [[30, 'Solid'], [320, 'Liquid'], [610, 'Gas']];
  for (const [x, n] of cols) b += panel(x, 100, 260, 440) + t(x + 130, 138, n, { size: 20, weight: 700, anchor: 'middle' });
  const mol = (x, y) => circ(x, y, 14, '#dce9e7', C.tealDark, 2.5);
  // solid: regular grid
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) b += mol(80 + i * 40 + 4, 200 + j * 40 + 4);
  // liquid: irregular but close
  const liq = [[360, 215], [398, 205], [440, 225], [480, 212], [372, 255], [415, 250], [458, 268], [497, 252], [352, 300], [392, 295], [432, 305], [476, 303], [510, 296], [380, 338], [425, 345], [468, 340]];
  for (const [x, y] of liq) b += mol(x, y);
  b += ray(398, 205, 420, 190, C.rust, 3) + ray(458, 268, 478, 285, C.rust, 3) + ray(392, 295, 372, 280, C.rust, 3);
  // gas: sparse with long arrows
  const gas = [[650, 205, 30, 28], [765, 235, 32, -22], [700, 330, -32, 26], [775, 345, -10, -36]];
  for (const [x, y, dx, dy] of gas) { b += mol(x, y); b += ray(x + Math.sign(dx) * 16, y + Math.sign(dy) * 12, x + dx * 1.6, y + dy * 1.6, C.rust, 3); }
  for (const [x, l1, l2, l3] of [[160, 'vibrate about', 'fixed positions', 'PE most negative'], [450, 'move past', 'one another', 'PE less negative'], [740, 'free, fast', 'random motion', 'PE close to zero']]) {
    b += t(x, 410, l1, { size: 16, anchor: 'middle' }) + t(x, 432, l2, { size: 16, anchor: 'middle' }) + t(x, 478, l3, { size: 17, weight: 700, fill: C.rust, anchor: 'middle' });
  }
  b += t(450, 575, 'U = random kinetic energy + intermolecular potential energy', { size: 15, fill: C.muted, anchor: 'middle' });
  add('01-molecules-in-each-phase',
    svg(900, 600, 'Internal energy in solids, liquids and gases', b),
    'Three panels of molecules. Solid: molecules in a regular grid, vibrating about fixed positions, potential energy most negative. Liquid: molecules close but irregular, moving past one another, potential energy less negative. Gas: widely spaced molecules with long arrows for free fast random motion, potential energy close to zero.',
    'Internal energy is the sum of the random kinetic and potential energies of the molecules: the potential energy is most negative in a solid, less negative in a liquid and close to zero in a gas.',
    '## Reading the definition phrase by phrase');
}
