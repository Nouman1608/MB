import { svg } from '../style.mjs';
import { C, W, T, card, tc, arrow } from './_cambridge-a-ict-helpers.mjs';

export const slug = 'cambridge-a-level-ict-9626-control-technologies';

let b = '';
b += card(20, 130, 240, 'Sensor', 'Reads the physical quantity', { h: 112, align: 'center', fill: C.tealLight, edge: C.tealDark }).svg;
b += card(330, 130, 240, 'Analogue-to-digital converter', 'Turns the reading into digital data', { h: 112, align: 'center', fill: C.panel, edge: C.tealDark }).svg;
b += card(640, 130, 240, 'Microprocessor', 'Compares the reading with the preset value', { h: 112, align: 'center', fill: C.cream, edge: C.olive }).svg;
b += arrow(260, 186, 328, 186) + arrow(570, 186, 638, 186);
b += arrow(760, 242, 760, 336);
b += card(640, 338, 240, 'Actuator', 'Receives the signal from the microprocessor', { h: 112, align: 'center', fill: C.panel, edge: C.tealDark }).svg;
b += arrow(640, 394, 572, 394);
b += card(330, 338, 240, 'Physical action', 'Movement or other change in the environment', { h: 112, align: 'center', fill: C.tealLight, edge: C.tealDark }).svg;
b += `<path d="M330 394 H140 V244" fill="none" stroke="${C.rust}" stroke-width="3.5" stroke-linejoin="round" marker-end="url(#ahR)"/>`;
b += T(156, 330, 'Feedback: the sensor reads again', { size: 18, weight: 700, fill: C.rust });
b += tc(450, 506, [['A closed loop keeps reading the sensors after acting,', { weight: 700 }], 'so the system responds to the effects of its own actions.'], { size: 18, fill: C.ink }, 26);

export const figures = [{
  name: '01-control-loop',
  after: '## The control loop',
  svg: svg(W, 560, 'The control loop', b),
  alt: 'A closed control loop. A sensor feeds an analogue-to-digital converter, which feeds a microprocessor that compares the reading with a preset value. The microprocessor sends a signal to an actuator, which produces a physical action. A feedback arrow returns from the physical action to the sensor, which reads again.',
  caption: 'The control loop: sensor, converter, microprocessor, actuator and physical action, with feedback to the sensor.',
}];
