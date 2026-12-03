// IB DP ESS 1.3 Sustainability: the eight stages of an environmental impact assessment (guide and notes agree on the sequence).
import { C, svg, panel, t } from '../style.mjs';
import { box, arr, mpath, F, head } from '../ibdp-ess-helpers.mjs';
import { numBadge } from '../ibdp-bio-helpers.mjs';

export const slug = 'ib-dp-environmental-systems-and-societies-1-3';

function fig() {
  const o = [];
  o.push(panel(20, 110, 860, 330));
  const names = [['Screening'], ['Scoping'], ['Baseline'], ['Prediction'], ['Mitigation'], ['Report and', 'consultation'], ['Decision'], ['Monitoring']];
  const xs = [40, 255, 470, 685];
  const fills = [F.teal, F.teal, F.teal, F.cream, F.cream, F.cream, F.rose, F.rose];
  names.forEach((n, i) => {
    const x = xs[i % 4], y = i < 4 ? 150 : 310;
    o.push(box(x, y, 175, 80, n.map((s, k) => [s, { weight: 700 }]), { fill: fills[i], size: 20, lh: 25 }));
    o.push(numBadge(x + 18, y + 2, i + 1));
  });
  for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) o.push(arr(xs[c] + 177, 190 + r * 160, xs[c + 1] - 3, 190 + r * 160));
  o.push(mpath('M772,232 L772,271 L127,271 L127,308'));
  o.push(panel(20, 460, 860, 120));
  o.push(head(450, 492, 'Limits of an EIA'));
  o.push(t(450, 524, 'short baselines, uncertain predictions, developer-funded,', { size: 18, anchor: 'middle' }));
  o.push(t(450, 552, 'cumulative impacts missed, economic interests may dominate', { size: 18, anchor: 'middle' }));
  return svg(900, 610, 'Environmental impact assessment', o.join('\n'), 'The eight stages, in order');
}

export const figures = [
  { name: '01-eia-sequence', after: '## Environmental impact assessment, stage by stage', svg: fig(),
    alt: 'Eight numbered boxes in order: screening, scoping, baseline, prediction on the top row, then mitigation, report and consultation, decision and monitoring on the second row. A panel below lists the limits of an EIA: short baselines, uncertain predictions, developer-funded, cumulative impacts missed, and economic interests that may dominate.',
    caption: 'An EIA runs from screening to monitoring, and each stage has limits worth evaluating.' },
];
