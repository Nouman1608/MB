// Figures for OxfordAQA International GCSE Geography 9230, Water and energy (3.2.3.1).
// Sand dams in Kitui, Kenya: facts are the lesson's own (no figures given).
import { C, svg, t, arrow } from '../style.mjs';
import { rect } from '../shapes.mjs';
import { wt } from './oxfordaqa-igcse-geography-9230-helpers.mjs';

export const slug = 'oxfordaqa-igcse-geography-9230-water-and-energy';
const W = 900;
const poly = (pts, fill, stroke = C.rockDark, sw = 3) => `<polygon points="${pts.map((p) => p.join(',')).join(' ')}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>`;

function sanddam() {
  const o = [];
  o.push(rect(60, 105, 780, 330, '#eaf2f6', 'none', 0, 0));
  o.push(poly([[60, 360], [840, 360], [840, 435], [60, 435]], C.rock));
  // sand behind the wall
  o.push(poly([[150, 360], [330, 322], [520, 296], [520, 360]], C.sand));
  // stored water in the sand
  o.push(poly([[205, 360], [330, 338], [520, 322], [520, 360]], '#a9c8e8', C.blue, 2));
  [[260, 352], [310, 349], [360, 346], [410, 343], [460, 340], [500, 337], [285, 356], [385, 351], [440, 348]].forEach(([x, y]) => o.push(`<circle cx="${x}" cy="${y}" r="3.5" fill="${C.blue}"/>`));
  // wall
  o.push(poly([[520, 280], [550, 280], [550, 395], [520, 395]], '#9aa3ab', C.ink, 3));
  // well
  o.push(`<rect x="395" y="262" width="12" height="82" fill="#ffffff" stroke="${C.ink}" stroke-width="2.5"/>`);
  o.push(`<rect x="385" y="252" width="32" height="12" rx="3" fill="${C.rust}" stroke="${C.ink}" stroke-width="2.5"/>`);
  // river flow, dry bed downstream
  o.push(arrow(80, 345, 140, 345, { color: C.blue, marker: 'ah', w: 5 }));
  o.push(t(70, 328, 'River flows after rain', { size: 14, weight: 700, fill: C.blue }));
  o.push(t(780, 350, 'Dry river bed', { size: 14, weight: 700, anchor: 'middle', fill: C.muted }));
  o.push(t(690, 405, 'Bed rock', { size: 13, anchor: 'middle', fill: C.muted }));
  // labels
  o.push(t(70, 150, 'Seasonal river bed in Kitui, Kenya:', { size: 17, weight: 700 }));
  o.push(t(70, 172, 'rivers flow only after rain', { size: 15 }));
  o.push(arrow(590, 306, 556, 306, { color: C.ink, w: 2.5 }));
  o.push(wt(598, 301, 'Small concrete wall built across the river bed', 19, { size: 15, weight: 700 }, 19).svg);
  o.push(arrow(260, 248, 260, 325, { color: C.olive, marker: 'ahO', w: 2.5 }));
  o.push(t(190, 212, 'Sand collects behind the wall', { size: 15, weight: 700, fill: C.olive }));
  o.push(t(190, 232, 'when the river flows', { size: 15, weight: 700, fill: C.olive }));
  o.push(wt(430, 238, 'Well or pipe reaches the stored water in the dry season', 24, { size: 14, weight: 700, fill: C.rust, anchor: 'start' }, 18).svg);
  o.push(t(300, 387, 'Water stored within the sand,', { size: 14, weight: 700, fill: C.blue, anchor: 'middle' }));
  o.push(t(300, 405, 'protected from evaporation; sand filters it', { size: 14, weight: 700, fill: C.blue, anchor: 'middle' }));
  // pros and cons
  const adv = ['Low cost', 'Built and maintained by local people with simple tools', 'Water close to home, saving women and children hours of walking', 'Cleaner water, because sand filters it'];
  const dis = ['Needs a suitable river bed', 'Can take years to fill with sand', 'Yields are limited and may not supply a large population'];
  [['Advantages', adv, C.tealLight, C.tealDark, 50], ['Disadvantages', dis, '#f3d9c8', C.rust, 465]].forEach(([h, items, fill, edge, x]) => {
    o.push(rect(x, 460, 385, 190, fill, edge, 3, 14));
    o.push(t(x + 20, 492, h, { size: 20, weight: 700, fill: edge }));
    let y = 520;
    items.forEach((it) => { const b = wt(x + 20, y, `• ${it}`, 44, { size: 15 }, 19); o.push(b.svg); y += b.height + 8; });
  });
  return svg(W, 690, 'Sand dam: a local water scheme in Kitui, Kenya', o.join('\n'));
}

export const figures = [
  { name: '01-sand-dam', after: '## Water: towards a sustainable future', svg: sanddam(),
    alt: 'Cross-section of a sand dam: a small concrete wall across a seasonal river bed, sand collecting behind it with water stored inside the sand, and a well reaching the water in the dry season. Below: advantages and disadvantages.',
    caption: 'How a sand dam works in Kitui, Kenya, with its advantages and disadvantages from the lesson (schematic).' },
];
