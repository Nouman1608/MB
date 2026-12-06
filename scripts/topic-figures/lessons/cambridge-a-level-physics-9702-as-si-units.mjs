import { C, svg, panel, t, rt, ray, rect, make } from '../cam-phys-helpers.mjs';
const { slug, figures, add } = make('cambridge-a-level-physics-9702-as-si-units');
export { slug, figures };
{
  let b = panel(30, 100, 840, 440);
  b += t(450, 138, 'The volt from V = W / Q', { size: 19, weight: 700, anchor: 'middle' });
  b += rect(90, 175, 330, 90, C.sand, C.olive, 2.5) + t(255, 205, 'energy W (joule)', { size: 16, weight: 700, anchor: 'middle' }) + rt(255, 241, 'kg m^{2} s^{-2}', { size: 24, weight: 700, anchor: 'middle' });
  b += rect(480, 175, 330, 90, C.sand, C.olive, 2.5) + t(645, 205, 'charge Q (coulomb)', { size: 16, weight: 700, anchor: 'middle' }) + t(645, 241, 'A s', { size: 24, weight: 700, anchor: 'middle' });
  b += ray(255, 275, 355, 335, C.ink, 3.5) + ray(645, 275, 545, 335, C.ink, 3.5);
  b += t(450, 322, 'divide', { size: 16, weight: 700, anchor: 'middle', fill: C.muted });
  b += rect(190, 345, 520, 90, '#ffffff', C.rust, 3) + t(450, 375, 'potential difference V (volt)', { size: 16, weight: 700, anchor: 'middle' }) + rt(450, 417, 'kg m^{2} s^{-2} / (A s) = kg m^{2} s^{-3} A^{-1}', { size: 22, weight: 700, anchor: 'middle', fill: C.rust });
  b += t(450, 490, 'Replace every quantity by base units, then collect the powers.', { size: 15, fill: C.muted, anchor: 'middle' });
  add('01-volt-from-base-units',
    svg(900, 580, 'The volt from base units', b),
    'Two boxes, energy in kg m squared per second squared and charge in ampere seconds, with arrows down to a result box showing the volt as kg m squared s to the minus three A to the minus one.',
    'The volt is joule per coulomb: kg m² s⁻² divided by A s gives kg m² s⁻³ A⁻¹.',
    '## Building derived units from base units');
}
