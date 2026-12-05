import { C, svg, panel, t, line, dash, rect, curve, rt, make } from '../oxa-phys-helpers.mjs';
const { slug, figures, add } = make('oxfordaqa-a-level-physics-9630-oscillating-systems-oxfordaqa');
export { slug, figures };

{
  const ox = 450, oy = 430, sx = 250, sy = 220;
  let b = panel(30, 100, 840, 470);
  b += line(ox - 300, oy, ox + 300, oy, C.ink, 3) + line(ox, oy, ox, oy - 270, C.ink, 3);
  b += `<polygon points="${ox + 300},${oy} ${ox + 284},${oy - 8} ${ox + 284},${oy + 8}" fill="${C.ink}"/><polygon points="${ox},${oy - 270} ${ox - 8},${oy - 254} ${ox + 8},${oy - 254}" fill="${C.ink}"/>`;
  b += dash(ox - sx, oy - sy, ox + sx, oy - sy, C.ink, 2.5);
  b += curve((x) => 1 - x * x, -1, 1, ox, oy, sx, sy, C.tealDark, 4.5, 80);
  b += curve((x) => x * x, -1, 1, ox, oy, sx, sy, C.rust, 4.5, 80);
  b += t(ox - sx, oy + 30, '−A', { size: 17, weight: 700, anchor: 'middle' }) + t(ox, oy + 30, '0', { size: 17, weight: 700, anchor: 'middle' }) + t(ox + sx, oy + 30, '+A', { size: 17, weight: 700, anchor: 'middle' });
  b += t(ox + 296, oy + 62, 'displacement x', { size: 17, weight: 700, anchor: 'end' });
  b += t(ox - 14, oy - 282, 'energy', { size: 17, weight: 700, anchor: 'end' });
  b += t(ox - sx - 4, oy - sy - 10, 'total energy', { size: 17, weight: 700 });
  b += rect(190, 500, 20, 20, C.tealDark, C.ink, 1.5) + rt(220, 517, 'kinetic energy E_{k}: maximum at x = 0', { size: 17 });
  b += rect(190, 530, 20, 20, C.rust, C.ink, 1.5) + rt(220, 547, 'potential energy E_{p}: maximum at x = ±A', { size: 17 });
  add('01-energy-displacement',
    svg(900, 600, 'Energy in an undamped oscillation', b),
    'A graph of energy against displacement for an undamped oscillation. The total energy is a horizontal line. The kinetic energy is an inverted parabola, maximum at zero displacement and zero at plus and minus A. The potential energy is a parabola, zero at zero displacement and maximum at plus and minus A.',
    'Energy against displacement for an undamped oscillation: kinetic and potential energy are parabolas that add to a constant total.',
    '## Energy in an oscillation');
}
