import { C, svg, panel, t, line, poly, baseAxes, rt, rect, make } from '../oxa-phys-helpers.mjs';
import { badge } from '../style.mjs';
const { slug, figures, add } = make('oxfordaqa-a-level-physics-9630-energy-transfer-by-heating-and-doing-work');
export { slug, figures };

{
  const ox = 110, oy = 400;
  const P = [[0, 0], [110, 90], [200, 90], [330, 190], [430, 190], [560, 280]];
  const px = (p) => [ox + p[0], oy - p[1]];
  let b = panel(30, 100, 840, 480);
  b += baseAxes(ox, oy, 620, 270, 'time t', 'temperature θ');
  const seg = (i, col) => poly([px(P[i]), px(P[i + 1])], col, 5.5);
  b += seg(0, C.rust) + seg(1, C.tealDark) + seg(2, C.rust) + seg(3, C.tealDark) + seg(4, C.rust);
  const bp = [[143, 333], [265, 340], [415, 275], [490, 240], [645, 168]];
  bp.forEach(([x, y], i) => { b += badge(x, y, 14, String(i + 1), i % 2 ? C.teal : C.mustard); });
  // key (right)
  const kx = 150, ky = 140;
  b += t(kx, ky, 'Sloping parts give c', { size: 18, weight: 700, fill: C.rust });
  b += t(kx, ky + 50, 'Flat parts give latent heat l', { size: 18, weight: 700, fill: C.tealDark });
  b += t(kx, ky + 90, '(temperature constant)', { size: 15, fill: C.muted });
  const rows = [[60, 480, '1  solid warms: Q = mcΔθ'], [60, 512, '2  melting: Q = ml (fusion)'], [60, 544, '3  liquid warms: Q = mcΔθ'], [470, 480, '4  boiling: Q = ml (vaporisation)'], [470, 512, '5  gas warms: Q = mcΔθ']];
  for (const [x, y, s] of rows) b += t(x, y, s, { size: 17, weight: 700 });
  add('01-heating-curve',
    svg(900, 610, 'A heating curve', b),
    'Temperature against time for a substance heated at constant power. Five stages: the solid warms (sloping part, Q = mcΔθ); it melts at constant temperature (flat part, Q = ml, latent heat of fusion); the liquid warms (sloping part); it boils at constant temperature (flat part, Q = ml, latent heat of vaporisation); the gas warms (sloping part). Sloping parts give the specific heat capacity c; flat parts give the specific latent heat l.',
    'On a heating curve the sloping parts give the specific heat capacity and the flat parts, where the state changes at constant temperature, give the specific latent heat.',
    '## Reading a heating curve');
}
