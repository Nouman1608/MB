import { C, svg, panel, t, line, rect, ray, rt, make } from '../oxa-phys-helpers.mjs';
const { slug, figures, add } = make('oxfordaqa-a-level-physics-9630-use-of-si-units-and-their-prefixes-oxfordaqa');
export { slug, figures };

{
  const items = [['T', '12'], ['G', '9'], ['M', '6'], ['k', '3'], ['unit', '0'], ['c', '−2'], ['m', '−3'], ['μ', '−6'], ['n', '−9'], ['p', '−12'], ['f', '−15']];
  let b = panel(30, 100, 840, 480);
  b += t(450, 140, 'Prefix ladder: the power of ten each prefix stands for', { size: 19, weight: 700, anchor: 'middle' });
  items.forEach(([s, p], i) => {
    const x = 54 + i * 72, u = s === 'unit';
    b += rect(x, 165, 68, 90, u ? C.tealLight : C.sand, u ? C.tealDark : C.panelEdge, 2.5, 8);
    b += t(x + 34, 205, s, { size: u ? 20 : 28, weight: 700, anchor: 'middle', fill: u ? C.tealDark : C.ink });
    b += rt(x + 34, 240, `10^{${p}}`, { size: 19, weight: 700, anchor: 'middle' });
  });
  b += ray(60, 290, 332, 290, C.rust, 3) + ray(500, 290, 840, 290, C.rust, 3);
  b += t(196, 322, 'each step is a factor of 1000', { size: 16, weight: 700, anchor: 'middle', fill: C.rust });
  b += t(670, 322, 'each step is a factor of 1000', { size: 16, weight: 700, anchor: 'middle', fill: C.rust });
  b += rt(450, 365, 'c (10^{−2}) is the one prefix off the 1000 steps.', { size: 17, fill: C.muted, anchor: 'middle' });
  b += line(60, 395, 840, 395, C.panelEdge, 2);
  b += t(450, 428, 'Squared and cubed units: square or cube the power of ten too', { size: 19, weight: 700, anchor: 'middle' });
  b += rt(120, 470, 'cm^{2} → m^{2}:  10^{−4}', { size: 20, weight: 700, fill: C.tealDark });
  b += rt(120, 510, 'mm^{2} → m^{2}:  10^{−6}', { size: 20, weight: 700, fill: C.tealDark });
  b += rt(500, 470, 'cm^{3} → m^{3}:  10^{−6}', { size: 20, weight: 700, fill: C.tealDark });
  b += rt(500, 510, 'mm^{3} → m^{3}:  10^{−9}', { size: 20, weight: 700, fill: C.tealDark });
  b += rt(450, 553, 'The unit itself sits between k and m, so 1 km = 10^{6} mm.', { size: 17, fill: C.muted, anchor: 'middle' });
  add('01-prefix-ladder',
    svg(900, 610, 'SI prefix ladder', b),
    'A row of boxes for the prefixes T, G, M, k, the unit itself, c, m, micro, n, p and f, with powers of ten 12, 9, 6, 3, 0, minus 2, minus 3, minus 6, minus 9, minus 12 and minus 15. Steps from T to k and from m to f are each a factor of 1000, and c is the one prefix off the 1000 steps. Below, conversion factors for squared and cubed units: cm squared to m squared is 10 to the minus 4, mm squared to m squared is 10 to the minus 6, cm cubed to m cubed is 10 to the minus 6, and mm cubed to m cubed is 10 to the minus 9.',
    'The SI prefix ladder from T to f, with the factors for converting squared and cubed units.',
    '## Prefixes and standard form');
}
