import { C, svg, panel, t, tl, line, dash, poly, baseAxes, box, make } from '../oxfordaqa-igcse-physics-helpers.mjs';
import { badge } from '../style.mjs';
const { slug, figures, add } = make('oxfordaqa-igcse-physics-9203-motion');
export { slug, figures };

// 01 reading a distance-time graph
{
  const ox = 110, oy = 430;
  let a = baseAxes(ox, oy, 700, 310, 'time', 'distance from a fixed point') + poly([[ox, oy], [290, 280], [420, 280], [520, 150], [700, oy]], C.rust, 4.5);
  const s = -150 / 180, P1 = [150, oy + s * 40], P2 = [250, oy + s * 140];
  a += dash(P1[0], P1[1], P2[0], P1[1], C.tealDark, 2.5) + dash(P2[0], P1[1], P2[0], P2[1], C.tealDark, 2.5);
  a += t((P1[0] + P2[0]) / 2, P1[1] + 24, 'Δt', { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark }) + t(P2[0] + 10, (P1[1] + P2[1]) / 2 + 6, 'Δs', { size: 17, weight: 700, fill: C.tealDark });
  a += badge(190, 300, 14, '1') + badge(355, 252, 14, '2') + badge(448, 190, 14, '3') + badge(640, 270, 14, '4');
  const key = ['Straight rising line: constant speed away from the reference point',
    'Horizontal line: stationary',
    'Steeper rising line: higher speed',
    'Straight falling line: constant speed back towards the reference point'];
  let k = panel(30, 495, 840, 150);
  key.forEach((r, i) => { k += badge(64, 531 + i * 32, 12, String(i + 1)) + t(88, 537 + i * 32, r, { size: 17 }); });
  add('01-distance-time',
    svg(900, 720, 'Reading a distance-time graph', a + k + box(30, 655, 840, 50, ['Gradient of a straight section = speed = Δs ÷ Δt'], { size: 18 })),
    'A distance-time graph with four sections: a straight rising line, a horizontal line, a steeper rising line and a straight falling line. A gradient triangle on the first section shows the change in distance divided by the change in time gives the speed.',
    'On a distance-time graph the gradient is the speed; a horizontal line means the object is stationary.',
    '## Gradient means speed');
}
