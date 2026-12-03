// Figure for Cambridge A Level Geography 9696, 7.4 Sustainable management of tropical environments: why management is difficult.
import { C, svg, tx, rect, wrap, lines } from '../cambridge-a-geography-helpers.mjs';

export const slug = 'cambridge-a-level-geography-9696-sustainable-management-of-tropical-environments';
const W = 900;

function difficulty() {
  const o = [];
  const phys = [
    ['R', 'Nutrients are in the biomass, so cleared soils lose fertility within a few years'],
    ['R', 'Bare soils under heavy rain: leaching, erosion, laterite crusts'],
    ['R', 'Secondary forest takes decades to regain structure'],
    ['S', 'Rainfall varies, so safe stocking levels change from year to year'],
    ['S', 'Balance depends on fire and grazing: too much or too little changes it'],
  ];
  const hum = [
    'Poverty makes short-term use rational',
    'Insecure land rights discourage long-term care',
    'Global demand rewards conversion',
    'Remote areas are hard to police',
    'Interests conflict: governments, companies, farmers, indigenous peoples, conservationists',
    'Wildlife damages crops and livestock',
  ];
  o.push(rect(30, 100, 420, 470, '#ffffff', C.tealDark, 2.5, 12));
  o.push(rect(30, 100, 420, 46, C.tealDark, C.tealDark, 2.5, 12));
  o.push(tx(240, 131, 'Physical', { size: 21, weight: 700, anchor: 'middle', fill: '#ffffff' }));
  let y = 176;
  phys.forEach(([k, s]) => {
    const col = k === 'R' ? C.tealDark : C.olive;
    o.push(`<circle cx="56" cy="${y - 5}" r="9" fill="${k === 'R' ? C.tealLight : C.cream}" stroke="${col}" stroke-width="2.5"/>`);
    const ls = wrap(s, 350, 16);
    o.push(lines(78, y, ls, { size: 16 }, 21));
    y += ls.length * 21 + 18;
  });
  o.push(`<circle cx="56" cy="528" r="9" fill="${C.tealLight}" stroke="${C.tealDark}" stroke-width="2.5"/>`);
  o.push(tx(74, 534, 'Rainforest', { size: 15 }));
  o.push(`<circle cx="190" cy="528" r="9" fill="${C.cream}" stroke="${C.olive}" stroke-width="2.5"/>`);
  o.push(tx(208, 534, 'Savanna', { size: 15 }));
  o.push(rect(470, 100, 400, 470, '#ffffff', C.rust, 2.5, 12));
  o.push(rect(470, 100, 400, 46, C.rust, C.rust, 2.5, 12));
  o.push(tx(670, 131, 'Human', { size: 21, weight: 700, anchor: 'middle', fill: '#ffffff' }));
  y = 176;
  hum.forEach((s) => {
    o.push(`<circle cx="494" cy="${y - 5}" r="5" fill="${C.rust}"/>`);
    const ls = wrap(s, 340, 16);
    o.push(lines(512, y, ls, { size: 16 }, 21));
    y += ls.length * 21 + 18;
  });
  return svg(W, 596, 'Why management is difficult', o.join('\n'));
}

export const figures = [
  { name: '01-management-difficulties', after: '## Why tropical ecosystems are hard to manage sustainably', svg: difficulty(),
    alt: 'Two columns. Physical problems: rainforest nutrients are in the biomass so cleared soils lose fertility within a few years; bare soils under heavy rain suffer leaching, erosion and laterite crusts; secondary forest takes decades to regain structure; savanna rainfall varies so safe stocking levels change from year to year; savanna balance depends on fire and grazing. Human problems: poverty, insecure land rights, global demand, remote areas hard to police, conflicting interests, and wildlife damaging crops and livestock.',
    caption: 'Physical and human reasons why tropical ecosystems are hard to manage sustainably; physical points are marked rainforest or savanna.' },
];
