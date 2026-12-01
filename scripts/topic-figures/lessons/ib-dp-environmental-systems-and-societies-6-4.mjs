// IB DP ESS 6.4 Ozone: the Antarctic spring sequence (steps as in guide and notes).
import { C, svg, panel, t } from '../style.mjs';
import { box, arr, mpath, F, head } from '../ibdp-ess-helpers.mjs';
import { numBadge } from '../ibdp-bio-helpers.mjs';

export const slug = 'ib-dp-environmental-systems-and-societies-6-4';

const steps = [
  ['A polar vortex', 'isolates the air', 'over Antarctica'],
  ['Temperatures', 'fall'],
  ['Polar stratospheric', 'clouds form'],
  ['Reservoir', 'compounds become', 'chlorine molecules', '(in the dark)'],
  ['Sunlight returns', '(Sept–Oct); UV makes', 'chlorine atoms'],
  ['Rapid catalytic', 'ozone loss', 'begins'],
  ['Vortex breaks up;', 'ozone-rich air', 'mixes in'],
];

function fig() {
  const o = [];
  o.push(panel(20, 110, 860, 360));
  const xs = [40, 255, 470, 685];
  const fills = [F.blue, F.blue, F.blue, F.cream, F.cream, F.rose, F.green];
  steps.forEach((s, i) => {
    const row = i < 4 ? 0 : 1;
    const x = i < 4 ? xs[i] : xs[i - 4];
    const y = row ? 320 : 140;
    o.push(box(x, y, 175, 110, s.map((l, k) => [l, k === 0 ? { weight: 700 } : {}]), { fill: fills[i], size: 15.5, lh: 22 }));
    o.push(numBadge(x + 18, y + 2, i + 1));
  });
  for (let c = 0; c < 3; c++) o.push(arr(xs[c] + 177, 195, xs[c + 1] - 3, 195));
  for (let c = 0; c < 2; c++) o.push(arr(xs[c] + 177, 375, xs[c + 1] - 3, 375));
  o.push(mpath('M772,252 L772,285 L127,285 L127,318'));
  o.push(panel(20, 490, 860, 90));
  o.push(t(450, 524, 'Arctic contrast: a warmer stratosphere and a weaker, less stable vortex', { size: 17, anchor: 'middle' }));
  o.push(t(450, 552, 'mean fewer clouds and smaller, more variable losses.', { size: 17, anchor: 'middle' }));
  return svg(900, 610, 'Why the Antarctic ozone hole forms', o.join('\n'), 'The Antarctic spring sequence');
}

export const figures = [
  { name: '01-antarctic-sequence', after: '## Why the hole forms over Antarctica in spring', svg: fig(), alt: 'Seven numbered steps: a polar vortex isolates the air over Antarctica; temperatures fall; polar stratospheric clouds form; reservoir compounds become chlorine molecules in the dark; sunlight returns in September and October and UV makes chlorine atoms; rapid catalytic ozone loss begins; the vortex breaks up and ozone-rich air mixes in. A note says the Arctic has a warmer stratosphere and weaker vortex, so fewer clouds and smaller, more variable losses.',
    caption: 'The Antarctic ozone hole forms in spring because of the vortex, polar stratospheric clouds and returning sunlight.' },
];
