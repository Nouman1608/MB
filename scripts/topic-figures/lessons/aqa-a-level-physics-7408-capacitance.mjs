import { C, svg, panel, t, line, dash, dot, box, curve, baseAxes, make } from '../aqa-a-physics-helpers.mjs';
const { slug, figures, add } = make('aqa-a-level-physics-7408-capacitance');
export { slug, figures };

// 01 charge and discharge curves
{
  const sx = 56, sy = 200; // px per RC, px per Q0
  const side = (x0, title, f, mark, lab0, labRC) => {
    const ox = x0 + 70, oy = 410;
    let s = t(x0 + 205, 145, title, { size: 20, weight: 700, anchor: 'middle' });
    s += baseAxes(ox, oy, 320, 250, 't', 'Q');
    s += dash(ox, oy - sy, ox + 5 * sx, oy - sy, C.muted, 2);
    s += curve(f, 0, 5, ox, oy, sx, sy, C.rust, 4.5);
    s += dash(ox + sx, oy, ox + sx, oy - f(1) * sy, C.tealDark, 2.5) + dash(ox, oy - f(1) * sy, ox + sx, oy - f(1) * sy, C.tealDark, 2.5);
    s += dot(ox + sx, oy - f(1) * sy, C.mustard, 8);
    s += t(ox - 8, oy - sy + 6, lab0, { size: 17, weight: 700, anchor: 'end' });
    s += t(ox - 8, oy - f(1) * sy + 6, labRC, { size: 17, weight: 700, anchor: 'end', fill: C.tealDark });
    s += line(ox + sx, oy, ox + sx, oy + 7, C.ink, 2.5) + t(ox + sx, oy + 28, 'RC', { size: 17, weight: 700, anchor: 'middle' });
    s += line(ox + 5 * sx, oy, ox + 5 * sx, oy + 7, C.ink, 2.5) + t(ox + 5 * sx, oy + 28, '5RC', { size: 17, weight: 700, anchor: 'middle' });
    return s;
  };
  let body = panel(30, 110, 410, 370) + panel(460, 110, 410, 370);
  body += side(30, 'Charging', (x) => 1 - Math.exp(-x), 0, 'Q₀', '63%');
  body += side(460, 'Discharging', (x) => Math.exp(-x), 0, 'Q₀', '37%');
  body += t(330, 330, 'Q rises to Q₀ = Cε', { size: 16, fill: C.muted, anchor: 'middle' });
  body += t(748, 232, 'Q falls from Q₀', { size: 16, fill: C.muted, anchor: 'middle' });
  body += box(30, 495, 840, 75, ['After 1 RC: charging reaches 63%, discharging leaves 37%.', 'After about 5 RC: effectively complete.'], { size: 18 });
  add('01-charge-discharge-curves',
    svg(900, 595, 'Charge and discharge of a capacitor', body),
    'Two graphs of charge Q against time t. Charging: Q rises exponentially towards Q₀ = Cε and has reached 63% of Q₀ after one time constant RC. Discharging: Q falls exponentially from Q₀ and leaves 37% after one RC. Both are effectively complete after about 5RC.',
    'Charging and discharging through a resistor are exponential: after 1 RC the charge is 63% of its final value on charging and 37% of its starting value on discharging.',
    '## Charge and discharge through a resistor');
}
