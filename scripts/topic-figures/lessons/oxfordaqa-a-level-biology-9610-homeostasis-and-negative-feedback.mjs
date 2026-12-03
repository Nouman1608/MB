// Figure for OxfordAQA A-level Biology 9610 Homeostasis and negative feedback (3.4.6): core temperature after exercise.
// Values are the study guide's worked example 2.
import { C, svg, t } from '../style.mjs';
import { axes, dash, dot, note } from '../shapes.mjs';

export const slug = 'oxfordaqa-a-level-biology-9610-homeostasis-and-negative-feedback';
const W = 900;

function fig() {
  const o = [];
  const x0 = 120, y0 = 420, wd = 700, h = 270;
  const pts = [[0, 37.0], [10, 37.6], [20, 38.2], [30, 37.8], [40, 37.4], [50, 37.1], [60, 37.0]];
  const px = (m) => x0 + 20 + m * 11;
  const py = (c) => y0 - 20 - (c - 36.8) * 180;
  // axis ticks
  [37.0, 37.5, 38.0].forEach((c) => {
    o.push(dash(x0, py(c), x0 + wd - 20, py(c), '#c9d6d4', 1.5));
    o.push(t(x0 - 12, py(c) + 6, c.toFixed(1), { size: 16, anchor: 'end' }));
  });
  o.push(axes(x0, y0, wd, h, '', 'Core temperature / °C'));
  o.push(t(x0 + wd / 2, y0 + 58, 'Time / min', { size: 18, weight: 700, anchor: 'middle' }));
  pts.forEach(([m]) => o.push(t(px(m), y0 + 26, String(m), { size: 16, anchor: 'middle' })));
  o.push(`<polyline points="${pts.map(([m, c]) => `${px(m)},${py(c)}`).join(' ')}" fill="none" stroke="${C.rust}" stroke-width="4.5" stroke-linejoin="round"/>`);
  pts.forEach(([m, c]) => o.push(dot(px(m), py(c), C.mustard, 8)));
  o.push(t(x0 + wd - 30, py(37.0) + 28, 'set point 37.0 °C', { size: 16, weight: 700, anchor: 'end', fill: C.tealDark }));
  o.push(t(300, 298, 'Rise: 1.2 °C', { size: 16, weight: 700, fill: C.rust }));
  o.push(t(300, 320, 'in 20 min', { size: 16, weight: 700, fill: C.rust }));
  o.push(t(300, 342, '0.06 °C per min', { size: 16, fill: C.rust }));
  o.push(t(px(40) + 30, py(37.4) - 50, 'Fall: 1.2 °C in 40 min', { size: 16, weight: 700, anchor: 'start', fill: C.blue }));
  o.push(t(px(40) + 30, py(37.4) - 28, '0.03 °C per min', { size: 16, anchor: 'start', fill: C.blue }));
  const n = note(40, 490, 820, [
    'Reading the graph',
    ['The response reverses the change and the temperature returns to the set point: negative feedback.', { fill: C.tealDark }],
    'The fall is slower: sweating and vasodilation take time and the body still makes heat.',
  ]);
  o.push(n.svg);
  return svg(W, 490 + n.height + 40, 'Negative feedback: core temperature after exercise', o.join('\n'));
}

export const figures = [
  { name: '01-temperature-feedback', after: '## Negative feedback', svg: fig(),
    alt: 'Line graph of core temperature against time after exercise began: 37.0 degrees Celsius at 0 minutes, 37.6 at 10, 38.2 at 20, 37.8 at 30, 37.4 at 40, 37.1 at 50 and 37.0 at 60 minutes, with a set point line at 37.0. The rise of 1.2 degrees in 20 minutes is 0.06 degrees per minute, and the fall of 1.2 degrees over 40 minutes is 0.03 degrees per minute. The temperature returns to the set point, so this is negative feedback.',
    caption: 'After exercise the temperature rises, then returns to the 37.0 °C set point: negative feedback.' },
];




