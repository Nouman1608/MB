// AQA GCSE Biology 4.7.2: trophic levels (notes table) with the approximate 10% transfer (lesson and notes agree).
import { C, svg, t } from '../style.mjs';
export const slug = 'aqa-gcse-biology-8461-trophic-levels-in-an-ecosystem';
function build() {
  const rows = [
    ['4', 'Tertiary consumers', 'Carnivores that eat other carnivores', '#f3d9c8'],
    ['3', 'Secondary consumers', 'Carnivores that eat herbivores', '#f1e3c0'],
    ['2', 'Primary consumers', 'Herbivores', '#dbe8c4'],
    ['1', 'Producers', 'Plants and algae (make their own food)', '#c7dfb8'],
  ];
  const cx = 330, bh = 84, gap = 40, y0 = 130;
  let o = '';
  rows.forEach(([n, name, who, f], i) => {
    const w = 300 + i * 90, x = cx - w / 2, y = y0 + i * (bh + gap);
    o += `<rect x="${x}" y="${y}" width="${w}" height="${bh}" rx="12" fill="${f}" stroke="${C.ink}" stroke-width="2.5"/>`;
    o += t(cx, y + 36, `Level ${n}: ${name}`, { size: 19, weight: 700, anchor: 'middle' });
    o += t(cx, y + 64, who, { size: 16, anchor: 'middle' });
    if (i < 3) {
      const ya = y + bh + gap - 6, yb = y + bh + 6;
      o += `<line x1="${cx + 330}" y1="${ya}" x2="${cx + 330}" y2="${yb}" stroke="${C.ink}" stroke-width="3.5" marker-end="url(#ah)"/>`;
    }
  });
  const yEnd = y0 + 4 * bh + 3 * gap;
  for (let i = 0; i < 3; i++) {
    const y = y0 + i * (bh + gap) + bh + gap / 2 + 6;
    o += t(cx + 346, y, 'about 10% of biomass passes up', { size: 16, fill: C.muted, italic: true });
  }
  o += t(450, yEnd + 36, 'Each level has less biomass than the one below, so it supports fewer organisms.', { size: 17, weight: 700, anchor: 'middle' });
  return svg(1000, yEnd + 66, 'Trophic levels', o, 'Level 1 is at the bottom; the diagram is a schematic, not to scale');
}
export const figures = [{
  name: '01-trophic-levels', after: '## Numbering the trophic levels', svg: build(),
  alt: 'Four stacked bars, wider at the bottom. Level 1 is producers: plants and algae, which make their own food. Level 2 is primary consumers: herbivores. Level 3 is secondary consumers: carnivores that eat herbivores. Level 4 is tertiary consumers: carnivores that eat other carnivores. Arrows point upward between the levels and are labelled about 10 percent of biomass passes up. A note says each level has less biomass than the one below, so it supports fewer organisms.',
  caption: 'Trophic levels: about 10% of biomass passes up from one level to the next.',
}];
