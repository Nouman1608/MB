// OCR GCSE Maths J560 10.02 Perimeter calculations: arc, sector, semicircle and quarter-circle perimeters.
import { C, t, ln, sector, arcPath, pt, circ, make, box } from '../ocr-gcse-maths-j560-helpers.mjs';
export const slug = 'ocr-gcse-mathematics-j560-perimeter-calculations';
const o = [];
const curved = C.rust, straight = C.blue;
const panels = [
  { x: 25, head: 'Sector' },
  { x: 315, head: 'Semicircle' },
  { x: 605, head: 'Quarter circle' },
];
panels.forEach((p) => {
  o.push(`<rect x="${p.x}" y="125" width="270" height="300" rx="14" fill="#fff" stroke="${C.panelEdge}" stroke-width="2.5"/>`);
  o.push(t(p.x + 135, 162, p.head, { size: 23, weight: 700, anchor: 'middle', fill: C.tealDark }));
});
// sector, angle theta (drawn 70 degrees)
{
  const cx = 85, cy = 330, r = 130, a1 = 70;
  const [x0, y0] = pt(cx, cy, r, 0), [x1, y1] = pt(cx, cy, r, a1);
  o.push(sector(cx, cy, r, 0, a1, '#fbf5dc', 'none', 0));
  o.push(ln(cx, cy, x0, y0, straight, 5), ln(cx, cy, x1, y1, straight, 5), arcPath(cx, cy, r, 0, a1, curved, 6));
  o.push(arcPath(cx, cy, 34, 0, a1, C.ink, 2.5), t(cx + 46, cy - 18, 'θ', { size: 22, weight: 700 }));
  o.push(t(cx + 45, cy + 26, 'r', { size: 20, weight: 700, fill: straight }));
  const [mx, my] = pt(cx, cy, r * 0.5, a1);
  o.push(t(mx - 20, my - 8, 'r', { size: 20, weight: 700, fill: straight }));
}
// semicircle
{
  const cx = 450, cy = 335, r = 105;
  o.push(sector(cx, cy, r, 0, 180, '#fbf5dc', 'none', 0));
  o.push(arcPath(cx, cy, r, 0, 180, curved, 6), ln(cx - r, cy, cx + r, cy, straight, 5));
  o.push(t(cx, cy + 30, 'd', { size: 21, weight: 700, anchor: 'middle', fill: straight }));
}
// quarter circle
{
  const cx = 665, cy = 355, r = 130;
  o.push(sector(cx, cy, r, 0, 90, '#fbf5dc', 'none', 0));
  o.push(ln(cx, cy, cx + r, cy, straight, 5), ln(cx, cy, cx, cy - r, straight, 5), arcPath(cx, cy, r, 0, 90, curved, 6));
  o.push(t(cx + r / 2, cy + 28, 'r', { size: 20, weight: 700, anchor: 'middle', fill: straight }), t(cx - 20, cy - r / 2, 'r', { size: 20, weight: 700, anchor: 'end', fill: straight }));
}
o.push(t(160, 410, 'arc + 2r', { size: 21, weight: 700, anchor: 'middle' }));
o.push(t(450, 410, '½πd + d', { size: 21, weight: 700, anchor: 'middle' }));
o.push(t(740, 410, 'arc + 2r', { size: 21, weight: 700, anchor: 'middle' }));
o.push(ln(40, 463, 90, 463, curved, 6), t(100, 470, 'curved edge (arc)', { size: 18 }), ln(300, 463, 350, 463, straight, 6), t(360, 470, 'straight edges', { size: 18 }));
o.push(box(25, 495, 420, 56, [['arc = (θ/360) × 2πr', { weight: 700 }]], { size: 21, fill: '#eef3f2' }));
o.push(box(460, 495, 415, 56, [['circumference C = πd = 2πr', { weight: 700 }]], { size: 21, fill: '#eef3f2' }));
export const figures = [{
  name: '01-arc-sector-perimeters', after: '## Arc length',
  svg: make('perim', 580, 'Arcs and the perimeters that contain them', o),
  alt: 'Three shapes with the curved arc in rust and the straight edges in blue. A sector with angle theta and radius r has perimeter arc plus 2r. A semicircle with diameter d has perimeter half pi d plus d. A quarter circle has perimeter arc plus 2r. Formulae: arc equals theta over 360 times 2 pi r, and circumference equals pi d equals 2 pi r.',
  caption: 'A sector or quarter circle has perimeter arc + 2r; a semicircle has ½πd + d. The arc is the fraction θ/360 of the circumference.',
}];
