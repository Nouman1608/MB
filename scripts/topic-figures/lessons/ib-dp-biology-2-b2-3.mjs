// IB DP Biology B2.3 Cell specialization: surface area to volume ratio falls as a sphere grows. Numbers from worked example 2 in "B2.3.6 Why most cells are small".
import { C, svg, panel, t } from '../style.mjs';

export const slug = 'ib-dp-biology-2-b2-3';
const W = 900;

function ratio() {
  const o = [];
  o.push(panel(30, 110, 840, 90, C.cream, C.olive));
  o.push(t(450, 142, 'For a sphere of radius r', { size: 18, weight: 700, anchor: 'middle' }));
  o.push(t(200, 176, 'surface area = 4πr²', { size: 19, anchor: 'middle' }), t(450, 176, 'volume = (4/3)πr³', { size: 19, anchor: 'middle' }), t(715, 176, 'surface area ÷ volume = 3 ÷ r', { size: 19, weight: 700, anchor: 'middle' }));
  o.push(panel(30, 220, 840, 440));
  const sc = 10, base = 530;
  const cells = [[2, 1.5, 170], [5, 0.6, 400], [10, 0.3, 690]];
  for (const [r, ratioV, cx] of cells) {
    o.push(`<circle cx="${cx}" cy="${base - r * sc}" r="${r * sc}" fill="${C.teal}" stroke="${C.ink}" stroke-width="3"/>`);
    o.push(t(cx, base + 40, `radius ${r} µm`, { size: 20, weight: 700, anchor: 'middle' }));
    o.push(t(cx, base + 72, `SA ÷ V = 3 ÷ ${r}`, { size: 18, anchor: 'middle' }));
    o.push(t(cx, base + 102, `= ${ratioV} µm⁻¹`, { size: 22, weight: 700, fill: ratioV === 1.5 ? C.tealDark : ratioV === 0.6 ? C.olive : C.rust, anchor: 'middle' }));
  }
  o.push(t(450, 262, 'Circles are drawn to scale. As radius rises, the ratio falls.', { size: 18, fill: C.muted, anchor: 'middle' }));
  o.push(`<rect x="30" y="680" width="840" height="60" rx="12" fill="#ffffff" stroke="${C.panelEdge}" stroke-width="2.5"/>`);
  o.push(t(450, 717, 'A large cell has too little surface for its volume to exchange materials fast enough.', { size: 18, weight: 700, anchor: 'middle' }));
  return svg(W, 770, 'Why most cells are small', o.join('\n'), 'Surface area to volume ratio of spheres');
}

export const figures = [
  { name: '01-sa-to-v-spheres', after: '## B2.3.6 Why most cells are small', svg: ratio(),
    alt: 'Three spheres drawn to scale. Radius 2 micrometres has a surface area to volume ratio of 3 divided by 2, which is 1.5 per micrometre. Radius 5 micrometres gives 0.6 per micrometre. Radius 10 micrometres gives 0.3 per micrometre. The ratio falls as the sphere grows.',
    caption: 'The surface area to volume ratio of a sphere is 3 ÷ r, so it falls as the cell gets larger.' },
];
