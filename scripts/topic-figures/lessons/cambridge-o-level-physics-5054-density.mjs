// Figures for Cambridge O Level Physics 5054, Density (subtopic 1.4). Symbols only, no worked numbers.
import { C, svg, panel, t, arrow, path } from '../style.mjs';
import { dash, line, dot, rect, note } from '../shapes.mjs';

export const slug = 'cambridge-o-level-physics-5054-density';
const W = 900;

function cyl(x, level, extra = '') {
  const top = 160, bot = 400, w = 80;
  let s = `<rect x="${x}" y="${level}" width="${w}" height="${bot - level}" fill="#bcd9ee" stroke="none"/>`;
  s += extra;
  s += `<path d="M${x} ${top} L${x} ${bot} L${x + w} ${bot} L${x + w} ${top}" fill="none" stroke="${C.ink}" stroke-width="3.5" stroke-linejoin="round"/>`;
  for (let y = top + 20; y < bot; y += 20) s += line(x + w - 14, y, x + w, y, C.ink, 2);
  return s;
}

function displacement() {
  const o = [];
  o.push(t(150, 130, '1  Mass m (dry)', { size: 19, weight: 700, anchor: 'middle' }));
  o.push(t(400, 130, '2  Read V₁', { size: 19, weight: 700, anchor: 'middle' }));
  o.push(t(650, 130, '3  Lower the stone, read V₂', { size: 19, weight: 700, anchor: 'middle' }));
  // balance with stone
  o.push(rect(70, 340, 160, 60, '#dfe5e8', C.ink, 3, 8));
  o.push(rect(96, 352, 70, 28, '#ffffff', C.ink, 2, 3));
  o.push(t(131, 373, 'm', { size: 19, weight: 700, anchor: 'middle' }));
  o.push(rect(95, 322, 110, 18, '#c3ccd1', C.ink, 2.5, 3));
  o.push(`<path d="M120 322 Q118 286 148 280 Q184 276 182 322 Z" fill="${C.rock}" stroke="${C.rockDark}" stroke-width="3"/>`);
  o.push(t(150, 428, 'electronic balance', { size: 16, fill: C.muted, anchor: 'middle' }));
  // cylinder 1
  o.push(cyl(360, 300));
  o.push(dash(360, 300, 478, 300, C.blue, 2));
  o.push(t(484, 306, 'V₁', { size: 20, weight: 700, fill: C.blue }));
  o.push(t(400, 428, 'measuring cylinder', { size: 16, fill: C.muted, anchor: 'middle' }));
  // cylinder 2 with stone on a thread
  const stone = `<line x1="650" y1="150" x2="650" y2="338" stroke="${C.ink}" stroke-width="2.5"/><path d="M628 360 Q626 334 650 330 Q676 332 674 360 Q664 378 640 376 Z" fill="${C.rock}" stroke="${C.rockDark}" stroke-width="3"/>`;
  o.push(cyl(610, 240, ''));
  o.push(stone);
  o.push(dash(610, 300, 700, 300, C.blue, 2));
  o.push(dash(610, 240, 748, 240, C.blue, 2));
  o.push(t(754, 246, 'V₂', { size: 20, weight: 700, fill: C.blue }));
  o.push(t(704, 306, 'V₁', { size: 20, weight: 700, fill: C.blue }));
  o.push(arrow(742, 296, 742, 246, { color: C.tealDark, marker: 'ahT', w: 3 }));
  o.push(t(758, 282, 'rise = V', { size: 17, weight: 700, fill: C.tealDark }));
  const n = note(60, 462, 780, [
    'Irregular solid that sinks: mass first, then the rise in the liquid level is its volume.',
    ['Volume V = V₂ − V₁; density ρ = m ÷ V', { fill: C.tealDark, weight: 700 }],
    'The three methods differ only in how V is found.',
  ]);
  o.push(n.svg);
  return svg(W, 462 + n.height + 40, 'Density by displacement', o.join('\n'));
}

export const figures = [
  { name: '01-displacement-method', after: '## Method 3: density of an irregular solid that sinks', svg: displacement(),
    alt: 'Three steps for the density of an irregular solid that sinks: find its dry mass m on an electronic balance, read the liquid level V1 in a measuring cylinder, then lower the stone on a thread and read the higher level V2. The rise V2 minus V1 is the volume, and density is m divided by V.',
    caption: 'Displacement method: the rise in the liquid level is the volume of the stone.' },
];

