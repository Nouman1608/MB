// Figure for Cambridge A Level Geography 9696, 7.1 Tropical climates: the Hadley circulation in four steps (cross-section, schematic).
import { C, svg, tx, rect, wrap, lines } from '../cambridge-a-geography-helpers.mjs';

export const slug = 'cambridge-a-level-geography-9696-tropical-climates';
const W = 900;

function hadley() {
  const o = [];
  o.push(rect(30, 100, 840, 340, '#e7f0f9', C.panelEdge, 2.5, 12));
  o.push(rect(30, 405, 840, 35, C.rock, C.rockDark, 2.5, 12));
  o.push(tx(60, 140, 'Top of the troposphere', { size: 14, fill: C.muted }));
  const A = (d, col, mk) => `<path d="${d}" fill="none" stroke="${col}" stroke-width="4.5" stroke-linecap="round" marker-end="url(#${mk})"/>`;
  // rising at the equator
  o.push(A('M450,392 L450,172', C.rust, 'ahR'));
  // poleward flow aloft
  o.push(A('M462,172 C600,160 720,160 770,200', C.ink, 'ah'));
  o.push(A('M438,172 C300,160 180,160 130,200', C.ink, 'ah'));
  // sinking
  o.push(A('M770,208 L770,385', C.blue, 'ah'));
  o.push(A('M130,208 L130,385', C.blue, 'ah'));
  // trade winds at the surface
  o.push(A('M758,392 L470,392', C.tealDark, 'ahT'));
  o.push(A('M142,392 L430,392', C.tealDark, 'ahT'));
  const badge = (x, y, n) => `<circle cx="${x}" cy="${y}" r="16" fill="${C.mustard}" stroke="${C.ink}" stroke-width="2.5"/>` + tx(x, y + 6, String(n), { size: 17, weight: 700, anchor: 'middle' });
  o.push(badge(450, 290, 1), badge(610, 166, 2), badge(770, 300, 3), badge(610, 392, 4));
  o.push(tx(450, 465, 'Equator (ITCZ)', { size: 17, weight: 700, anchor: 'middle' }));
  o.push(tx(770, 465, '30°N', { size: 17, weight: 700, anchor: 'middle' }));
  o.push(tx(130, 465, '30°S', { size: 17, weight: 700, anchor: 'middle' }));
  const steps = [
    ['1', 'Intense heating near the equator makes air rise, cool and condense: heavy convective rain, low pressure.'],
    ['2', 'Air spreads polewards near the top of the troposphere.'],
    ['3', 'Air sinks near 30°N and 30°S, warms and dries: subtropical highs, clear skies.'],
    ['4', 'Trade winds return towards the equator and converge at the ITCZ, deflected by the Coriolis effect.'],
  ];
  steps.forEach(([n, s], i) => {
    const x = 30 + (i % 2) * 425, y = 490 + Math.floor(i / 2) * 100;
    o.push(rect(x, y, 415, 86, '#ffffff', C.panelEdge, 2.5, 12));
    o.push(lines(x + 52, y + 32, wrap(s, 345, 16), { size: 16 }, 21));
    o.push(`<circle cx="${x + 26}" cy="${y + 43}" r="16" fill="${C.mustard}" stroke="${C.ink}" stroke-width="2.5"/>`);
    o.push(tx(x + 26, y + 49, n, { size: 17, weight: 700, anchor: 'middle' }));
  });
  return svg(W, 700, 'Circulation of the tropical atmosphere', o.join('\n'));
}

export const figures = [
  { name: '01-hadley-circulation', after: '## The Hadley cell: the engine of tropical climates', svg: hadley(),
    alt: 'Cross-section from 30 degrees south to 30 degrees north. Air rises at the equator under the ITCZ, spreads polewards near the top of the troposphere, sinks near 30 degrees north and south, and returns as trade winds that converge at the ITCZ. Four numbered steps: heating makes air rise and give heavy convective rain with low pressure; air spreads polewards aloft; air sinks near 30 degrees, warms and dries, giving subtropical highs and clear skies; trade winds return and converge, deflected by the Coriolis effect.',
    caption: 'The Hadley circulation in four steps: rising air at the equator, poleward flow aloft, sinking near 30°N and 30°S, and trade winds returning.' },
];
