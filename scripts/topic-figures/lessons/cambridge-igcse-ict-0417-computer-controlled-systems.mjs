import { fig, C, T, flowRow, TOP } from './_igcse-ict-helpers.mjs';
export const slug = 'cambridge-igcse-ict-0417-computer-controlled-systems';
export const figures = [fig({
  name: '01-control-loop', after: '## How a computer controlled system works',
  title: 'The computer control loop',
  alt: 'Four boxes in a row: 1 sensor takes a reading; 2 ADC converts it to digital if it is analogue; 3 computer compares it with the preset value; 4 computer signals an actuator if action is needed. A return arrow labelled step 5, sensors read again, feedback loop repeats, leads back to the sensor. A note says sensors measure, the computer decides, actuators act.',
  caption: 'The control loop in five steps: sensors measure, the computer decides, actuators act.',
}, () => {
  const r = flowRow(TOP + 6, [
    { head: '1 Sensor', body: 'Takes a reading', fill: C.tealLight, edge: C.tealDark },
    { head: '2 ADC', body: 'Converts it to digital (if analogue)' },
    { head: '3 Computer', body: 'Compares it with the preset value', fill: C.cream, edge: C.olive },
    { head: '4 Actuator', body: 'Computer signals it if action is needed', fill: C.sand, edge: C.olive },
  ], { gap: 44, h: 130, size: 16 });
  const w = r.w, y = r.h;
  const xs = (i) => 20 + i * (w + 44) + w / 2;
  let s = r.svg;
  const ly = y + 54;
  s += `<path d="M${xs(3)},${y + 4} L${xs(3)},${ly} L${xs(0)},${ly} L${xs(0)},${y + 8}" fill="none" stroke="${C.rust}" stroke-width="3.5" stroke-linejoin="round" marker-end="url(#ahR)"/>`;
  s += T((xs(0) + xs(3)) / 2, ly - 12, '5 Sensors read again: the feedback loop repeats', { size: 18, weight: 700, anchor: 'middle', fill: C.rust });
  s += T(450, ly + 56, 'Sensors measure. The computer decides. Actuators act.', { size: 20, weight: 700, anchor: 'middle', fill: C.tealDark });
  return { svg: s, h: ly + 70 };
})];
