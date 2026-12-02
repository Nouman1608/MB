import { C, svg, panel, t, tl, line, dash, dot, rect, circ, ray, box, make } from '../aqa-a-physics-helpers.mjs';
const { slug, figures, add } = make('aqa-a-level-physics-7408-wave-particle-duality');
export { slug, figures };

// 01 electron diffraction rings
{
  let s = panel(30, 110, 840, 400);
  const cy = 300;
  // electron gun, graphite, screen
  s += rect(60, cy - 36, 80, 72, C.tealLight, C.tealDark, 2.5) + t(100, cy - 2, 'electron', { size: 15, weight: 700, anchor: 'middle' }) + t(100, cy + 18, 'gun', { size: 15, weight: 700, anchor: 'middle' });
  s += ray(140, cy, 300, cy, C.ink, 4);
  s += rect(300, cy - 70, 10, 140, C.muted, C.ink, 2) + t(305, cy - 82, 'thin graphite', { size: 16, weight: 700, anchor: 'middle' });
  // diffracted cones
  for (const [h, col] of [[60, C.rust], [110, C.tealDark]]) { s += line(310, cy, 520, cy - h, col, 2.5) + line(310, cy, 520, cy + h, col, 2.5); }
  s += ray(310, cy, 520, cy, C.ink, 3);
  s += rect(520, cy - 140, 12, 280, '#d9dfe6', C.ink, 2) + t(526, cy + 164, 'fluorescent screen', { size: 16, weight: 700, anchor: 'middle' });
  // ring patterns seen face-on: lower and higher p.d.
  s += t(715, 150, 'screen seen face-on', { size: 16, fill: C.muted, anchor: 'middle' });
  s += circ(640, 250, 36, 'none', C.rust, 5) + circ(640, 250, 72, 'none', C.rust, 5);
  s += t(640, 365, 'lower p.d.:', { size: 17, weight: 700, anchor: 'middle', fill: C.rust }) + t(640, 387, 'larger rings', { size: 17, weight: 700, anchor: 'middle', fill: C.rust });
  s += circ(790, 250, 14, 'none', C.tealDark, 5) + circ(790, 250, 30, 'none', C.tealDark, 5);
  s += t(790, 365, 'higher p.d.:', { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark }) + t(790, 387, 'smaller rings', { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark });
  s += box(30, 525, 840, 100, ['Electrons behave as waves: λ = h/p. A higher p.d. gives greater speed and momentum,', 'so a shorter wavelength, less diffraction and smaller rings.'], { size: 17, weight: 600, lh: 30 });
  add('01-electron-diffraction',
    svg(900, 650, 'Electron diffraction through graphite', s),
    'An electron gun fires a beam through a thin sheet of graphite onto a fluorescent screen, where the diffracted electrons make concentric rings. This shows that electrons behave as waves. At a lower accelerating p.d. the rings are larger. At a higher p.d. the electrons have more momentum, a shorter wavelength and less diffraction, so the rings are smaller.',
    'Electrons passing through thin graphite make diffraction rings, showing wave behaviour; a higher accelerating p.d. gives a shorter wavelength and smaller rings.',
    '## 3.12.2.5 Wave-particle duality');
}
