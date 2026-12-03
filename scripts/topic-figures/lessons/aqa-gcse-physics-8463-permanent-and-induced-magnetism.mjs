// AQA GCSE Physics 8463, Permanent and induced magnetism (4.7.1). Field lines of a bar magnet.
import { svg, panel, t, arrow } from '../style.mjs';
import { C, poly } from '../aqa-gcse-physics-helpers.mjs';

export const slug = 'aqa-gcse-physics-8463-permanent-and-induced-magnetism';

function field() {
  const o = [];
  const cy = 300, xl = 330, xr = 570;
  // field lines (N on the left, S on the right): lines leave N and enter S
  // Nested curves sharing the same x(theta): they leave the pole faces at different heights and never cross.
  for (let i = 1; i <= 3; i++) {
    for (const sgn of [-1, 1]) {
      const y0 = cy + sgn * 16 * i, H = 28 + 32 * i;
      const pts = [];
      for (let k = 0; k <= 60; k++) {
        const th = (Math.PI * k) / 60;
        pts.push([450 - (120 + 6 * Math.sin(th)) * Math.cos(th), y0 + sgn * H * Math.sin(th)]);
      }
      o.push(poly(pts, C.tealDark, 3));
      const my = y0 + sgn * H;
      o.push(`<polygon points="${450 + 9},${my} ${450 - 7},${my - 8} ${450 - 7},${my + 8}" fill="${C.tealDark}"/>`);
    }
  }
  // magnet
  o.push(`<rect x="${xl}" y="${cy - 50}" width="120" height="100" fill="${C.rust}" stroke="${C.ink}" stroke-width="3"/>`);
  o.push(`<rect x="${xl + 120}" y="${cy - 50}" width="120" height="100" fill="${C.blue}" stroke="${C.ink}" stroke-width="3"/>`);
  o.push(t(xl + 60, cy + 12, 'N', { size: 34, weight: 700, anchor: 'middle', fill: '#ffffff' }));
  o.push(t(xl + 180, cy + 12, 'S', { size: 34, weight: 700, anchor: 'middle', fill: '#ffffff' }));
  o.push(panel(40, 520, 820, 130));
  o.push(t(60, 554, 'Field lines run N → S outside the magnet, crowded at the poles (strongest force).', { size: 17, weight: 700 }));
  o.push(t(60, 584, 'Like poles repel; unlike poles attract. Field direction = direction of the force on a north pole.', { size: 16 }));
  o.push(t(60, 612, 'Field lines never cross or touch. Iron filings show the shape; a plotting compass shows the direction too.', { size: 15, fill: C.muted }));
  return svg(900, 675, 'Magnetic field of a bar magnet', o.join('\n'));
}

export const figures = [
  { name: '01-bar-magnet-field', after: '## Magnetic fields', svg: field(),
    alt: 'The magnetic field of a bar magnet with the north pole on the left and the south pole on the right. Smooth field lines leave the north pole and curve round to enter the south pole, with arrows pointing from N to S, crowded together at the poles where the force is strongest and spread out further away; no lines cross. Like poles repel and unlike poles attract.',
    caption: 'Bar magnet field: lines run from N to S outside the magnet, crowded at the poles, never crossing.' },
];
