// Reacting masses by proportion: 2H2 + O2 -> 2H2O (0620 3.2).
import { C, t, rect, arrow, wtext, done } from './_cambridge-igcse-chem-0620-helpers.mjs';
export const slug = 'cambridge-igcse-chemistry-0620-relative-masses-of-atoms-and-molecules';
function fig() {
  const o = [];
  o.push(t(450, 134, '2H₂ + O₂ → 2H₂O', { size: 28, weight: 700, anchor: 'middle' }));
  o.push(t(450, 162, 'Ar: H = 1, O = 16, so Mr of H₂ = 2 and Mr of H₂O = 18', { size: 16, anchor: 'middle', fill: C.muted }));
  const box = (x, y, big, small, fill, edge) => {
    o.push(rect(x, y, 300, 110, fill, edge, 3, 14));
    o.push(t(x + 150, y + 54, big, { size: 30, weight: 700, anchor: 'middle' }));
    o.push(t(x + 150, y + 86, small, { size: 17, anchor: 'middle', fill: C.muted }));
  };
  o.push(t(190, 214, 'hydrogen', { size: 19, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(t(710, 214, 'water', { size: 19, weight: 700, anchor: 'middle', fill: C.blue }));
  box(40, 230, '4 g', '2 × 2 (coefficient × Mr)', C.tealLight, C.tealDark);
  box(560, 230, '36 g', '2 × 18 (coefficient × Mr)', '#dfe9f6', C.blue);
  o.push(arrow(350, 285, 550, 285, { color: C.ink, w: 4 }));
  o.push(rect(250, 372, 400, 56, C.cream, C.olive, 2.5, 12));
  o.push(t(450, 408, 'scale factor = 1 ÷ 4 = 0.25', { size: 22, weight: 700, anchor: 'middle' }));
  o.push(arrow(190, 346, 190, 440, { color: C.olive, marker: 'ahO', w: 4 }));
  o.push(arrow(710, 346, 710, 440, { color: C.olive, marker: 'ahO', w: 4 }));
  box(40, 456, '1 g', 'mass given', C.tealLight, C.tealDark);
  box(560, 456, '9 g', '36 × 0.25 = 9', '#dfe9f6', C.blue);
  o.push(arrow(350, 511, 550, 511, { color: C.ink, w: 4 }));
  o.push(t(450, 610, 'Scale factor = mass given ÷ mass in the equation. Unknown mass = equation mass × scale factor.', { size: 16, anchor: 'middle', fill: C.muted }));
  return done(o, 640, 'Reacting masses by proportion');
}
export const figures = [{
  name: '01-reacting-masses-proportion', after: '## Reacting masses in simple proportions', svg: fig(),
  alt: 'Reacting masses for 2H2 plus O2 gives 2H2O. Using Ar of H as 1 and O as 16, 2 times 2 is 4 g of hydrogen and 2 times 18 is 36 g of water. The scale factor to 1 g of hydrogen is 1 divided by 4, which is 0.25. So 1 g of hydrogen gives 36 times 0.25, which is 9 g of water.',
  caption: '4 g of hydrogen gives 36 g of water, so 1 g of hydrogen gives 9 g: scale by 0.25.' }];
