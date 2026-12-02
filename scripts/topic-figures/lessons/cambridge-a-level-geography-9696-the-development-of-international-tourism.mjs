// Figure for Cambridge A Level Geography 9696, 13.3 The development of international tourism: Butler's life cycle (schematic).
import { C, svg, tx, rect, line, dash, card } from '../cambridge-a-geography-helpers.mjs';

export const slug = 'cambridge-a-level-geography-9696-the-development-of-international-tourism';
const W = 900;

function butler() {
  const o = [];
  const base = 420, top = 130;
  o.push(line(90, base, 860, base, C.ink, 3), line(90, base, 90, top - 10, C.ink, 3));
  o.push(tx(90, top - 22, 'Number of visitors', { size: 16, weight: 700 }));
  o.push(tx(860, base + 62, 'Time', { size: 16, weight: 700, anchor: 'end' }));
  const bounds = [100, 205, 315, 440, 550, 650];
  const names = ['Exploration', 'Involvement', 'Development', 'Consolidation', 'Stagnation'];
  // stage separators
  [205, 315, 440, 550, 650].forEach((x) => o.push(dash(x, base, x, top + 40, '#c9d6d4', 2)));
  names.forEach((n, i) => o.push(tx((bounds[i] + bounds[i + 1]) / 2, base + 26, n, { size: 14, weight: 700, anchor: 'middle', fill: C.tealDark })));
  o.push(tx(750, base + 26, 'Possible outcomes', { size: 15, weight: 700, anchor: 'middle', fill: C.rust }));
  // main curve
  o.push(`<path d="M100,402 C185,402 245,396 310,340 C375,284 425,232 505,208 C545,196 590,190 650,190" fill="none" stroke="${C.tealDark}" stroke-width="5" stroke-linecap="round"/>`);
  // outcomes
  const out = (d, col, mk) => `<path d="${d}" fill="none" stroke="${col}" stroke-width="4" stroke-linecap="round" marker-end="url(#${mk})"/>`;
  o.push(out('M650,190 C670,186 700,155 735,140', C.tealDark, 'ahT'));
  o.push(out('M650,190 C675,190 705,192 735,194', C.olive, 'ahO'));
  o.push(out('M650,190 C675,205 705,290 735,330', C.rust, 'ahR'));
  o.push(tx(748, 146, 'Rejuvenation', { size: 16, weight: 700, fill: C.tealDark }));
  o.push(tx(748, 200, 'Stabilisation', { size: 16, weight: 700, fill: C.olive }));
  o.push(tx(748, 336, 'Decline', { size: 16, weight: 700, fill: C.rust }));
  o.push(tx(450, 520, 'Plog (1974): allocentric travellers arrive early; psychocentric travellers arrive at the mass stage.', { size: 15, anchor: 'middle', weight: 700 }));
  o.push(tx(450, 546, 'Butler (1980): schematic curve, not to scale.', { size: 14, anchor: 'middle', fill: C.muted }));
  return svg(W, 570, 'Butler’s tourism area life cycle', o.join('\n'));
}

export const figures = [
  { name: '01-butler-life-cycle', after: '## Critically evaluating Butler\'s life cycle model', svg: butler(),
    alt: 'Schematic S-shaped curve of visitor numbers over time through Butler’s stages: exploration, involvement, development, consolidation and stagnation, after which three outcomes branch off: rejuvenation, stabilisation or decline. A note records Plog: allocentric travellers arrive early and psychocentric travellers arrive at the mass stage.',
    caption: 'Butler’s life cycle model: five stages, then rejuvenation, stabilisation or decline. Schematic, not to scale.' },
];
