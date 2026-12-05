import { C, svg, panel, t, line, dash, dot, poly, dim, sine, rt, rtl, baseAxes, xtick, make } from '../oxa-phys-helpers.mjs';
const { slug, figures, add } = make('oxfordaqa-a-level-physics-9630-alternating-currents');
export { slug, figures };

{
  const ox = 95, oy = 300, A = 100, L = 360;
  let b = panel(30, 110, 600, 390) + panel(645, 110, 230, 390);
  b += baseAxes(ox, oy, 420, 150, 't', 'V');
  const k = A / Math.SQRT2;
  b += dash(ox, oy - A, 550, oy - A, C.muted, 2) + dash(ox, oy + A, 550, oy + A, C.muted, 2);
  b += dash(ox, oy - k, ox + L, oy - k, C.tealDark, 2.5);
  b += `<path d="${sine(ox, ox + L, oy, A, L)}" fill="none" stroke="${C.rust}" stroke-width="4.5"/>`;
  b += dot(ox + L / 4, oy - A, C.mustard, 7) + dot(ox + 3 * L / 4, oy + A, C.mustard, 7);
  b += rt(ox - 12, oy - A + 2, 'V_{o}', { size: 20, weight: 700, anchor: 'end' });
  b += rt(ox - 12, oy - k + 6, 'V_{rms}', { size: 20, weight: 700, anchor: 'end', fill: C.tealDark });
  b += rt(ox - 12, oy + A + 6, '−V_{o}', { size: 20, weight: 700, anchor: 'end' });
  b += line(ox + L, oy - 6, ox + L, oy + 6, C.ink, 2.5) + t(ox + L + 16, oy + 30, 'T', { size: 20, weight: 700, anchor: 'middle' });
  b += dim(550, oy - A, 550, oy + A, '', { color: C.ink });
  b += rt(562, oy + 6, '2V_{o}', { size: 20, weight: 700 });
  b += rt(60, 468, 'Dashed teal line: V_{rms} = V_{o}/√2 ≈ 0.71 V_{o}', { size: 17, fill: C.tealDark, anchor: 'start' });
  b += rt(ox + 30, 144, 'Sinusoidal waveform: one period T', { size: 18, weight: 700 });
  b += t(760, 148, 'Conversion ladder', { size: 19, weight: 700, anchor: 'middle' });
  b += t(760, 186, 'From rms:', { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark });
  b += t(760, 214, '× √2 → peak', { size: 17, anchor: 'middle' }) + t(760, 240, '× 2 → peak-to-peak', { size: 17, anchor: 'middle' });
  b += t(760, 290, 'From peak-to-peak:', { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark });
  b += t(760, 318, '÷ 2 → peak', { size: 17, anchor: 'middle' }) + t(760, 344, '÷ √2 → rms', { size: 17, anchor: 'middle' });
  b += t(760, 394, 'Mains: 230 V rms', { size: 17, weight: 700, anchor: 'middle' });
  b += t(760, 420, 'peak 325 V', { size: 17, anchor: 'middle' }) + t(760, 446, 'peak-to-peak 650 V', { size: 17, anchor: 'middle' });
  b += t(760, 480, 'Sinusoidal only', { size: 15, fill: C.muted, anchor: 'middle', italic: true });
  add('01-sine-wave-values',
    svg(900, 530, 'Peak, peak-to-peak and rms values', b),
    'Graph of a sinusoidal voltage V against time t over one period T. The peak value V0 and the trough value minus V0 are marked, the peak-to-peak height is 2V0, and a dashed line marks the rms value Vrms = V0 divided by root 2, about 0.71 V0. A panel lists the conversion ladder: from rms multiply by root 2 for peak and by 2 for peak-to-peak; from peak-to-peak divide by 2 for peak and by root 2 for rms. A 230 V rms supply has peak 325 V and peak-to-peak 650 V.',
    'Peak, peak-to-peak and rms values of a sinusoidal supply, with the conversions between them.',
    '## Where the √2 comes from');
}
