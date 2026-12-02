// Figure for Cambridge A Level Geography 9696, 8.3 Coral reefs: Darwin's subsidence sequence (fringing, barrier, atoll).
import { C, svg, tx, card, arr, rect, wrap, lines } from '../cambridge-a-geography-helpers.mjs';

export const slug = 'cambridge-a-level-geography-9696-coral-reefs';
const W = 900;
const CORAL = '#e3a58a';
const SEA = '#cfe0f2';

function sequence() {
  const o = [];
  const SL = 170, FL = 290, top = 110;
  const panels = [
    { x0: 30, name: '1  Fringing reef', desc: 'Grows from the shore, with little or no lagoon.' },
    { x0: 320, name: '2  Barrier reef', desc: 'Separated from the shore by a wide, deep lagoon.' },
    { x0: 610, name: '3  Atoll', desc: 'Ring of reef around a lagoon, with no central island.' },
  ];
  panels.forEach((p, i) => {
    const x0 = p.x0;
    o.push(rect(x0, top, 260, 330, '#ffffff', C.panelEdge, 2.5, 12));
    o.push(`<rect x="${x0 + 3}" y="${SL}" width="254" height="${FL - SL}" fill="${SEA}"/>`);
    o.push(`<line x1="${x0 + 3}" y1="${SL}" x2="${x0 + 257}" y2="${SL}" stroke="${C.blue}" stroke-width="2.5" stroke-dasharray="6 6"/>`);
    if (i === 0) {
      o.push(`<polygon points="${x0 + 72},${SL - 4} ${x0 + 94},${SL - 4} ${x0 + 94},${SL + 40} ${x0 + 72},${SL + 40}" fill="${CORAL}" stroke="${C.rust}" stroke-width="2"/>`);
      o.push(`<polygon points="${x0 + 166},${SL - 4} ${x0 + 188},${SL - 4} ${x0 + 188},${SL + 40} ${x0 + 166},${SL + 40}" fill="${CORAL}" stroke="${C.rust}" stroke-width="2"/>`);
      o.push(`<polygon points="${x0 + 60},${FL} ${x0 + 110},140 ${x0 + 150},140 ${x0 + 200},${FL}" fill="${C.rockDark}" stroke="${C.ink}" stroke-width="2.5" stroke-linejoin="round"/>`);
      o.push(tx(x0 + 130, 132, 'Island', { size: 15, anchor: 'middle', weight: 700 }));
    } else if (i === 1) {
      o.push(`<rect x="${x0 + 20}" y="${SL - 4}" width="22" height="${FL - SL + 4}" fill="${CORAL}" stroke="${C.rust}" stroke-width="2"/>`);
      o.push(`<rect x="${x0 + 218}" y="${SL - 4}" width="22" height="${FL - SL + 4}" fill="${CORAL}" stroke="${C.rust}" stroke-width="2"/>`);
      o.push(`<polygon points="${x0 + 95},${FL} ${x0 + 118},152 ${x0 + 142},152 ${x0 + 165},${FL}" fill="${C.rockDark}" stroke="${C.ink}" stroke-width="2.5" stroke-linejoin="round"/>`);
      o.push(tx(x0 + 130, 142, 'Smaller island', { size: 15, anchor: 'middle', weight: 700 }));
      o.push(tx(x0 + 74, 232, 'Lagoon', { size: 13, anchor: 'middle', fill: C.blue, weight: 700 }), tx(x0 + 188, 232, 'Lagoon', { size: 13, anchor: 'middle', fill: C.blue, weight: 700 }));
    } else {
      o.push(`<rect x="${x0 + 20}" y="${SL - 4}" width="22" height="${FL - SL + 4}" fill="${CORAL}" stroke="${C.rust}" stroke-width="2"/>`);
      o.push(`<rect x="${x0 + 218}" y="${SL - 4}" width="22" height="${FL - SL + 4}" fill="${CORAL}" stroke="${C.rust}" stroke-width="2"/>`);
      o.push(`<polygon points="${x0 + 95},${FL} ${x0 + 118},250 ${x0 + 142},250 ${x0 + 165},${FL}" fill="${C.rockDark}" stroke="${C.ink}" stroke-width="2.5" stroke-linejoin="round"/>`);
      o.push(tx(x0 + 130, 142, 'Island has sunk', { size: 15, anchor: 'middle', weight: 700 }));
      o.push(tx(x0 + 130, 214, 'Lagoon', { size: 15, anchor: 'middle', fill: C.blue, weight: 700 }));
    }
    o.push(tx(x0 + 250, SL - 8, 'Sea level', { size: 13, anchor: 'end', fill: C.blue }));
    o.push(tx(x0 + 16, 328, p.name, { size: 19, weight: 700, fill: C.tealDark }));
    o.push(lines(x0 + 16, 355, wrap(p.desc, 228, 16), { size: 16 }, 21));
  });
  o.push(arr(293, 215, 317, 215));
  o.push(arr(583, 215, 607, 215));
  o.push(rect(30, 460, 840, 70, '#ffffff', C.tealDark, 2.5, 12));
  o.push(tx(450, 490, 'Subsidence (Darwin): a fringing reef round a sinking island grows upward,', { size: 17, anchor: 'middle', weight: 700 }));
  o.push(tx(450, 514, 'becoming a barrier reef and then an atoll.', { size: 17, anchor: 'middle', weight: 700 }));
  o.push(tx(450, 556, 'Schematic cross-sections; coral shown in orange, island rock in brown.', { size: 14, anchor: 'middle', fill: C.muted }));
  return svg(W, 580, 'From fringing reef to atoll', o.join('\n'));
}

export const figures = [
  { name: '01-darwin-subsidence', after: '## Formation of the three reef types', svg: sequence(),
    alt: 'Three schematic cross-sections of a sinking island. In the first, a fringing reef grows from the shore with little or no lagoon. In the second, the island is smaller and a barrier reef is separated from it by a wide, deep lagoon. In the third, the island has sunk and an atoll is a ring of reef around a lagoon with no central island.',
    caption: 'Darwin’s subsidence theory: a fringing reef round a sinking island grows upward, becoming a barrier reef and then an atoll.' },
];
