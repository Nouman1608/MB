import { C, svg, panel, t, rect, ray, rt, make } from '../oxa-phys-helpers.mjs';
const { slug, figures, add } = make('oxfordaqa-a-level-physics-9630-nuclear-fusion');
export { slug, figures };

{
  let b = panel(30, 100, 840, 520);
  const row = (y, head, eq, fill = C.cream) => rect(70, y, 760, 74, fill, C.olive, 2.5, 10) + t(95, y + 30, head, { size: 17, weight: 700, fill: C.olive }) + rt(95, y + 58, eq, { size: 24, weight: 700 });
  b += row(130, 'Step 1', '^{1}H + ^{1}H → ^{2}H + e^{+} + ν');
  b += ray(450, 207, 450, 235, C.ink, 3);
  b += row(238, 'Step 2', '^{2}H + ^{1}H → ^{3}He + γ');
  b += ray(450, 315, 450, 343, C.ink, 3);
  b += row(346, 'Step 3', '^{3}He + ^{3}He → ^{4}He + 2 ^{1}H');
  b += rect(70, 450, 760, 74, C.teal, C.tealDark, 2.5, 10) + t(95, 480, 'Overall', { size: 17, weight: 700, fill: C.tealDark }) + rt(95, 508, '4 ^{1}H → ^{4}He + 2e^{+} + 2ν   (26.7 MeV released)', { size: 24, weight: 700 });
  b += t(450, 556, 'Step 3 has the highest Coulomb barrier: it fuses two nuclei of charge +2e.', { size: 16, fill: C.muted, anchor: 'middle' }) + t(450, 584, 'e+ = positron, ν = neutrino, γ = gamma photon', { size: 16, fill: C.muted, anchor: 'middle' });
  add('01-solar-hydrogen-cycle',
    svg(900, 650, 'The solar hydrogen cycle', b),
    'The solar hydrogen cycle in three steps: hydrogen-1 plus hydrogen-1 gives hydrogen-2, a positron and a neutrino; hydrogen-2 plus hydrogen-1 gives helium-3 and a gamma photon; helium-3 plus helium-3 gives helium-4 and two hydrogen-1 nuclei. Overall four hydrogen-1 nuclei become helium-4, two positrons and two neutrinos, releasing 26.7 MeV.',
    'The solar hydrogen cycle in three steps, turning four hydrogen nuclei into one helium-4 nucleus and releasing 26.7 MeV.',
    '## The solar hydrogen cycle');
}
