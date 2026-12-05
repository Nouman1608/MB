import { C, svg, panel, t, line, dash, poly, baseAxes, shade, rt, box, make } from '../oxa-phys-helpers.mjs';
const { slug, figures, add } = make('oxfordaqa-a-level-physics-9630-basics-of-electricity-oxfordaqa');
export { slug, figures };

{
  let b = panel(30, 100, 410, 360) + panel(460, 100, 410, 360);
  // Q against t: gradient = I
  { const ox = 90, oy = 390;
    b += t(235, 140, 'Charge against time', { size: 19, weight: 700, anchor: 'middle' });
    b += baseAxes(ox, oy, 320, 220, 't', 'Q');
    b += line(ox, oy, ox + 250, oy - 150, C.rust, 5);
    b += line(ox + 130, oy - 78, ox + 250, oy - 78, C.tealDark, 3) + line(ox + 250, oy - 78, ox + 250, oy - 150, C.tealDark, 3);
    b += t(ox + 40, oy - 160, 'gradient = I', { size: 20, weight: 700, fill: C.rust });
    b += t(235, 430, 'Gradient is the current', { size: 17, weight: 700, anchor: 'middle' });
  }
  // I against t: area = Q
  { const ox = 520, oy = 390;
    b += t(665, 140, 'Current against time', { size: 19, weight: 700, anchor: 'middle' });
    b += baseAxes(ox, oy, 320, 220, 't', 'I');
    b += shade([[ox, oy], [ox, oy - 70], [ox + 240, oy - 160], [ox + 240, oy]], C.tealDark, 0.35);
    b += poly([[ox, oy - 70], [ox + 240, oy - 160]], C.rust, 5);
    b += dash(ox + 240, oy, ox + 240, oy - 160, C.muted, 2);
    b += t(ox + 120, oy - 40, 'area = Q', { size: 20, weight: 700, anchor: 'middle' });
    b += t(665, 430, 'Area under the line is the charge', { size: 17, weight: 700, anchor: 'middle' });
  }
  b += t(450, 495, 'I = ΔQ/Δt        V = W/Q        R = V/I', { size: 22, weight: 700, anchor: 'middle', fill: C.tealDark });
  b += t(450, 525, 'Current is the rate of flow of charge; pd is work done per unit charge; resistance is pd per unit current.', { size: 15, anchor: 'middle', fill: C.muted });
  add('01-charge-current-graphs',
    svg(900, 550, 'Charge, current and their graphs', b),
    'Two graphs. Charge against time: the gradient is the current I. Current against time: the area under the line is the charge Q; for a current that changes in straight-line sections the area splits into rectangles and triangles. The three equations: I = ΔQ/Δt, V = W/Q and R = V/I.',
    'On a charge–time graph the gradient is the current; on a current–time graph the area under the line is the charge.',
    '## Graphs of current and charge');
}
