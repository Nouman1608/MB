// Figures for Cambridge O Level Physics 5054, Light (3.2). Critical angle and TIR; only n = 1.50, c = 41.8 deg from the notes.
import { C, svg, panel, t, arrow, path } from '../style.mjs';
import { dash, line, dot, rect, note } from '../shapes.mjs';

export const slug = 'cambridge-o-level-physics-5054-light';
const W = 900;

function tir() {
  const o = [];
  const px = [30, 320, 610], pw = 260, by = 270, L = 125;
  const titles = [['i less than c:', 'refracts out,', 'weak reflection too'], ['i = c:', 'refracted ray runs', 'along the boundary'], ['i greater than c:', 'total internal', 'reflection']];
  const rad = (d) => (d * Math.PI) / 180;
  const inc = [30, 41.8, 60];
  px.forEach((x, k) => {
    const cx = x + pw / 2;
    o.push(rect(x, 110, pw, 330, '#ffffff', C.panelEdge, 2.5, 14));
    o.push(`<rect x="${x + 3}" y="${by}" width="${pw - 6}" height="${160}" fill="#cfe5e2" stroke="none"/>`);
    o.push(line(x + 3, by, x + pw - 3, by, C.ink, 3));
    o.push(t(x + 16, by - 12, 'air', { size: 16, weight: 700, fill: C.muted }));
    o.push(t(x + pw - 16, by + 26, 'glass', { size: 16, weight: 700, fill: C.tealDark, anchor: 'end' }));
    o.push(dash(cx, 185, cx, 430, C.muted, 2));
    o.push(t(cx, 134, titles[k][0], { size: 16, weight: 700, anchor: 'middle' }));
    o.push(t(cx, 153, titles[k][1], { size: 15, anchor: 'middle', fill: C.muted }));
    o.push(t(cx, 171, titles[k][2], { size: 15, anchor: 'middle', fill: C.muted }));
    const i = rad(inc[k]);
    const sx = cx - L * Math.sin(i), sy = by + L * Math.cos(i);
    o.push(arrow(sx, sy, cx - 2 * Math.sin(i), by + 2 * Math.cos(i), { color: C.rust, marker: 'ahR', w: 4 }));
    // reflected ray
    const rx = cx + L * Math.sin(i), ry = by + L * Math.cos(i);
    if (k === 0) o.push(arrow(cx, by, rx, ry, { color: C.rust, marker: 'ahR', w: 2, dash: '6 5' }));
    else o.push(arrow(cx, by, rx, ry, { color: C.rust, marker: 'ahR', w: 4 }));
    // refracted ray (n = 1.5 glass to air)
    if (k === 0) {
      const r = Math.asin(Math.min(1, 1.5 * Math.sin(i)));
      o.push(arrow(cx, by, cx + L * Math.sin(r), by - L * Math.cos(r), { color: C.rust, marker: 'ahR', w: 4 }));
    } else if (k === 1) {
      o.push(arrow(cx, by, cx + L, by - 3, { color: C.rust, marker: 'ahR', w: 4 }));
    }
    o.push(dot(cx, by, C.ink, 5));
  });
  o.push(t(px[0] + pw / 2 - 42, 330, 'i', { size: 18, weight: 700, fill: C.rust, anchor: 'end', italic: true }));
  o.push(t(px[1] + pw / 2 - 50, 308, 'i = c', { size: 18, weight: 700, fill: C.rust, anchor: 'end', italic: true }));
  o.push(t(px[2] + pw / 2 - 70, 298, 'i', { size: 18, weight: 700, fill: C.rust, anchor: 'end', italic: true }));
  const n = note(60, 462, 780, [
    'Both conditions: light goes from the denser to the less dense medium, and i is greater than c.',
    ['n = 1 ÷ sin c; glass with n = 1.50 has c = 41.8°.', { fill: C.tealDark, weight: 700 }],
    'Higher n means a smaller c. Angles are measured from the normal (dashed).',
  ], { head: false });
  o.push(n.svg);
  return svg(W, 462 + n.height + 36, 'Critical angle and total internal reflection', o.join('\n'));
}

export const figures = [
  { name: '01-total-internal-reflection', after: '## Critical angle and total internal reflection', svg: tir(),
    alt: 'Three ray diagrams of light inside glass meeting a glass and air boundary. When the angle of incidence i is less than the critical angle c, the ray refracts out into the air bending away from the normal with a weak reflected ray. At i equal to c the refracted ray runs along the boundary. For i greater than c all the light is reflected back into the glass. For glass with n equal to 1.50 the critical angle is 41.8 degrees.',
    caption: 'Below c light refracts out; at c it grazes the boundary; above c it is totally internally reflected.' },
];
