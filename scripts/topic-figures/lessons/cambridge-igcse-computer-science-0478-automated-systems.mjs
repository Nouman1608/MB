import { C, svg, arrow, path } from '../style.mjs';
import { box, tc, W } from './_cambridge-igcse-cs-helpers.mjs';

export const slug = 'cambridge-igcse-computer-science-0478-automated-systems';

let b = '';
const y = 140, h = 130;
b += box(30, y, 230, h, [['Sensor', {}], ['input device: measures', { size: 15 }], ['and sends the reading', { size: 15 }]], { fill: C.tealLight, edge: C.tealDark, size: 24 });
b += box(335, y, 230, h, [['Microprocessor', {}], ['compares the reading with', { size: 15 }], ['the stored value and', { size: 15 }], ['decides what to do', { size: 15 }]], { fill: C.cream, edge: C.olive, size: 24, lh: 22 });
b += box(640, y, 230, h, [['Actuator', {}], ['output device: carries out', { size: 15 }], ['the action (a movement', { size: 15 }], ['or change)', { size: 15 }]], { fill: '#f6d9cc', edge: C.rust, size: 24, lh: 22 });
b += arrow(262, y + 65, 333, y + 65, { color: C.ink });
b += arrow(567, y + 65, 638, y + 65, { color: C.ink });
b += tc(297, y + 50, ['reading'], { size: 13, fill: C.muted });
b += tc(602, y + 50, ['signal'], { size: 13, fill: C.muted });
b += path(`M755 ${y + h + 2} V400 H145 V${y + h + 6}`, { stroke: C.tealDark, w: 3.5, extra: 'stroke-dasharray="10 7" marker-end="url(#ahT)"' });
b += `<rect x="195" y="381" width="510" height="36" rx="8" fill="${C.bg}"/>`;
b += tc(450, 407, ['The sensor measures the effect, so the loop repeats'], { size: 19, weight: 700, fill: C.tealDark });
b += box(110, 450, 680, 52, [['Sense, process, act, then sense again.', { weight: 700 }]], { fill: '#ffffff', edge: C.panelEdge, size: 19, head: false });

export const figures = [{
  name: '01-control-loop',
  after: '## How the parts work together',
  svg: svg(W, 540, 'The control loop of an automated system', b, 'Sensor, microprocessor, actuator, then back to the sensor'),
  alt: 'A loop diagram. A sensor sends a reading to the microprocessor, which compares it with the stored value and sends a signal to the actuator if action is needed. The actuator carries out the action. A dashed arrow returns from the actuator to the sensor, showing that the sensor measures the effect and the loop repeats.',
  caption: 'An automated system works in a loop: sense, process, act, then sense again.',
}];
