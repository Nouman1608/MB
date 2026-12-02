// IB DP ESS 2.4 Climate and biomes: main limiting factor and typical adaptations for seven land biomes (guide and notes agree).
import { C, svg, panel, t } from '../style.mjs';
import { box, F } from '../ibdp-ess-helpers.mjs';

export const slug = 'ib-dp-environmental-systems-and-societies-2-4';

const rows = [
  ['Tropical rainforest', ['light at ground level,', 'poor soils'], ['emergents, drip tips, buttress', 'roots, epiphytes']],
  ['Hot desert', ['water'], ['deep or wide roots, succulence,', 'small or spiny leaves, nocturnal animals']],
  ['Tundra', ['cold, short season,', 'permafrost'], ['low cushion plants, shallow roots,', 'thick fur, migration']],
  ['Boreal forest', ['cold, acidic soils'], ['needles, evergreen,', 'conical shape']],
  ['Temperate deciduous forest', ['winter cold'], ['leaf fall, hibernation']],
  ['Tropical grassland', ['drought, fire'], ['deep roots, thick bark,', 'migration following rain']],
  ['Temperate grassland', ['summer drought'], ['deep dense roots,', 'growth from the base']],
];

function fig() {
  const o = [];
  o.push(panel(20, 110, 860, 600));
  const cx = [{ x: 40, w: 240, h: 'Biome', f: F.teal }, { x: 290, w: 240, h: 'Main limiting factor', f: F.cream }, { x: 540, w: 320, h: 'Typical adaptations', f: F.green }];
  cx.forEach((c) => o.push(box(c.x, 130, c.w, 44, [[c.h, { weight: 700 }]], { fill: c.f, size: 19 })));
  rows.forEach((r, i) => {
    const y = 186 + i * 74;
    o.push(box(40, y, 240, 66, [[r[0], { weight: 700 }]], { fill: '#ffffff', size: 17, lh: 22 }));
    o.push(box(290, y, 240, 66, r[1], { fill: '#ffffff', size: 17, lh: 22 }));
    o.push(box(540, y, 320, 66, r[2], { fill: '#ffffff', size: 17, lh: 22 }));
  });
  return svg(900, 740, 'Biomes, limiting factors and adaptations', o.join('\n'), 'Link each adaptation to the factor it helps the organism cope with');
}

export const figures = [
  { name: '01-biome-factor-adaptation', after: '## Limiting factors and adaptations by biome', svg: fig(),
    alt: 'A three-column table for seven land biomes. Tropical rainforest: light at ground level and poor soils; emergents, drip tips, buttress roots and epiphytes. Hot desert: water; deep or wide roots, succulence, small or spiny leaves and nocturnal animals. Tundra: cold, short season and permafrost; low cushion plants, shallow roots, thick fur and migration. Boreal forest: cold and acidic soils; needles, evergreen and conical shape. Temperate deciduous forest: winter cold; leaf fall and hibernation. Tropical grassland: drought and fire; deep roots, thick bark and migration following rain. Temperate grassland: summer drought; deep dense roots and growth from the base.',
    caption: 'Each biome has a main limiting factor, and its typical adaptations are linked to that factor.' },
];
