import { C, svg, tx, pill, dline, elbow } from './_o-level-cs-2210-helpers.mjs';

export const slug = 'cambridge-o-level-computer-science-2210-automated-systems';
export const figures = [];

{
  let b = '';
  const y = 125, h = 130, w = 176, gap = 44, x0 = 36;
  const xs = [0, 1, 2, 3].map((i) => x0 + i * (w + gap));
  b += pill(xs[0], y, w, h, ['Sensor', 'measures a', 'physical quantity'], { fill: C.cream, edge: C.olive, size: 16 });
  b += pill(xs[1], y, w, h, ['ADC', 'converts the', 'reading to digital'], { fill: C.tealLight, edge: C.tealDark, size: 16 });
  b += pill(xs[2], y, w, h, ['Microprocessor', 'compares with the', 'stored value,', 'then decides'], { fill: C.teal, edge: C.tealDark, size: 16 });
  b += pill(xs[3], y, w, h, ['Actuator', 'carries out the', 'action'], { fill: '#f3d9c8', edge: C.rust, size: 16 });
  for (let i = 0; i < 3; i++) b += dline(xs[i] + w, y + h / 2, xs[i + 1], y + h / 2);
  const mid = (i) => xs[i] + w / 2;
  b += pill(150, 345, 600, 60, ['The environment (for example a greenhouse or a street)'], { fill: '#ffffff', edge: C.ink, size: 18 });
  b += elbow([[mid(3), y + h], [mid(3), 375], [750, 375]], { color: C.rust, marker: 'ahR' });
  b += elbow([[150, 375], [mid(0), 375], [mid(0), y + h]], { color: C.tealDark, marker: 'ahT' });
  b += tx(mid(3) - 14, 300, 'acts on the environment', { size: 17, weight: 700, fill: C.rust, anchor: 'end' });
  b += tx(mid(0) + 12, 300, 'feedback: the sensor measures again', { size: 17, weight: 700, fill: C.tealDark, anchor: 'start' });
  b += tx(450, 445, 'The microprocessor decides. It sends a signal; the actuator does the work.', { size: 18, anchor: 'middle', weight: 600 });
  figures.push({
    name: '01-control-loop',
    svg: svg(900, 475, 'The control loop of an automated system', b),
    alt: 'A loop. A sensor measures a physical quantity, an analogue-to-digital converter changes the reading to digital, the microprocessor compares it with the stored value and decides, and an actuator carries out the action on the environment. The sensor then measures again, which is feedback.',
    caption: "Sensor, microprocessor and actuator work as a loop: the sensor measures the result of the actuator's action again (feedback).",
    after: '## Part 3: the control loop',
  });
}
