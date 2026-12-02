// Cambridge 9700 18.1.4: taxonomic hierarchy (from the revision notes).
import { C, svg, t, arrow, W, fig } from '../cambridge-a-bio-helpers.mjs';
export const slug = 'cambridge-a-level-biology-9700-classification';
const ranks = ['Kingdom', 'Phylum', 'Class', 'Order', 'Family', 'Genus', 'Species'];
function f() {
  let b = '';
  const top = 110, bh = 56, gap = 12, cx = 360;
  ranks.forEach((r, i) => {
    const w = 640 - i * 80, y = top + i * (bh + gap);
    b += `<rect x="${cx - w / 2}" y="${y}" width="${w}" height="${bh}" rx="10" fill="${i === 6 ? '#f2e7b8' : C.tealLight}" stroke="${C.tealDark}" stroke-width="2.5"/>`;
    b += t(cx, y + 37, r, { size: 24, weight: 700, anchor: 'middle' });
  });
  const bottom = top + 7 * (bh + gap) - gap;
  b += arrow(700, top + 10, 700, bottom - 10, { color: C.rust, marker: 'ahR', w: 4 });
  b += t(724, top + 150, 'Lower rank:', { size: 17, weight: 700, fill: C.rust });
  b += t(724, top + 176, 'fewer, more', { size: 17, fill: C.rust });
  b += t(724, top + 200, 'closely related', { size: 17, fill: C.rust });
  b += t(724, top + 224, 'organisms', { size: 17, fill: C.rust });
  const y2 = bottom + 34;
  b += `<rect x="40" y="${y2}" width="820" height="84" rx="12" fill="#fff" stroke="${C.panelEdge}" stroke-width="2.5"/>`;
  b += t(450, y2 + 34, 'Two organisms in the same genus are also in the same family, order, class, phylum and kingdom.', { size: 17, anchor: 'middle' });
  b += t(450, y2 + 64, 'Binomial examples: ‹Panthera› ‹leo› (lion) and ‹Panthera› ‹tigris› (tiger) share the genus ‹Panthera›.', { size: 17, anchor: 'middle' });
  return svg(W, y2 + 84 + 36, 'Taxonomic hierarchy', b);
}
export const figures = [
  fig('01-taxonomic-hierarchy', '## The taxonomic hierarchy (18.1.4)', f(),
    'A stack of seven bars narrowing downwards: kingdom, phylum, class, order, family, genus and species. An arrow beside the stack shows that a lower rank means fewer, more closely related organisms. Two organisms in the same genus are also in the same family, order, class, phylum and kingdom; the lion Panthera leo and tiger Panthera tigris share the genus Panthera.',
    'The taxonomic hierarchy narrows from kingdom to species.'),
];
