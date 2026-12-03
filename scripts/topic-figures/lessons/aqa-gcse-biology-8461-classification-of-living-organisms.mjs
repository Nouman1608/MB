// AQA GCSE Biology 4.6.4: the seven Linnaean levels with the memory sentence (both lesson and notes give it).
import { C, svg, t } from '../style.mjs';
export const slug = 'aqa-gcse-biology-8461-classification-of-living-organisms';
const lv = ['Kingdom', 'Phylum', 'Class', 'Order', 'Family', 'Genus', 'Species'];
const word = ['King', 'Philip', 'Came', 'Over', 'For', 'Good', 'Soup'];
function build() {
  let o = '';
  const cx = 330, y0 = 130, bh = 56, gap = 14;
  lv.forEach((l, i) => {
    const w = 520 - i * 60, x = cx - w / 2, y = y0 + i * (bh + gap);
    o += `<rect x="${x}" y="${y}" width="${w}" height="${bh}" rx="12" fill="${i % 2 ? C.tealLight : C.teal}" stroke="${C.ink}" stroke-width="2.5"/>`;
    o += t(cx, y + 36, l, { size: 24, weight: 700, anchor: 'middle' });
    o += t(660, y + 36, word[i], { size: 22, fill: C.tealDark, weight: 700 });
    o += `<line x1="${cx + w / 2 + 6}" y1="${y + bh / 2}" x2="650" y2="${y + bh / 2}" stroke="${C.panelEdge}" stroke-width="2" stroke-dasharray="5 5"/>`;
  });
  const yb = y0 + 7 * (bh + gap) - 14;
  o += t(660, 118, 'Memory sentence', { size: 17, fill: C.muted, italic: true });
  o += `<line x1="850" y1="${y0 + 4}" x2="850" y2="${yb - 6}" stroke="${C.ink}" stroke-width="3.5" marker-end="url(#ah)"/>`;
  o += t(450, yb + 36, 'Going down: groups get smaller and members share more features.', { size: 18, weight: 700, anchor: 'middle' });
  o += t(450, yb + 64, 'Each group sits inside the one above it.', { size: 18, anchor: 'middle', fill: C.muted });
  return svg(900, yb + 94, 'The seven Linnaean levels', o, 'Largest group at the top, species at the bottom');
}
export const figures = [{
  name: '01-seven-levels', after: '## The Linnaean hierarchy', svg: build(),
  alt: 'Seven stacked boxes that get narrower going down: kingdom, phylum, class, order, family, genus and species. Beside them the memory sentence King Philip Came Over For Good Soup gives the first word for each level. An arrow points down and a note says groups get smaller and members share more features going down.',
  caption: 'The seven Linnaean levels, from kingdom down to species, with the memory sentence.',
}];
