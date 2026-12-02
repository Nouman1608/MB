// Figure for Edexcel IAL Maths YMA01 M2, Centres of mass: the notes' composite lamina example (10 by 6 rectangle plus semicircle of radius 3).
import { C, W, fig, eq, t, arrow, line, dot, rect, halo, dash } from './_edexcel-a-maths-helpers.mjs';
export const slug = 'edexcel-a-level-mathematics-yma01-m2-centres-of-mass';

function composite() {
  const a1 = 60, a2 = (9 * Math.PI) / 2, g2 = 4 / Math.PI;
  eq(+a2.toFixed(2), 14.14); eq(+(g2).toFixed(2), 1.27);
  const X = (a1 * 5 + a2 * (10 + g2)) / (a1 + a2);
  eq(+X.toFixed(2), 6.2);
  const sc = 55, x0 = 100, y0 = 150; // x from the far (left) side
  const px = (m) => x0 + m * sc;
  const cy = y0 + 3 * sc; // middle of the 6 cm side
  const o = [];
  o.push(rect(px(0), y0, 10 * sc, 6 * sc, C.cream, C.ink, 3, 0));
  o.push(`<path d="M${px(10)},${y0} A${3 * sc},${3 * sc} 0 0 1 ${px(10)},${y0 + 6 * sc} Z" fill="${C.tealLight}" stroke="${C.ink}" stroke-width="3"/>`);
  o.push(t(px(5), y0 + 40, 'rectangle: area 60', { size: 19, weight: 700, anchor: 'middle' }));
  o.push(t(px(11), y0 - 16, 'semicircle: area 9π/2 = 14.14', { size: 19, weight: 700, anchor: 'middle' }));
  // centres of mass on the middle line
  o.push(dot(px(5), cy, C.mustard, 9), dot(px(10 + g2), cy, C.mustard, 9), dot(px(X), cy, C.rust, 11));
  o.push(t(px(5), cy + 36, 'x̄ = 5', { size: 18, weight: 700, anchor: 'middle' }));
  o.push(t(px(10 + g2) + 10, cy + 36, 'x̄ = 11.27', { size: 18, weight: 700, anchor: 'middle' }));
  o.push(halo(px(X), cy - 22, 'whole lamina: 6.20', { size: 19, weight: 700, anchor: 'middle', fill: C.rust }));
  // dimension line below, measured from the far side
  const dy = y0 + 6 * sc + 60;
  const tick = (m, lab, up = 0) => line(px(m), dy - 8, px(m), dy + 8, C.muted, 2) + (lab ? t(px(m), dy + 30 + up, lab, { size: 17, anchor: 'middle', fill: C.muted }) : '');
  o.push(line(px(0), dy, px(13), dy, C.muted, 2));
  o.push(tick(0, '0'), tick(5, '5'), tick(10, '10'), tick(13, '13'));
  o.push(line(px(X), dy - 12, px(X), dy + 12, C.rust, 3));
  o.push(t(px(X), dy - 20, '6.20', { size: 17, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(t(px(0), dy + 62, 'distance from the far side (cm)', { size: 16, fill: C.muted }));
  o.push(t(60, 665, 'Rectangle 10 by 6, with a semicircle of radius 3 attached along one 6 cm side.', { size: 18 }));
  o.push(t(60, 697, 'The semicircle’s centre of mass is 4/π = 1.27 beyond that side.', { size: 18 }));
  o.push(t(60, 733, 'X̄ = (60 × 5 + 14.14 × 11.27) ÷ 74.14 = 6.20 from the far side.', { size: 20, weight: 700, fill: C.tealDark }));
  return fig(770, 'A composite lamina: rectangle and semicircle', o.join('\n'));
}

export const figures = [
  { name: '01-rectangle-and-semicircle', after: '## Composite figures', svg: composite(),
    alt: 'A 10 by 6 rectangle with a semicircle of radius 3 attached along one 6 cm side. The rectangle has area 60 and its centre of mass is 5 from the far side; the semicircle has area 9π/2 = 14.14 and its centre of mass is 11.27 from the far side. The whole lamina has its centre of mass 6.20 from the far side.',
    caption: 'A composite lamina: X̄ = (60 × 5 + 14.14 × 11.27) ÷ 74.14 = 6.20 from the far side.' },
];
