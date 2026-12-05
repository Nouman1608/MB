import { C, svg, panel, t, line, dash, dot, baseAxes, ray, path, rt, make } from '../oxa-phys-helpers.mjs';
const { slug, figures, add } = make('oxfordaqa-a-level-physics-9630-mass-and-energy');
export { slug, figures };

{
  const ox = 110, oy = 430, sxA = 2.8, syE = 28; // px per unit A, px per MeV
  const P = (A, E) => [ox + A * sxA, oy - E * syE];
  const [x1, y1] = P(1, 0), [x4, y4] = P(4, 7.1), [x56, y56] = P(56, 8.8), [xu, yu] = P(238, 7.6);
  let b = panel(30, 100, 840, 480);
  b += baseAxes(ox, oy, 700, 290, 'A (nucleon number)', 'binding energy per nucleon');
  b += `<path d="M${x1},${y1} L${x4},${y4} Q${P(20, 8.6)[0]},${P(20, 8.6)[1]} ${x56},${y56} Q${P(130, 8.7)[0]},${P(130, 8.7)[1]} ${xu},${yu}" fill="none" stroke="${C.rust}" stroke-width="4.5" stroke-linecap="round"/>`;
  b += dash(ox, y56, x56, y56, C.muted, 2);
  b += dot(x4, y4, C.mustard, 7) + dot(x56, y56, C.mustard, 8) + dot(xu, yu, C.mustard, 7);
  b += t(x4 + 16, y4 + 22, 'helium-4: about 7.1 MeV', { size: 16, weight: 700 });
  b += t(x56 - 40, y56 - 22, 'peak: about 8.8 MeV near A = 56', { size: 16, weight: 700 });
  b += t(xu - 6, yu + 36, 'uranium: about 7.6 MeV', { size: 16, weight: 700, anchor: 'end' });
  b += t(ox - 12, y56 + 6, '8.8', { size: 16, weight: 700, anchor: 'end' });
  b += ray(x4 + 20, 345, x56 - 14, 345, C.tealDark, 3.5) + t(x4 + 30, 375, 'fusion releases energy', { size: 16, weight: 700, fill: C.tealDark });
  b += ray(xu - 40, 345, x56 + 14, 345, C.olive, 3.5) + t(xu - 40, 375, 'fission releases energy', { size: 16, weight: 700, fill: C.olive, anchor: 'end' });
  b += t(450, 520, 'Schematic curve, MeV per nucleon, using the values in the notes.', { size: 16, fill: C.muted, anchor: 'middle' });
  b += t(450, 548, 'Higher binding energy per nucleon: more tightly bound, more stable.', { size: 17, fill: C.muted, anchor: 'middle' });
  add('01-binding-energy-curve',
    svg(900, 610, 'Binding energy per nucleon', b),
    'A schematic graph of binding energy per nucleon against nucleon number. The curve rises steeply to helium-4 at about 7.1 MeV, peaks at about 8.8 MeV near nucleon number 56, then falls slowly to about 7.6 MeV for uranium. Fusion of light nuclei to the left of the peak releases energy, and fission of heavy nuclei to the right of the peak releases energy.',
    'The binding energy per nucleon curve: fusion releases energy to the left of the peak near A = 56 and fission releases energy to the right.',
    '## The binding energy per nucleon curve');
}
