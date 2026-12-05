import { C, svg, panel, t, line, dash, dot, baseAxes, rt, make } from '../oxa-phys-helpers.mjs';
const { slug, figures, add } = make('oxfordaqa-a-level-physics-9630-the-young-modulus-oxfordaqa');
export { slug, figures };

{
  let b = panel(30, 100, 270, 420) + panel(315, 100, 270, 420) + panel(600, 100, 270, 420);
  const spec = [
    [30, 'stress against strain', 'strain', 'stress', 'gradient = E', ['E = gradient']],
    [315, 'force against extension', 'extension', 'force', 'gradient = EA/L', ['E = gradient × L/A']],
    [600, 'extension against force', 'force', 'extension', 'gradient = L/(EA)', ['E = L/(A × gradient)']],
  ];
  spec.forEach(([px, title, xl, yl, grad, eq]) => {
    const ox = px + 50, oy = 400;
    b += t(px + 135, 140, title, { size: 17, weight: 700, anchor: 'middle' });
    b += baseAxes(ox, oy, 200, 210, '', yl);
    b += t(ox + 100, oy + 34, xl, { size: 16, weight: 700, anchor: 'middle' });
    b += line(ox, oy, ox + 170, oy - 160, C.rust, 4.5);
    b += dot(ox + 50, oy - 47, C.mustard, 6) + dot(ox + 150, oy - 141, C.mustard, 6);
    b += t(px + 135, 468, grad, { size: 18, weight: 700, anchor: 'middle', fill: C.tealDark });
    b += t(px + 135, 498, eq[0], { size: 18, weight: 700, anchor: 'middle', fill: C.tealDark });
  });
  b += t(450, 552, 'Use only the straight part, and two points far apart.', { size: 17, fill: C.muted, anchor: 'middle' });
  add('01-young-modulus-gradients',
    svg(900, 580, 'Young modulus from three graphs', b),
    'Three straight-line graphs. Stress against strain has gradient E, so E equals the gradient. Force against extension has gradient EA over L, so E equals the gradient times L over A. Extension against force has gradient L over EA, so E equals L over A times the gradient. Only the straight part is used, with two points far apart.',
    'Three ways to read E from a graph: stress against strain, force against extension, and extension against force.',
    '## Finding E from a stress-strain graph');
}
