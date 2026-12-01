// Cambridge A Level Economics 9708, 5.1 Government macroeconomic policy objectives: match the problem to the policy.
import { C, svg, box, arr, cap, panel, t } from '../cambridge-a-economics-helpers.mjs';

export const slug = 'cambridge-a-level-economics-9708-government-macroeconomic-policy-objectives';

function matching() {
  const o = [];
  o.push(cap(450, 128, 'Diagnose the cause first, then choose the policy', C.tealDark, 20, 'middle'));
  o.push(cap(30, 164, 'Problem', C.ink, 17));
  o.push(cap(430, 164, 'Policy', C.ink, 17));
  o.push(cap(720, 164, 'Main effect', C.ink, 17));
  const rows = [
    ['Demand-pull inflation', 'above target', 'Contractionary fiscal', 'or monetary policy', 'AD shifts left'],
    ['Cyclical unemployment', 'in a downturn', 'Expansionary fiscal', 'or monetary policy', 'AD shifts right'],
    ['Slow growth with', 'spare capacity', 'Expansionary', 'demand-side policy', 'AD shifts right'],
    ['Slow growth of', 'capacity itself', 'Supply-side policy', '', 'LRAS shifts right'],
    ['Structural unemployment', '(skills mismatch)', 'Supply-side measures', 'such as training', 'LRAS shifts right'],
  ];
  rows.forEach(([a, b, c, d, e], i) => {
    const y = 176 + i * 84;
    const sup = e.startsWith('LRAS');
    o.push(box(30, y, 340, 66, [a, b], { fill: C.cream, size: 16 }));
    o.push(arr(374, y + 33, 424, y + 33, 'ink'));
    o.push(box(430, y, 270, 66, d ? [c, d] : [c], { fill: sup ? C.sand : C.tealLight, size: 16 }));
    o.push(arr(704, y + 33, 724, y + 33, 'ink'));
    o.push(box(728, y, 142, 66, e.split(' shifts ').length > 1 ? [e.split(' shifts ')[0], 'shifts ' + e.split(' shifts ')[1]] : e, { fill: '#fff', size: 15 }));
  });
  o.push(panel(30, 610, 840, 64, '#fff', C.panelEdge));
  o.push(t(450, 637, 'Fiscal, monetary and supply-side policy are the three types; expansionary raises AD,', { size: 16, anchor: 'middle' }));
  o.push(t(450, 660, 'contractionary reduces AD, supply-side policy raises productive capacity (LRAS).', { size: 16, anchor: 'middle' }));
  return svg(900, 700, 'Matching the problem to the policy', o.join('\n'));
}

export const figures = [
  { name: '01-problem-to-policy', after: '## How policy is used to pursue the objectives', svg: matching(),
    alt: 'Five problems matched to policies and their main effect. Demand-pull inflation above target: contractionary fiscal or monetary policy, AD shifts left. Cyclical unemployment in a downturn: expansionary fiscal or monetary policy, AD shifts right. Slow growth with spare capacity: expansionary demand-side policy, AD shifts right. Slow growth of capacity: supply-side policy, LRAS shifts right. Structural unemployment from a skills mismatch: supply-side measures such as training, LRAS shifts right.',
    caption: 'Diagnose the cause of the problem first, then choose the policy that targets it.' },
];
