import { C, svg, panel, t, path, baseAxes, make } from '../oxfordaqa-igcse-physics-helpers.mjs';
import { badge } from '../style.mjs';
const { slug, figures, add } = make('oxfordaqa-igcse-physics-9203-forces-and-terminal-velocity');
export { slug, figures };

// 01 skydive velocity-time graph
{
  const ox = 110, oy = 430;
  const V1 = 228, V2 = 60;
  const f = (x) => (x <= 300 ? V1 * (1 - Math.exp(-x / 65)) : x <= 520 ? V2 + (V1 * (1 - Math.exp(-300 / 65)) - V2) * Math.exp(-(x - 300) / 30) : V2);
  const pts = [];
  for (let x = 0; x <= 640; x += 4) pts.push([ox + x, oy - f(x)]);
  const d = 'M' + pts.map((p) => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join('L') + `L${ox + 640},${oy}`;
  let a = baseAxes(ox, oy, 700, 300, 'time', 'velocity') + path(d, { stroke: C.rust, w: 4 });
  a += badge(128, 305, 14, '1') + badge(280, 172, 14, '2') + badge(478, 290, 14, '3') + badge(690, 338, 14, '4') + badge(782, 398, 14, '5');
  const key = ['Just after jumping: drag &lt; weight, accelerating fastest',
    'First terminal velocity: drag = weight, resultant force = 0',
    'Parachute opens: drag &gt; weight, decelerating but still moving down',
    'Second terminal velocity (lower, above zero): drag = weight',
    'Landing: the ground exerts a large upward force, so velocity drops to zero'];
  let k = panel(30, 505, 840, 190);
  key.forEach((s, i) => { k += badge(64, 541 + i * 32, 12, String(i + 1)) + t(88, 547 + i * 32, s, { size: 17 }); });
  add('01-skydive-graph',
    svg(900, 720, 'Velocity-time graph for a skydive', a + k),
    'Velocity-time graph of a skydiver. It rises with a decreasing gradient to a first constant terminal velocity, drops steeply but smoothly to a lower second terminal velocity when the parachute opens, then falls to zero on landing. Five numbered stages are explained below the graph.',
    'The graph levels off twice: where drag equals weight before and after the parachute opens.',
    '## Velocity-time graphs for falling objects');
}
