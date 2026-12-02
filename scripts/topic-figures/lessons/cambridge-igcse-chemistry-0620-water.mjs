// Domestic water treatment in four stages (0620 10.1).
import { C, t, rect, circ, arrow, wtext, done } from './_cambridge-igcse-chem-0620-helpers.mjs';
export const slug = 'cambridge-igcse-chemistry-0620-water';
function fig() {
  const o = [];
  const st = [
    ['1', 'Sedimentation', 'large insoluble particles settle', 'goes first so the filter does not clog'],
    ['2', 'Filtration', 'smaller insoluble particles removed (for example through sand and gravel)', 'removes what did not settle'],
    ['3', 'Carbon', 'removes tastes and odours', 'works on the clear water'],
    ['4', 'Chlorination', 'kills microbes', 'goes last: solids, filters and carbon cannot remove microbes'],
  ];
  st.forEach(([n, h, a, b], i) => {
    const x = 40 + i * 207, w = 195;
    o.push(rect(x, 110, w, 475, '#ffffff', C.tealDark, 3, 14));
    o.push(rect(x, 110, w, 50, C.tealLight, C.tealDark, 3, 14));
    o.push(`<circle cx="${x + 28}" cy="135" r="15" fill="${C.mustard}" stroke="${C.ink}" stroke-width="2.5"/>`);
    o.push(t(x + 28, 141, n, { size: 17, weight: 700, anchor: 'middle' }));
    o.push(t(x + 52, 142, h, { size: 18, weight: 700, fill: C.tealDark }));
    // small pictograms
    const px = x + 17, py = 180, pw = 160, ph = 100;
    o.push(rect(px, py, pw, ph, '#e6efee', C.ink, 2.5, 6));
    if (i === 0) [[30, 80], [60, 86], [90, 82], [120, 88], [45, 72], [105, 74]].forEach(([a2, b2]) => o.push(circ(px + a2, py + b2, 6, C.rockDark, C.ink, 1.5)));
    if (i === 1) { o.push(rect(px + 2, py + 52, pw - 4, 22, C.sand, 'none', 0)); o.push(t(px + pw / 2, py + 68, 'sand', { size: 13, anchor: 'middle' })); o.push(t(px + pw / 2, py + 91, 'gravel', { size: 13, anchor: 'middle' })); o.push(rect(px + 2, py + 74, pw - 4, 24, C.rock, 'none', 0)); o.push(t(px + pw / 2, py + 44, 'water', { size: 14, anchor: 'middle', fill: C.muted })); }
    if (i === 2) { o.push(rect(px + 2, py + 40, pw - 4, 58, '#3b3f46', 'none', 0)); o.push(t(px + pw / 2, py + 76, 'carbon', { size: 15, weight: 700, anchor: 'middle', fill: '#ffffff' })); }
    if (i === 3) { o.push(t(px + pw / 2, py + 60, 'Cl₂', { size: 28, weight: 700, anchor: 'middle', fill: C.tealDark })); }
    wtext(o, x + 14, 316, a, 165, { size: 15, weight: 700 });
    o.push(t(x + 16, 462, 'Why this order', { size: 14, weight: 700, fill: C.muted }));
    wtext(o, x + 14, 484, b, 165, { size: 15 });
    if (i < 3) o.push(arrow(x + w + 2, 135, x + w + 13, 135, { color: C.ink, w: 3 }));
  });
  o.push(rect(40, 606, 820, 56, '#f3d9c8', C.rust, 2.5, 12));
  o.push(t(450, 640, 'Not removed: dissolved salts. Treated water is safe to drink but not pure.', { size: 18, weight: 700, anchor: 'middle' }));
  return done(o, 692, 'Treating the domestic water supply');
}
export const figures = [{
  name: '01-domestic-water-treatment', after: '## Treating the domestic water supply', svg: fig(),
  alt: 'Four stages of domestic water treatment in order. Sedimentation: large insoluble particles settle. Filtration: smaller insoluble particles are removed, for example through sand and gravel. Carbon: removes tastes and odours. Chlorination: kills microbes. Dissolved salts are not removed, so treated water is safe to drink but not pure.',
  caption: 'The four stages of domestic water treatment; dissolved salts are not removed.' }];
