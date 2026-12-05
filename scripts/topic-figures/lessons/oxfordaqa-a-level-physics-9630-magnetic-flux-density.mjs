import { C, svg, panel, t, line, dot, baseAxes, rt, make } from '../oxa-phys-helpers.mjs';
const { slug, figures, add } = make('oxfordaqa-a-level-physics-9630-magnetic-flux-density');
export { slug, figures };

{
  let b = panel(30, 100, 400, 400) + panel(470, 100, 400, 400);
  const pts = [0.2, 0.4, 0.6, 0.8];
  for (const [ox, xl, g, lab] of [[90, 'I', 1, 'gradient = BL'], [530, 'L', 1, 'gradient = BI']]) {
    b += baseAxes(ox, 400, 300, 240, xl, 'F');
    b += line(ox, 400, ox + 270, 400 - 200, C.rust, 4.5);
    for (const f of pts) b += dot(ox + 270 * f * 1.2 / 1.2 * 1, 400 - 200 * f, C.mustard, 6);
    b += t(ox + 20, 190, lab, { size: 20, weight: 700, fill: C.tealDark });
  }
  b += rt(230, 150, 'F against I', { size: 18, weight: 700, anchor: 'middle' });
  b += rt(670, 150, 'F against L', { size: 18, weight: 700, anchor: 'middle' });
  b += t(450, 535, 'F = BIL  (wire perpendicular to the field)', { size: 19, weight: 700, fill: C.tealDark, anchor: 'middle' });
  add('01-force-graphs',
    svg(900, 570, 'Force on a wire in a magnetic field', b),
    'Two straight-line graphs through the origin for the force on a wire in a magnetic field. Force F against current I has gradient BL. Force F against length L of wire in the field has gradient BI.',
    'F = BIL gives straight lines through the origin: F against I has gradient BL and F against L has gradient BI.',
    '## Magnetic flux density and the tesla');
}
