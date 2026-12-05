import { C, svg, panel, t, line, dash, dot, baseAxes, rt, make } from '../oxa-phys-helpers.mjs';
const { slug, figures, add } = make('oxfordaqa-a-level-physics-9630-electromotive-force-and-internal-resistance-oxfordaqa');
export { slug, figures };

{
  const ox = 120, oy = 430, ey = 240, ix = 300;
  let b = panel(30, 100, 540, 440) + panel(590, 100, 280, 440);
  b += baseAxes(ox, oy, 400, 290, 'I', 'V');
  b += line(ox, oy - ey, ox + ix, oy, C.rust, 5);
  b += dot(ox, oy - ey, C.mustard, 8) + dot(ox + ix, oy, C.mustard, 8);
  b += t(ox - 14, oy - ey + 7, 'ε', { size: 24, weight: 700, anchor: 'end' });
  b += rt(ox + ix, oy + 34, 'ε/r', { size: 21, weight: 700, anchor: 'middle' });
  b += rt(ox + 60, oy - ey - 24, 'V = ε − Ir', { size: 20, weight: 700, fill: C.rust });
  b += t(ox + 205, oy - 150, 'gradient = −r', { size: 19, weight: 700, fill: C.tealDark });
  b += t(ox + 205, oy - 124, '(a straight line)', { size: 15, fill: C.muted });
  b += t(ox + ix + 14, oy - 22, 'I = ε/r when R = 0', { size: 15, fill: C.muted });
  // right panel
  b += t(730, 140, 'Source with internal resistance', { size: 17, weight: 700, anchor: 'middle' });
  b += rt(730, 190, 'ε = I(R + r)', { size: 22, weight: 700, anchor: 'middle' });
  b += rt(730, 226, 'V = ε − Ir', { size: 22, weight: 700, anchor: 'middle' });
  b += t(730, 276, 'Ir = lost volts:', { size: 17, weight: 700, anchor: 'middle', fill: C.rust });
  b += t(730, 300, 'energy per coulomb', { size: 16, anchor: 'middle' }) + t(730, 322, 'transferred to heating', { size: 16, anchor: 'middle' }) + t(730, 344, 'inside the source', { size: 16, anchor: 'middle' });
  b += t(730, 394, 'Open circuit: no current,', { size: 16, anchor: 'middle' }) + t(730, 416, 'terminal pd = emf', { size: 16, anchor: 'middle' });
  b += t(730, 466, 'Smaller R → larger I →', { size: 16, anchor: 'middle', fill: C.tealDark }) + t(730, 488, 'larger Ir → smaller V', { size: 16, anchor: 'middle', fill: C.tealDark });
  add('01-v-i-graph-emf-internal-resistance',
    svg(900, 570, 'Terminal pd against current', b),
    'Graph of terminal pd V against current I for a source with internal resistance: a straight line V = ε − Ir with intercept ε on the V axis, gradient −r, and an intercept ε/r on the I axis (the short-circuit current when R = 0). Side panel: ε = I(R + r); V = ε − Ir; Ir is the lost volts; at open circuit there is no current and terminal pd equals emf; a smaller R gives a larger I, a larger Ir and a smaller V.',
    'A V–I graph for a cell: the intercept on the V axis is the emf, the gradient is −r, and the lost volts Ir make the terminal pd fall as the current rises.',
    '## Internal resistance and lost volts');
}
