import { C, svg, panel, t, rt, poly, ray, dash, dot, line, make, rect } from '../cam-phys-helpers.mjs';
const { slug, figures, add } = make('cambridge-a-level-physics-9702-a-the-mole');
export { slug, figures };
{
  let b = panel(30, 100, 840, 340);
  b += t(450, 138, 'The conversion chain: 1.00 kg of copper', { size: 19, weight: 700, anchor: 'middle' });
  const boxes = [[70, 'mass m', '1.00 kg'], [350, 'moles n', '15.7 mol'], [630, 'particles N', '9.48 × 10²⁴ atoms']];
  for (const [x, a, v] of boxes) b += rect(x, 190, 200, 120, '#dce9e7', C.tealDark, 3.5) + t(x + 100, 238, a, { size: 20, weight: 700, anchor: 'middle' }) + t(x + 100, 278, v, { size: 17, weight: 700, fill: C.rust, anchor: 'middle' });
  b += ray(272, 236, 346, 236, C.ink, 4) + t(309, 218, '÷ M', { size: 19, weight: 700, anchor: 'middle' });
  b += ray(346, 276, 272, 276, C.ink, 4) + t(309, 304, '× M', { size: 19, weight: 700, anchor: 'middle' });
  b += ray(552, 236, 626, 236, C.ink, 4) + rt(589, 218, '× N_{A}', { size: 19, weight: 700, anchor: 'middle' });
  b += ray(626, 276, 552, 276, C.ink, 4) + rt(589, 304, '÷ N_{A}', { size: 19, weight: 700, anchor: 'middle' });
  b += rt(450, 372, 'M = 0.0635 kg mol⁻¹   ·   N_{A} = 6.02 × 10²³ mol⁻¹', { size: 16, weight: 700, anchor: 'middle' });
  b += t(450, 408, 'keep m and M in matching units: 63.5 g mol⁻¹ = 0.0635 kg mol⁻¹', { size: 15, fill: C.muted, anchor: 'middle' });
  add('01-mass-moles-particles-chain',
    svg(900, 470, 'From mass to moles to particles', b),
    'Three boxes in a row: mass m of 1.00 kg, moles n of 15.7 mol, and particles N of 9.48 times ten to the 24 atoms. Arrows labelled divide by M and multiply by Avogadro constant lead to the right, with the reverse operations on arrows leading back to the left.',
    'Divide the mass by the molar mass to get moles, then multiply by the Avogadro constant to get particles: 1.00 kg of copper is 15.7 mol, or 9.48 × 10²⁴ atoms.',
    '## The three linked quantities');
}
