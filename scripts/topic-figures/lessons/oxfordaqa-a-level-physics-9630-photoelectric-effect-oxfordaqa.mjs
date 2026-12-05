import { C, svg, panel, t, line, dash, baseAxes, rt, make } from '../oxa-phys-helpers.mjs';
const { slug, figures, add } = make('oxfordaqa-a-level-physics-9630-photoelectric-effect-oxfordaqa');
export { slug, figures };

{
  const ox = 170, oy = 400, g = 0.65;
  let b = panel(30, 100, 840, 480);
  b += baseAxes(ox, oy, 560, 230, '', '');
  b += line(ox, oy, ox, oy + 150, C.ink, 3);
  b += rt(ox + 555, oy + 40, 'frequency f', { size: 18, weight: 700, anchor: 'end' }) + rt(ox - 14, oy - 242, 'E_{k(max)}', { size: 18, weight: 700 });
  for (const [f0, col, lab, n] of [[110, C.rust, 'metal 1', 1], [200, C.tealDark, 'metal 2', 2]]) {
    const x2 = f0 + 190 / g;
    b += dash(ox, oy + g * f0, ox + f0, oy, col, 2.5);
    b += line(ox + f0, oy, ox + x2, oy - 190, col, 4.5);
    b += t(ox + x2 + 10, oy - 182, lab, { size: 17, weight: 700, fill: col });
    b += rt(ox + f0 - 8, oy - 10, 'f_{0,' + n + '}', { size: 17, weight: 700, anchor: 'end', fill: col });
    b += rt(ox - 14, oy + g * f0 + 6, '−ϕ_{' + n + '}', { size: 17, weight: 700, anchor: 'end', fill: col });
  }
  b += t(ox + 20, 215, 'gradient = h for every metal', { size: 19, weight: 700, fill: C.tealDark });
  b += t(200, 566, 'Parallel lines; metal 2 has the larger work function, so its line is shifted to the right.', { size: 16, fill: C.muted });
  add('01-ek-against-frequency',
    svg(900, 610, 'Maximum kinetic energy against frequency', b),
    'A graph of maximum kinetic energy of photoelectrons against frequency for two metals. Both are parallel straight lines with gradient h, the same for every metal. The frequency axis intercept is the threshold frequency f0, and the extrapolated intercept on the energy axis is minus the work function. The metal with the larger work function has its line shifted to the right.',
    'Maximum kinetic energy against frequency: parallel straight lines of gradient h, shifted to the right for a larger work function.',
    '## Comparing metals on one graph');
}
