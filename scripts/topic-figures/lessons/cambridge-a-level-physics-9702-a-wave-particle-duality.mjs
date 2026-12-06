import { C, svg, panel, t, rt, poly, ray, dash, dot, line, make, rect, circ } from '../cam-phys-helpers.mjs';
const { slug, figures, add } = make('cambridge-a-level-physics-9702-a-wave-particle-duality');
export { slug, figures };
{
  let b = panel(30, 100, 840, 470);
  b += t(450, 138, 'Electron diffraction tube', { size: 19, weight: 700, anchor: 'middle' });
  b += `<rect x="70" y="220" width="690" height="190" rx="24" fill="#f7fbfa" stroke="${C.ink}" stroke-width="3"/>`;
  // filament
  b += poly([[100, 300], [112, 285], [124, 315], [136, 285], [148, 315], [160, 300]], C.rust, 3.5);
  // anode
  b += rect(215, 250, 12, 130, '#cbbf9f', C.ink, 2.5);
  b += ray(165, 315, 208, 315, C.blue, 3.5);
  b += ray(232, 315, 355, 315, C.blue, 3.5);
  // graphite
  b += rect(380, 250, 10, 130, '#8d8a7a', C.ink, 2.5);
  // diffracted cone to screen
  b += dash(390, 315, 632, 270, C.blue, 2.5) + dash(390, 315, 632, 360, C.blue, 2.5) + ray(390, 315, 630, 315, C.blue, 3.5);
  // screen
  b += rect(640, 245, 12, 140, '#d8efe9', C.ink, 2.5);
  // rings seen on the screen (face-on, to the right)
  b += circ(812, 315, 44, 'none', C.mustard, 5) + circ(812, 315, 24, 'none', C.mustard, 5) + dot(812, 315, C.mustard, 8);
  b += t(120, 440, 'heated filament', { size: 15, weight: 700, anchor: 'middle' }) + t(120, 460, 'releases electrons', { size: 14, anchor: 'middle' });
  b += t(222, 440, 'anode at', { size: 15, weight: 700, anchor: 'middle' }) + t(222, 460, 'high p.d.', { size: 15, weight: 700, anchor: 'middle' });
  b += t(385, 440, 'thin graphite', { size: 15, weight: 700, anchor: 'middle' }) + t(385, 460, '(polycrystalline)', { size: 14, anchor: 'middle' });
  b += t(646, 440, 'fluorescent', { size: 15, weight: 700, anchor: 'middle' }) + t(646, 460, 'screen', { size: 15, weight: 700, anchor: 'middle' });
  b += t(812, 400, 'pattern seen', { size: 15, weight: 700, anchor: 'middle' }) + t(812, 420, 'on the screen', { size: 15, weight: 700, anchor: 'middle' });
  b += t(450, 260, 'vacuum', { size: 15, fill: C.muted, anchor: 'middle' });
  b += t(450, 520, 'rings are a diffraction pattern, so electrons behave as waves: λ = h/p', { size: 16, weight: 700, anchor: 'middle' });
  b += t(450, 548, 'a higher accelerating p.d. gives a shorter λ and smaller rings', { size: 15, fill: C.muted, anchor: 'middle' });
  add('01-electron-diffraction-tube',
    svg(900, 600, 'Electron diffraction', b),
    'Schematic of an electron diffraction tube in a vacuum: a heated filament releases electrons that are accelerated through an anode at high potential difference, pass through a thin polycrystalline graphite sheet, and strike a fluorescent screen where a bright central spot surrounded by concentric rings appears.',
    'Electrons accelerated through a high p.d. and passed through thin graphite form a central spot with concentric rings on the screen, a diffraction pattern that shows electrons behave as waves with λ = h/p.',
    '## Electron diffraction: the evidence for matter waves');
}
