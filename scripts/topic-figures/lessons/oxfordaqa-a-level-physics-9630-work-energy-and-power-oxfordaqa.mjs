import { C, svg, panel, t, line, dash, poly, rect, ray, ang, shade, baseAxes, rt, make } from '../oxa-phys-helpers.mjs';
const { slug, figures, add } = make('oxfordaqa-a-level-physics-9630-work-energy-and-power-oxfordaqa');
export { slug, figures };

{
  let b = panel(30, 100, 410, 470) + panel(460, 100, 410, 470);
  b += t(235, 140, 'Force at angle θ to the motion', { size: 18, weight: 700, anchor: 'middle' });
  b += line(60, 410, 410, 410, C.ink, 3) + rect(140, 340, 110, 70, C.sand, C.ink, 3, 4);
  b += ray(250, 375, 370, 315, C.rust, 5) + dash(250, 375, 370, 375, C.muted, 2);
  b += ang(250, 375, 55, 0, -Math.atan2(60, 120), 'θ', 322, 366, C.muted);
  b += t(376, 310, 'F', { size: 22, weight: 700, fill: C.rust });
  b += rt(310, 398, 'F cos θ', { size: 16, weight: 700, anchor: 'middle', fill: C.tealDark });
  b += ray(140, 450, 370, 450, C.tealDark, 4) + t(255, 482, 'displacement s', { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark });
  b += rt(235, 215, 'W = Fs cos θ', { size: 24, weight: 700, anchor: 'middle' });
  b += t(235, 260, 'Find θ between F and s.', { size: 17, fill: C.muted, anchor: 'middle' });
  b += t(235, 520, 'Force perpendicular to the motion: no work.', { size: 16, fill: C.muted, anchor: 'middle' });
  b += t(235, 545, 'Force opposite to the motion: negative work.', { size: 16, fill: C.muted, anchor: 'middle' });
  const ox = 520, oy = 430;
  b += t(665, 140, 'Force against displacement', { size: 18, weight: 700, anchor: 'middle' });
  b += baseAxes(ox, oy, 330, 250, '', 'force F');
  b += t(ox + 165, oy + 36, 'displacement s', { size: 17, weight: 700, anchor: 'middle' });
  b += shade([[ox, oy], [ox + 120, oy], [ox + 120, oy - 130]], C.tealLight, 0.9);
  b += shade([[ox + 120, oy], [ox + 120, oy - 130], [ox + 290, oy - 130], [ox + 290, oy]], C.sand, 0.9);
  b += poly([[ox, oy], [ox + 120, oy - 130], [ox + 290, oy - 130]], C.rust, 4.5);
  b += t(ox + 85, oy - 28, 'triangle', { size: 16, weight: 700, anchor: 'middle' }) + t(ox + 205, oy - 55, 'rectangle', { size: 16, weight: 700, anchor: 'middle' });
  b += t(665, 508, 'Work done = area under the graph', { size: 18, weight: 700, anchor: 'middle', fill: C.tealDark });
  b += t(665, 534, 'straight-line areas split into rectangles', { size: 16, fill: C.muted, anchor: 'middle' });
  b += t(665, 558, 'and triangles; count squares for a curve.', { size: 16, fill: C.muted, anchor: 'middle' });
  add('01-work-angle-and-graph',
    svg(900, 600, 'Work done: angle and graph', b),
    'Left, a block on a floor pulled by a force F at angle theta above the direction of motion; the work done is F s cos theta, using the component F cos theta along the displacement s. Right, a graph of force against displacement rising in a straight line then staying constant, with the area under the graph split into a triangle and a rectangle; the work done is the area under the graph.',
    'Work done is Fs cos θ for a force at an angle, and the area under a force–displacement graph when the force varies.',
    '## Work done');
}
