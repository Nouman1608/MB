// IB DP ESS 7.3 Solid waste: linear versus circular economy (definitions are in guide and notes).
import { C, svg, panel, t } from '../style.mjs';
import { box, arr, mpath, F, head } from '../ibdp-ess-helpers.mjs';

export const slug = 'ib-dp-environmental-systems-and-societies-7-3';

function fig() {
  const o = [];
  o.push(panel(20, 110, 860, 190));
  o.push(head(450, 140, 'Linear economy', { size: 21, fill: C.rust }));
  ['Take', 'Make', 'Use', 'Dispose'].forEach((s, i) => {
    const x = 40 + i * 215;
    o.push(box(x, 165, 170, 70, [[s, { weight: 700 }]], { fill: i === 3 ? F.rose : F.cream, size: 22 }));
    if (i < 3) o.push(arr(x + 172, 200, x + 213, 200));
  });
  o.push(t(450, 270, 'Raw materials become products that become waste.', { size: 17, anchor: 'middle' }));
  o.push(panel(20, 320, 860, 300));
  o.push(head(450, 350, 'Circular economy', { size: 21, fill: C.tealDark }));
  o.push(box(120, 385, 190, 70, [['Make', { weight: 700 }], ['durable design', { size: 15 }]], { fill: F.green, size: 22, lh: 26 }));
  o.push(box(605, 385, 190, 70, [['Use', { weight: 700 }], ['for as long as possible', { size: 15 }]], { fill: F.green, size: 22, lh: 26 }));
  o.push(arr(312, 420, 603, 420));
  o.push(box(280, 520, 340, 70, [['Repair, reuse, remanufacture,', { size: 16, weight: 700 }], ['recycle', { size: 16, weight: 700 }]], { fill: F.teal, size: 16, lh: 22 }));
  o.push(mpath('M700,457 L700,555 L622,555', { color: C.tealDark, marker: 'ahT' }));
  o.push(mpath('M278,555 L215,555 L215,457', { color: C.tealDark, marker: 'ahT' }));
  o.push(t(450, 495, 'Waste is designed out, and waste outputs become inputs.', { size: 17, anchor: 'middle' }));
  return svg(900, 650, 'Linear and circular economies', o.join('\n'), 'Keeping materials in use');
}

export const figures = [
  { name: '01-linear-circular', after: '## Linear and circular economies', svg: fig(),
    alt: 'A linear economy runs take, make, use, dispose: raw materials become products that become waste. A circular economy designs waste out: products are made with durable design and used for as long as possible, then repaired, reused, remanufactured or recycled so that waste outputs become inputs again.',
    caption: 'A linear economy ends in disposal; a circular economy keeps materials in use and designs waste out.' },
];
