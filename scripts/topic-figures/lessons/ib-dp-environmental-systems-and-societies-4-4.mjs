// IB DP ESS 4.4 Water pollution: the five-day BOD method (method is the same in guide and notes; their sample readings differ, so no readings here).
import { C, svg, panel, t } from '../style.mjs';
import { box, arr, F, head } from '../ibdp-ess-helpers.mjs';

export const slug = 'ib-dp-environmental-systems-and-societies-4-4';

function fig() {
  const o = [];
  o.push(panel(20, 110, 860, 190));
  o.push(box(40, 140, 240, 130, [['Day 0', { weight: 700, size: 21 }], ['measure dissolved', { size: 17 }], ['oxygen (DO) at once', { size: 17 }]], { fill: F.teal, size: 19, lh: 26 }));
  o.push(box(330, 140, 240, 130, [['Incubate', { weight: 700, size: 21 }], ['sealed, in the dark,', { size: 16 }], ['at 20 °C', { size: 16 }], ['no photosynthesis,', { size: 16 }], ['no air contact', { size: 16 }]], { fill: F.cream, size: 19, lh: 22 }));
  o.push(box(620, 140, 240, 130, [['Day 5', { weight: 700, size: 21 }], ['measure dissolved', { size: 17 }], ['oxygen again', { size: 17 }]], { fill: F.teal, size: 19, lh: 26 }));
  o.push(arr(282, 205, 328, 205));
  o.push(arr(572, 205, 618, 205));
  o.push(panel(20, 320, 860, 150, '#ffffff', C.tealDark));
  o.push(t(450, 376, 'BOD₅ = DO on day 0 − DO on day 5', { size: 28, weight: 700, anchor: 'middle' }));
  o.push(t(450, 418, 'The fall is due to respiration by microorganisms', { size: 18, anchor: 'middle' }));
  o.push(t(450, 444, 'decomposing organic matter.', { size: 18, anchor: 'middle' }));
  o.push(panel(20, 490, 860, 80));
  o.push(t(450, 524, 'Dilute heavily polluted samples, or the oxygen runs out early', { size: 17, anchor: 'middle' }));
  o.push(t(450, 548, 'and BOD is underestimated.', { size: 17, anchor: 'middle' }));
  return svg(900, 600, 'Measuring BOD', o.join('\n'), 'Biochemical oxygen demand over five days');
}

export const figures = [
  { name: '01-bod-method', after: '## Measuring: two calculations', svg: fig(),
    alt: 'Three steps: on day 0 measure dissolved oxygen at once; incubate the sample sealed, in the dark, at 20 degrees Celsius with no photosynthesis and no air contact; on day 5 measure dissolved oxygen again. BOD5 equals DO on day 0 minus DO on day 5. Heavily polluted samples must be diluted or the oxygen runs out early and BOD is underestimated.',
    caption: 'BOD5 is the fall in dissolved oxygen over five days in a sealed, dark sample at 20 degrees Celsius.' },
];
