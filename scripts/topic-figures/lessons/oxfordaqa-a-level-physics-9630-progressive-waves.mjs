import { C, svg, panel, t, line, dash, path, sine, dim, baseAxes, rt, make } from '../oxa-phys-helpers.mjs';
const { slug, figures, add } = make('oxfordaqa-a-level-physics-9630-progressive-waves');
export { slug, figures };

{
  let b = panel(30, 100, 400, 450) + panel(470, 100, 400, 450);
  const lam = 140, a = 55, oy = 330;
  for (const [ox, xl, mk, head, gives, notg] of [
    [75, 'x', 'λ', 'Displacement–distance', 'gives wavelength, amplitude', 'not the period'],
    [515, 't', 'T', 'Displacement–time', 'gives period, amplitude', 'not the wavelength'],
  ]) {
    b += baseAxes(ox, oy, 335, 120, '', '');
    b += line(ox, oy, ox, oy + 100, C.ink, 3);
    b += t(ox + 330, oy + 36, xl, { size: 19, weight: 700, anchor: 'end' }) + t(ox - 14, oy - 134, 'displacement', { size: 17, weight: 700 });
    b += path(sine(ox, ox + 320, oy, a, lam), { stroke: C.rust, w: 4.5 });
    const c1 = ox + lam / 4, c2 = c1 + lam;
    b += dash(c1, oy - a, c1, oy - a - 28, C.muted, 2) + dash(c2, oy - a, c2, oy - a - 28, C.muted, 2);
    b += dim(c1, oy - a - 22, c2, oy - a - 22, mk, { color: C.tealDark, size: 20, ly: oy - a - 30 });
    b += t(ox + 160, 150, head, { size: 19, weight: 700, anchor: 'middle' });
    b += t(ox + 160, 462, gives, { size: 16, weight: 700, anchor: 'middle', fill: C.tealDark });
    b += t(ox + 160, 490, notg, { size: 16, anchor: 'middle', fill: C.muted });
  }
  b += t(450, 580, 'To find the speed use both graphs, or a frequency with a wavelength: c = fλ.', { size: 16, fill: C.muted, anchor: 'middle' });
  add('01-two-wave-graphs',
    svg(900, 610, 'Two graphs of a progressive wave', b),
    'Two sine-wave graphs of a progressive wave. The displacement–distance graph shows the wavelength and amplitude but not the period. The displacement–time graph shows the period and amplitude but not the wavelength. To find the speed you need both graphs, or a frequency with a wavelength, using c equals f lambda.',
    'A displacement–distance graph gives the wavelength and a displacement–time graph gives the period.',
    '## Graph skills checklist');
}
