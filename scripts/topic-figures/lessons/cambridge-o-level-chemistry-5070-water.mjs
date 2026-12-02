// Figure for Cambridge O Level Chemistry 5070, Water: water treatment in order.
import { C, t, tc, rect, arrow, box, lines, finish } from './_o-level-chem-helpers.mjs';
export const slug = 'cambridge-o-level-chemistry-5070-water';
function fig() {
  const o = [];
  o.push(rect(50, 100, 800, 470, '#ffffff', C.panelEdge, 2.5, 14));
  const steps = [
    ['River or reservoir', '', C.cream, C.olive],
    ['Sedimentation', 'large insoluble solids settle out', C.tealLight, C.tealDark],
    ['Filtration (sand and gravel)', 'smaller insoluble particles removed', C.tealLight, C.tealDark],
    ['Carbon', 'tastes and odours removed', C.tealLight, C.tealDark],
    ['Chlorination', 'microbes killed', C.tealLight, C.tealDark],
    ['Domestic supply', '', C.cream, C.olive],
  ];
  steps.forEach(([h, d, fill, edge], i) => {
    const y = 122 + i * 74;
    o.push(rect(70, y, 360, 58, fill, edge, 3, 10)); o.push(t(88, y + (d ? 25 : 36), h, { size: 18, weight: 700, fill: edge }));
    if (d) { o.push(t(88, y + 47, d, { size: 15 })); }
    if (i < steps.length - 1) o.push(arrow(250, y + 60, 250, y + 73, { w: 3 }));
  });
  o.push(rect(500, 200, 330, 150, '#fdf3e7', C.rust, 2.5, 12));
  lines(o, 518, 232, [['Not removed', { weight: 700, fill: C.rust }], 'Filtration cannot remove dissolved substances.', 'Chlorine kills microbes but does not remove them.'], 295, { size: 15.5, lh: 1.4 });
  return finish(o, 570, 'Treating the domestic water supply', ['Carbon does not kill microbes; chlorine does not remove tastes and odours. Tap water is treated to be safe to drink, not to be pure; distilled water is used in practical work because it has fewer chemical impurities.']);
}
export const figures = [{
  name: '01-water-treatment-order', after: '## Treating the domestic water supply', notesAfter: '## Water treatment in order',
  check: ['sedimentation', 'chlorination'], svg: fig(),
  alt: 'Flow chart of water treatment in order. River or reservoir, then sedimentation, where large insoluble solids settle out; then filtration through sand and gravel, which removes smaller insoluble particles; then carbon, which removes tastes and odours; then chlorination, which kills microbes; then the domestic supply. Filtration cannot remove dissolved substances, and chlorine kills microbes but does not remove them.',
  caption: 'Water treatment in order: sedimentation, filtration, carbon, chlorination.' }];
