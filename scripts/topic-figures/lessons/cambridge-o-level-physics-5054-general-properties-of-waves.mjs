// Figures for Cambridge O Level Physics 5054, General properties of waves (3.1). Labelled transverse wave, no data.
import { C, svg, panel, t, arrow, path } from '../style.mjs';
import { dash, line, dot, rect, note } from '../shapes.mjs';

export const slug = 'cambridge-o-level-physics-5054-general-properties-of-waves';
const W = 900;

function wave() {
  const o = [];
  const x0 = 100, lam = 150, A = 80, y0 = 320;
  const pts = [];
  for (let x = x0; x <= x0 + 4 * lam; x += 3) pts.push([x, y0 - A * Math.cos((2 * Math.PI * (x - x0)) / lam)]);
  o.push(dash(70, y0, 770, y0, C.muted, 2));
  o.push(t(722, y0 + 22, 'mean position', { size: 15, fill: C.muted }));
  o.push(`<polyline points="${pts.map((p) => p.map((v) => v.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="${C.blue}" stroke-width="5" stroke-linejoin="round"/>`);
  for (let k = 0; k < 5; k++) o.push(dot(x0 + k * lam, y0 - A, C.mustard, 7));
  for (let k = 0; k < 5; k++) o.push(t(x0 + k * lam, y0 - A - 16, String(k + 1), { size: 15, weight: 700, anchor: 'middle', fill: C.olive }));
  o.push(t(x0 + lam * 1.5, y0 + A + 30, 'trough', { size: 17, weight: 700, anchor: 'middle' }));
  o.push(t(x0 + lam * 0.5, y0 - A - 40, 'crest', { size: 17, weight: 700, anchor: 'middle' }));
  o.push(arrow(x0 + lam * 0.5, y0 - A - 34, x0 + 4, y0 - A - 12, { color: C.ink, marker: 'ah', w: 2 }));
  // wavelength: crest 2 to crest 3
  o.push(arrow(x0 + lam, 170, x0 + 2 * lam, 170, { color: C.rust, marker: 'ahR', w: 3 }));
  o.push(arrow(x0 + 2 * lam, 170, x0 + lam, 170, { color: C.rust, marker: 'ahR', w: 3 }));
  o.push(dash(x0 + lam, 170, x0 + lam, y0 - A - 28, C.rust, 1.5));
  o.push(dash(x0 + 2 * lam, 170, x0 + 2 * lam, y0 - A - 28, C.rust, 1.5));
  o.push(t(x0 + 1.5 * lam, 156, 'wavelength λ', { size: 18, weight: 700, anchor: 'middle', fill: C.rust }));
  // amplitude: mean position to crest 4
  o.push(arrow(x0 + 3 * lam, y0, x0 + 3 * lam, y0 - A + 6, { color: C.tealDark, marker: 'ahT', w: 3 }));
  o.push(t(x0 + 3 * lam, y0 - A - 40, 'amplitude', { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark }));
  // first crest to fifth crest = 4 wavelengths
  o.push(arrow(x0, 482, x0 + 4 * lam, 482, { color: C.ink, marker: 'ah', w: 2.5 }));
  o.push(arrow(x0 + 4 * lam, 482, x0, 482, { color: C.ink, marker: 'ah', w: 2.5 }));
  o.push(dash(x0, y0 - A + 12, x0, 482, C.muted, 1.5));
  o.push(dash(x0 + 4 * lam, y0 - A + 12, x0 + 4 * lam, 482, C.muted, 1.5));
  o.push(t(x0 + 2 * lam, 468, 'first crest to fifth crest = 4 wavelengths', { size: 16, weight: 700, anchor: 'middle' }));
  // direction of travel and vibration
  o.push(arrow(740, 130, 840, 130, { color: C.ink, marker: 'ah', w: 4 }));
  o.push(t(790, 112, 'energy travels', { size: 16, weight: 700, anchor: 'middle' }));
  o.push(arrow(820, 270, 820, 190, { color: C.ink, marker: 'ah', w: 3 }));
  o.push(arrow(820, 190, 820, 270, { color: C.ink, marker: 'ah', w: 3 }));
  o.push(t(820, 296, 'vibration', { size: 16, weight: 700, anchor: 'middle' }));
  o.push(t(820, 315, 'at right angles', { size: 15, anchor: 'middle', fill: C.muted }));
  const n = note(60, 516, 780, [
    'Amplitude is measured from the mean position, not from crest to trough.',
    ['v = f λ; count wavelengths, not crests.', { fill: C.tealDark, weight: 700 }],
  ], { head: false });
  o.push(n.svg);
  return svg(W, 516 + n.height + 36, 'Features of a transverse wave', o.join('\n'));
}

export const figures = [
  { name: '01-wave-features', after: '## Wave features', svg: wave(),
    alt: 'A transverse wave drawn about a dashed mean position with five numbered crests. One wavelength is marked from crest to crest, the amplitude from the mean position to a crest, and a trough is labelled. The first crest to the fifth crest spans four wavelengths. Energy travels along the wave while the vibration is at right angles to it.',
    caption: 'Wavelength is crest to crest, amplitude is from the mean position; five crests span four wavelengths.' },
];
