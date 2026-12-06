import { C, svg, panel, t, rt, poly, ray, dash, dot, line, make, rect } from '../cam-phys-helpers.mjs';
const { slug, figures, add } = make('cambridge-a-level-physics-9702-a-energy-and-momentum-of-a-photon');
export { slug, figures };
{
  let b = panel(30, 100, 840, 200) + panel(30, 320, 840, 250);
  b += t(450, 134, 'Photon energy depends on wavelength: E = hc/λ', { size: 19, weight: 700, anchor: 'middle' });
  // spectrum strip 400..700 nm
  const x0 = 140, x1 = 760, y0 = 160, h = 50;
  const stops = ['#6a3cb0', '#2a5aa8', '#2f8f7a', '#d4b12a', '#d97b2a', '#b8352b'];
  b += `<defs><linearGradient id="spec" x1="0" x2="1">${stops.map((c, i) => `<stop offset="${(i / 5) * 100}%" stop-color="${c}"/>`).join('')}</linearGradient></defs>`;
  b += `<rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${h}" fill="url(#spec)" stroke="${C.ink}" stroke-width="2.5"/>`;
  b += t(x0, y0 + h + 28, 'violet light, 400 nm', { size: 16, weight: 700, anchor: 'start' }) + t(x0, y0 + h + 52, 'E = 3.1 eV', { size: 15, anchor: 'start' });
  b += t(x1, y0 + h + 28, 'red light, 700 nm', { size: 16, weight: 700, anchor: 'end' }) + t(x1, y0 + h + 52, 'E = 1.8 eV', { size: 15, anchor: 'end' });
  b += t(450, y0 + h + 28, 'shorter λ: more energy per photon', { size: 15, fill: C.muted, anchor: 'middle' });
  // beam on surface
  b += t(450, 354, 'A beam of power P exerts a force on a surface', { size: 19, weight: 700, anchor: 'middle' });
  // absorbing
  b += rect(200, 400, 40, 120, '#cbbf9f', C.ink, 2.5) + ray(80, 460, 196, 460, C.rust, 4.5);
  b += t(120, 440, 'beam, power P', { size: 15, weight: 700, anchor: 'middle' });
  b += t(220, 548, 'absorbed: force = P/c', { size: 17, weight: 700, anchor: 'middle' });
  // reflecting
  b += rect(600, 400, 40, 120, '#cbbf9f', C.ink, 2.5) + ray(480, 440, 596, 440, C.rust, 4.5) + ray(596, 480, 480, 480, C.rust, 4.5);
  b += t(660, 460, 'mirror', { size: 15, weight: 700, anchor: 'start' });
  b += t(620, 548, 'reflected: force = 2P/c', { size: 17, weight: 700, anchor: 'middle' });
  add('01-photon-energy-and-beam-force',
    svg(900, 600, 'Energy and momentum of a photon', b),
    'Top: the visible spectrum from violet at 400 nanometres to red at 700 nanometres, with photon energies of 3.1 electronvolts for violet and 1.8 electronvolts for red. Bottom: a beam of power P striking an absorbing surface, with force P over c, and a beam reflected from a mirror, with force 2P over c.',
    'A photon has energy E = hc/λ, so violet photons carry more energy than red. A beam of power P gives a force P/c on an absorbing surface and 2P/c on a reflecting one, because each photon has momentum E/c.',
    '## E = hf and its partners');
}
