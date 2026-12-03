// Cambridge A Level Economics 9708, 4.2 Circular flow of income: leakages and injections.
import { C, svg, box, arr, cap, panel, t } from '../cambridge-a-economics-helpers.mjs';

export const slug = 'cambridge-a-level-economics-9708-introduction-to-the-circular-flow-of-income';

function flow() {
  const o = [];
  o.push(box(60, 130, 240, 90, 'Households', { fill: C.tealLight, size: 22 }));
  o.push(box(600, 130, 240, 90, 'Firms', { fill: C.cream, size: 22 }));
  o.push(arr(310, 156, 590, 156, 'teal'));
  o.push(t(450, 146, 'Consumer spending', { size: 17, weight: 700, fill: C.tealDark, anchor: 'middle' }));
  o.push(arr(590, 196, 310, 196, 'olive'));
  o.push(t(450, 222, 'Factor incomes', { size: 17, weight: 700, fill: C.olive, anchor: 'middle' }));
  // leakages (down from households)
  o.push(arr(180, 224, 180, 318, 'rust'));
  o.push(t(198, 280, 'Leakage', { size: 16, weight: 700, fill: C.rust }));
  o.push(box(60, 326, 240, 70, 'Leakages', { fill: C.sand, size: 20 }));
  o.push(t(180, 424, 'Saving S, taxation T, imports M', { size: 17, anchor: 'middle' }));
  // injections (up to firms)
  o.push(box(600, 326, 240, 70, 'Injections', { fill: C.sand, size: 20 }));
  o.push(arr(720, 322, 720, 228, 'teal'));
  o.push(t(738, 280, 'Injection', { size: 16, weight: 700, fill: C.tealDark }));
  o.push(t(720, 424, 'Investment I, government G, exports X', { size: 17, anchor: 'middle' }));
  o.push(arr(310, 361, 590, 361, 'ink'));
  o.push(t(450, 350, 'Via banks, government, abroad', { size: 15, fill: C.muted, anchor: 'middle' }));
  // equilibrium panel
  o.push(panel(60, 462, 780, 176, '#fff', C.panelEdge));
  o.push(cap(80, 496, 'Equilibrium: S + T + M = I + G + X (only the totals must be equal)', C.ink, 18));
  o.push(t(80, 528, 'Injections > leakages: spending exceeds income paid out, firms raise output, national income rises.', { size: 16, fill: C.tealDark }));
  o.push(t(80, 556, 'Leakages > injections: spending falls short of income paid out, output falls, national income falls.', { size: 16, fill: C.rust }));
  o.push(t(80, 584, 'Leakages or injections change until they are equal; income stops changing at equilibrium.', { size: 16 }));
  o.push(t(80, 612, 'Equilibrium is not a judgement of welfare: it can occur with high unemployment.', { size: 16, fill: C.muted }));
  return svg(900, 670, 'Leakages and injections in the circular flow', o.join('\n'));
}

export const figures = [
  { name: '01-leakages-injections', after: '## Building the model', svg: flow(),
    alt: 'Circular flow diagram. Households and firms exchange consumer spending and factor incomes. Leakages (saving, taxation, imports) leave the flow from households; injections (investment, government spending, exports) enter at firms. Equilibrium is where S + T + M equals I + G + X. If injections exceed leakages national income rises; if leakages exceed injections it falls.',
    caption: 'National income rises when injections exceed leakages, falls when leakages exceed injections, and is steady when they are equal.' },
];
