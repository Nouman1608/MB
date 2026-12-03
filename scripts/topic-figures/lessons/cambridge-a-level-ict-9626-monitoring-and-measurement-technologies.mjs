import { svg } from '../style.mjs';
import { C, W, card, tc, arrow } from './_cambridge-a-ict-helpers.mjs';

export const slug = 'cambridge-a-level-ict-9626-monitoring-and-measurement-technologies';

const items = [
  ['Sensor', 'Measures the physical quantity', C.tealLight, C.tealDark],
  ['Analogue-to-digital converter', 'Turns the signal into digital data', C.panel, C.tealDark],
  ['Computer', 'Stores, displays and compares readings with limits', C.cream, C.olive],
  ['Warning to a person', 'The computer warns; it does not act itself', C.tealLight, C.tealDark],
];
let b = '';
items.forEach(([h, body, fill, edge], i) => {
  const x = 20 + i * 225;
  b += card(x, 122, 185, h, body, { h: 156, align: 'center', size: 16, fill, edge, padTop: 14 }).svg;
  if (i < 3) b += arrow(x + 187, 200, x + 223, 200, { w: 3 });
});
b += tc(450, 316, ['No automatic action: that would be control (section 3.2)'], { size: 18, weight: 700, fill: C.rust });
b += tc(450, 372, ['Choose a sampling interval and a period'], { size: 18, weight: 700, fill: C.muted });
b += `<line x1="60" y1="452" x2="840" y2="452" stroke="${C.ink}" stroke-width="3"/>`;
for (let k = 0; k < 8; k++) b += `<circle cx="${90 + k * 100}" cy="452" r="9" fill="${C.mustard}" stroke="${C.ink}" stroke-width="2.5"/>`;
b += `<line x1="204" y1="420" x2="276" y2="420" stroke="${C.ink}" stroke-width="3" marker-start="url(#ah)" marker-end="url(#ah)"/>`;
b += tc(240, 408, ['Sampling interval: the time between readings'], { size: 16, weight: 700, fill: C.tealDark });
b += `<path d="M90 478 V494 H790 V478" fill="none" stroke="${C.rust}" stroke-width="3"/>`;
b += tc(440, 522, ['Period: how long monitoring lasts'], { size: 16, weight: 700, fill: C.rust });

export const figures = [{
  name: '01-monitoring-chain',
  after: '## How a monitoring system works',
  svg: svg(W, 556, 'The monitoring chain', b),
  alt: 'A monitoring chain: a sensor feeds an analogue-to-digital converter, which feeds a computer that stores, displays and compares readings with limits, which gives a warning to a person. There is no automatic action; that would be control. Below, a row of readings shows the sampling interval, the time between readings, and the period, how long monitoring lasts.',
  caption: 'Monitoring: sensor, converter, computer, then a warning to a person. The sampling interval is the time between readings; the period is how long monitoring lasts.',
}];
