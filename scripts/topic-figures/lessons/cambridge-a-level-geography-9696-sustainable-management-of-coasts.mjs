// Figure for Cambridge A Level Geography 9696, 8.4 Sustainable management of coasts: hard and soft engineering at a glance.
import { C, svg, tx, rect, wrap, lines } from '../cambridge-a-geography-helpers.mjs';

export const slug = 'cambridge-a-level-geography-9696-sustainable-management-of-coasts';
const W = 900;

function methods() {
  const o = [];
  const hard = [
    ['Sea wall', 'Reflects energy; beach scour in front; costly'],
    ['Revetment', 'Sloping; absorbs energy'],
    ['Rock armour', 'Boulders dissipate energy through gaps'],
    ['Gabions', 'Cheap stone cages; short life'],
    ['Groynes', 'Trap drift; starve downdrift beaches'],
    ['Offshore breakwater or reef', 'Waves break early; changes drift'],
    ['Surge barrier', 'Closes for forecast surges; estuaries only'],
  ];
  const soft = [
    ['Beach nourishment', 'Wider beach absorbs energy; must be repeated'],
    ['Recycling and reprofiling', 'Move drifted sediment back'],
    ['Dune regeneration', 'Fencing, marram, boardwalks'],
    ['Managed realignment', 'Breach defences; saltmarsh absorbs energy'],
    ['Mangrove and saltmarsh restoration', 'Slow water, trap sediment'],
    ['Cliff drainage and regrading', 'Reduce slumping'],
  ];
  const col = (x, w, head, items, fill, edge) => {
    o.push(rect(x, 100, w, 480, '#ffffff', edge, 2.5, 12));
    o.push(rect(x, 100, w, 46, edge, edge, 2.5, 12));
    o.push(tx(x + w / 2, 131, head, { size: 21, weight: 700, anchor: 'middle', fill: '#ffffff' }));
    let y = 168;
    items.forEach(([a, b]) => {
      const la = wrap(a, w - 32, 17), lb = wrap(b, w - 32, 15);
      o.push(lines(x + 16, y, la, { size: 17, weight: 700, fill: edge }, 21));
      y += la.length * 21;
      o.push(lines(x + 16, y, lb, { size: 15 }, 19));
      y += lb.length * 19 + 16;
    });
  };
  col(30, 410, 'Hard engineering', hard, '#f3d9c8', C.rust);
  col(460, 410, 'Soft engineering', soft, C.tealLight, C.tealDark);
  return svg(W, 610, 'Coastal management methods', o.join('\n'));
}

export const figures = [
  { name: '01-hard-soft-engineering', after: '## Soft engineering: how each method works', svg: methods(),
    alt: 'Two columns. Hard engineering: sea wall, revetment, rock armour, gabions, groynes, offshore breakwater or reef, and surge barrier, each with a one-line note. Soft engineering: beach nourishment, recycling and reprofiling, dune regeneration, managed realignment, mangrove and saltmarsh restoration, and cliff drainage and regrading, each with a one-line note.',
    caption: 'Hard and soft engineering methods with a one-line recall of each.' },
];
