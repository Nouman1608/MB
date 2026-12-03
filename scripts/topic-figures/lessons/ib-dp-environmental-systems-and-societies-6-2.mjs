// IB DP ESS 6.2 Climate change: the ocean acidification chain (equation and two consequences are in guide and notes).
import { C, svg, panel, t } from '../style.mjs';
import { box, arr, F, head } from '../ibdp-ess-helpers.mjs';

export const slug = 'ib-dp-environmental-systems-and-societies-6-2';

function fig() {
  const o = [];
  o.push(panel(20, 110, 860, 480));
  o.push(head(450, 142, 'Carbon dioxide dissolves in seawater'));
  o.push(box(40, 170, 240, 100, [['CO₂ dissolves', { weight: 700 }], ['in the ocean', { size: 16 }]], { fill: F.blue, size: 19, lh: 25 }));
  o.push(box(330, 170, 240, 100, [['CO₂ + H₂O → H₂CO₃', { weight: 700 }], ['carbonic acid forms', { size: 16 }]], { fill: F.cream, size: 19, lh: 25 }));
  o.push(box(620, 170, 240, 100, [['H₂CO₃ → H⁺ + HCO₃⁻', { weight: 700 }], ['hydrogen ions are released', { size: 16 }]], { fill: F.rose, size: 19, lh: 25 }));
  o.push(arr(282, 220, 328, 220));
  o.push(arr(572, 220, 618, 220));
  o.push(arr(740, 274, 650, 346, { color: C.rust, marker: 'ahR' }));
  o.push(arr(740, 274, 250, 346, { color: C.rust, marker: 'ahR' }));
  o.push(box(60, 350, 380, 120, [['More H⁺', { weight: 700 }], ['so the pH falls', { size: 18 }]], { fill: F.teal, size: 22, lh: 30 }));
  o.push(box(460, 350, 380, 120, [['H⁺ also combines with carbonate ions', { weight: 700, size: 18 }], ['so less carbonate is available for', { size: 17 }], ['shells and skeletons', { size: 17 }]], { fill: F.green, size: 19, lh: 28 }));
  o.push(t(450, 526, 'Acidification is caused by dissolved CO₂ itself, not by warming.', { size: 18, weight: 700, anchor: 'middle' }));
  o.push(t(450, 554, 'Corals, molluscs and some plankton need carbonate to build shells and skeletons.', { size: 16, anchor: 'middle', fill: C.muted }));
  return svg(900, 620, 'Ocean acidification', o.join('\n'), 'From dissolved carbon dioxide to weaker shells');
}

export const figures = [
  { name: '01-acidification-chain', after: '## Ocean acidification', svg: fig(),
    alt: 'Carbon dioxide dissolves in the ocean. CO2 plus H2O forms carbonic acid, H2CO3, which releases hydrogen ions and bicarbonate, H+ and HCO3-. More hydrogen ions mean the pH falls, and hydrogen ions also combine with carbonate ions, leaving less carbonate for shells and skeletons. Acidification is caused by dissolved CO2 itself, not by warming.',
    caption: 'Dissolved CO2 forms carbonic acid, which lowers ocean pH and reduces the carbonate available for shells.' },
];
