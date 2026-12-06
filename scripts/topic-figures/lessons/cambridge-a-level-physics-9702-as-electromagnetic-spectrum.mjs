import { C, svg, panel, t, rt, ray, dash, line, make, rect } from '../cam-phys-helpers.mjs';
const { slug, figures, add } = make('cambridge-a-level-physics-9702-as-electromagnetic-spectrum');
export { slug, figures };
{
  let b = panel(30, 100, 840, 470);
  b += t(450, 138, 'Approximate free-space wavelength ranges (logarithmic scale)', { size: 19, weight: 700, anchor: 'middle' });
  const X = (v) => 130 + (v + 13) * 44;
  const rows = [
    ['Radio', -1, 3, 'inside', 'above 10^{-1} m (up to km)'],
    ['Microwave', -3, -1, 'right', '10^{-3} m to 10^{-1} m'],
    ['Infrared', Math.log10(7e-7), -3, 'right', '7 × 10^{-7} m to 10^{-3} m'],
    ['Visible', Math.log10(4e-7), Math.log10(7e-7), 'right', '4 × 10^{-7} m to 7 × 10^{-7} m'],
    ['Ultraviolet', -8, Math.log10(4e-7), 'right', '10^{-8} m to 4 × 10^{-7} m'],
    ['X-ray', -13, -8, 'right', '10^{-13} m to 10^{-8} m'],
    ['γ-ray', -13, -10, 'right', 'below 10^{-10} m (overlaps X-ray)'],
  ];
  rows.forEach(([n, a, c, mode, lab], i) => {
    const y = 170 + i * 46;
    b += t(122, y + 6, n, { size: 16, weight: 700, anchor: 'end' });
    b += rect(X(a), y - 14, X(c) - X(a), 28, n === 'Visible' ? C.mustard : C.teal, C.tealDark, 2.5);
    if (mode === 'inside') b += rt(X(a) + (X(c) - X(a)) / 2, y + 5, lab, { size: 13, weight: 700, anchor: 'middle' });
    else b += rt(X(c) + 10, y + 5, lab, { size: 14 });
  });
  const ay = 490;
  b += line(130, ay, 834, ay, C.ink, 3);
  for (let v = -13; v <= 3; v += 2) b += line(X(v), ay - 6, X(v), ay + 6, C.ink, 2.5) + rt(X(v), ay + 28, '10^{' + (v < 0 ? '−' + (-v) : v) + '}', { size: 15, weight: 700, anchor: 'middle' });
  b += t(834, ay + 56, 'wavelength / m', { size: 17, weight: 700, anchor: 'end' });
  add('01-wavelength-ranges-log-scale',
    svg(900, 620, 'Electromagnetic spectrum wavelength ranges', b),
    'Seven horizontal bars on a logarithmic wavelength axis from 10 to the minus 13 metres up to 10 to the 3 metres: radio, microwave, infrared, visible, ultraviolet, X-ray and gamma-ray, each labelled with its approximate range. The X-ray and gamma-ray bars overlap, and the visible bar is very narrow.',
    'Wavelength decreases from radio waves down to γ-rays; the visible band, 400–700 nm, is a very narrow slice, and the X-ray and γ-ray ranges overlap.',
    '## The principal regions and their approximate wavelengths');
}
