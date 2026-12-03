// Figure for Cambridge A Level Geography 9696, 7.3 Humid tropical and seasonally humid tropical ecosystems:
// Gersmehl comparison (relative sizes only; the notes give no numbers).
import { C, svg, tx, rect } from '../cambridge-a-geography-helpers.mjs';

export const slug = 'cambridge-a-level-geography-9696-humid-tropical-rainforest-ecosystems-and-seasonally-humid';
const W = 900;

function gersmehl() {
  const o = [];
  const circ = (cx, cy, r, fill, edge) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${edge}" stroke-width="3"/>`;
  const link = (a, b, wd, col, marker) => {
    const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy);
    const ux = dx / d, uy = dy / d;
    const x1 = a.x + ux * (a.r + 6), y1 = a.y + uy * (a.r + 6);
    const x2 = b.x - ux * (b.r + 8 + wd * 1.9), y2 = b.y - uy * (b.r + 8 + wd * 1.9);
    return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${col}" stroke-width="${wd}" marker-end="url(#${marker})"/>`;
  };
  const panel = (x0, title, edge, fill, marker, bio, soil, flowW, feature, flows) => {
    o.push(rect(x0, 100, 410, 400, '#ffffff', C.panelEdge, 2.5, 12));
    o.push(tx(x0 + 205, 138, title, { size: 22, weight: 700, anchor: 'middle', fill: edge }));
    const B = { x: x0 + 205, y: 230, r: bio }, L = { x: x0 + 335, y: 375, r: 20 }, S = { x: x0 + 75, y: 375, r: soil };
    o.push(link(B, L, flowW, edge, marker), link(L, S, flowW, edge, marker), link(S, B, flowW, edge, marker));
    o.push(circ(B.x, B.y, B.r, fill, edge), circ(L.x, L.y, L.r, fill, edge), circ(S.x, S.y, S.r, fill, edge));
    o.push(tx(B.x - B.r - 12, B.y + 6, 'Biomass', { size: 16, weight: 700, anchor: 'end' }));
    o.push(tx(L.x, L.y + L.r + 24, 'Litter', { size: 16, weight: 700, anchor: 'middle' }));
    o.push(tx(S.x, S.y + S.r + 24, 'Soil', { size: 16, weight: 700, anchor: 'middle' }));
    o.push(tx(x0 + 205, 462, flows, { size: 16, anchor: 'middle', weight: 700 }));
    o.push(tx(x0 + 205, 486, feature, { size: 15, anchor: 'middle' }));
  };
  panel(30, 'Rainforest', C.tealDark, C.tealLight, 'ahT', 66, 22, 7, 'Mycorrhizae speed uptake', 'Large, fast flows');
  panel(460, 'Savanna', C.olive, C.cream, 'ahO', 40, 38, 3, 'Fire returns nutrients as ash; some nitrogen lost', 'Smaller, seasonal flows');
  o.push(tx(450, 534, 'Circle size shows the size of the store and arrow width the size of the flow: relative sizes only, not to scale.', { size: 14, anchor: 'middle', fill: C.muted }));
  return svg(W, 556, 'Gersmehl diagrams compared', o.join('\n'));
}

export const figures = [
  { name: '01-gersmehl-compared', after: '## Nutrient cycling: reading a Gersmehl diagram', svg: gersmehl(),
    alt: 'Two Gersmehl nutrient-cycle diagrams with circles for biomass, litter and soil joined by arrows. Rainforest: the biomass store is largest, litter and soil stores are small, flows are large and fast, and mycorrhizae speed uptake. Savanna: a smaller biomass store, a small litter store, a relatively larger soil store, smaller seasonal flows, and fire returns nutrients as ash with some nitrogen lost.',
    caption: 'Gersmehl comparison of rainforest and savanna: relative sizes of stores and flows, not to scale.' },
];
