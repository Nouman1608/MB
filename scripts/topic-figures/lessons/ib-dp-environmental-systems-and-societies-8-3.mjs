// IB DP ESS 8.3 Urban air pollution: primary and secondary pollutants, and when NO2 and ozone peak in a day (timings only; the guide's readings are not used).
import { C, svg, panel, t } from '../style.mjs';
import { box, arr, F, head } from '../ibdp-ess-helpers.mjs';

export const slug = 'ib-dp-environmental-systems-and-societies-8-3';

function fig() {
  const o = [];
  o.push(panel(20, 110, 860, 220));
  o.push(box(40, 150, 300, 150, [['Primary pollutants', { weight: 700 }], ['emitted directly:', { size: 16 }], ['PM, NOx, SO₂, CO,', { size: 16 }], ['VOCs', { size: 16 }]], { fill: F.rose, size: 21, lh: 28 }));
  o.push(box(560, 150, 300, 150, [['Secondary pollutants', { weight: 700 }], ['formed in the air:', { size: 16 }], ['tropospheric ozone,', { size: 16 }], ['PANs, acids', { size: 16 }]], { fill: F.cream, size: 21, lh: 28 }));
  o.push(arr(344, 225, 556, 225));
  o.push(t(450, 205, 'reactions in the air', { size: 16, anchor: 'middle', weight: 700 }));
  o.push(t(450, 255, '(sunlight for ozone)', { size: 14, anchor: 'middle', fill: C.muted }));
  o.push(panel(20, 350, 860, 300));
  o.push(head(450, 382, 'A day of urban air pollution'));
  const ay = 520;
  o.push(`<line x1="60" y1="${ay}" x2="840" y2="${ay}" stroke="${C.ink}" stroke-width="3.5" marker-end="url(#ah)"/>`);
  o.push(t(840, ay + 68, 'Time of day', { size: 16, weight: 700, anchor: 'end' }));
  const ev = [
    { x: 140, label: ['Morning', 'rush hour'], what: 'NO₂ peaks', fill: F.rose },
    { x: 380, label: ['Early afternoon'], what: 'ozone peaks', fill: F.cream },
    { x: 600, label: ['Evening', 'rush hour'], what: 'NO₂ peaks', fill: F.rose },
    { x: 770, label: ['Evening'], what: 'ozone falls', fill: F.blue },
  ];
  ev.forEach((e) => {
    o.push(`<circle cx="${e.x}" cy="${ay}" r="8" fill="${C.rust}" stroke="${C.ink}" stroke-width="2.5"/>`);
    o.push(box(e.x - 70, 420, 140, 50, [[e.what, { weight: 700 }]], { fill: e.fill, size: 18 }));
    o.push(`<line x1="${e.x}" y1="470" x2="${e.x}" y2="${ay - 8}" stroke="${C.muted}" stroke-width="2"/>`);
    e.label.forEach((l, i) => o.push(t(e.x, ay + 26 + i * 18, l, { size: 14, anchor: 'middle', fill: C.muted })));
  });
  o.push(t(450, 616, 'In the evening, fresh NO removes ozone: NO + O₃ → NO₂ + O₂', { size: 15, anchor: 'middle' }));
  return svg(900, 680, 'Primary and secondary air pollutants', o.join('\n'), 'What is emitted, what forms in the air, and when each peaks');
}

export const figures = [
  { name: '01-primary-secondary', after: '## Pollutants, sources and effects', svg: fig(),
    alt: 'Primary pollutants (PM, NOx, SO2, CO, VOCs) are emitted directly and, through reactions in the air, give secondary pollutants (tropospheric ozone, PANs, acids) formed in the air. A time-of-day line shows NO2 peaking at the morning and evening rush hours, ozone peaking in the early afternoon, and ozone falling in the evening when fresh NO removes it: NO plus O3 gives NO2 plus O2.',
    caption: 'Primary pollutants are emitted; secondary ones form in the air, and NO2 and ozone peak at different times of day.' },
];
