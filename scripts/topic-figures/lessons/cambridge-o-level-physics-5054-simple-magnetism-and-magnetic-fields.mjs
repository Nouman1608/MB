// Figures for Cambridge O Level Physics 5054, Simple magnetism and magnetic fields (4.1). Bar-magnet field, qualitative.
import { C, svg, panel, t, arrow, path } from '../style.mjs';
import { dash, line, dot, rect, note } from '../shapes.mjs';

export const slug = 'cambridge-o-level-physics-5054-simple-magnetism-and-magnetic-fields';
const W = 900;

function barField() {
  const o = [];
  const cy = 300, xl = 340, xr = 560, xm = 450, hh = 42;
  // Field lines leave the N face, loop round outside the magnet and enter the S face.
  // Larger loops start nearer the axis, so no two lines cross.
  const defs = [[38, 22, 34], [24, 70, 74], [10, 130, 122]]; // [offset from axis, gap above magnet, sideways reach]
  for (const sgn of [-1, 1]) {
    for (const [off, gap, lobe] of defs) {
      const y1 = cy + sgn * off, ytop = cy + sgn * (hh + gap);
      o.push(`<path d="M${xl} ${y1} C${xl - lobe} ${y1} ${xm - 100} ${ytop} ${xm} ${ytop} C${xm + 100} ${ytop} ${xr + lobe} ${y1} ${xr} ${y1}" fill="none" stroke="${C.blue}" stroke-width="3"/>`);
      o.push(arrow(xm - 10, ytop, xm + 10, ytop, { color: C.blue, marker: 'ah', w: 3 }));
    }
  }
  // magnet
  o.push(rect(xl, cy - hh, 110, 2 * hh, '#e8a8a0', C.ink, 3));
  o.push(rect(xl + 110, cy - hh, 110, 2 * hh, '#a9c4e6', C.ink, 3));
  o.push(t(xl + 55, cy + 11, 'N', { size: 28, weight: 700, anchor: 'middle' }));
  o.push(t(xl + 165, cy + 11, 'S', { size: 28, weight: 700, anchor: 'middle' }));
  // labels
  o.push(t(450, 96, 'lines leave N and enter S', { size: 18, weight: 700, anchor: 'middle', fill: C.blue }));
  o.push(t(xl - 40, cy - 8, 'lines crowd', { size: 15, weight: 700, anchor: 'end', fill: C.tealDark }));
  o.push(t(xl - 40, cy + 12, 'at the poles', { size: 15, weight: 700, anchor: 'end', fill: C.tealDark }));
  o.push(t(700, cy + 110, 'spread out further', { size: 15, fill: C.muted }));
  o.push(t(700, cy + 130, 'from the poles', { size: 15, fill: C.muted }));
  const n = note(60, 520, 780, [
    'Field direction at a point: the direction of the force on an N pole there.',
    'Closer lines mean a stronger field (strongest at the poles). Lines never cross.',
    ['Draw smooth curves with an arrow on every line, pointing away from N.', { fill: C.tealDark }],
  ], { head: false });
  o.push(n.svg);
  return svg(W, 520 + n.height + 36, 'Magnetic field of a bar magnet', o.join('\n'));
}

export const figures = [
  { name: '01-bar-magnet-field', after: '## Magnetic fields', svg: barField(),
    alt: 'Magnetic field lines of a bar magnet. Smooth curved lines with arrows leave the north pole, loop round outside the magnet and enter the south pole. The lines are crowded together near the poles, where the field is strongest, and spread out further away. The lines never cross.',
    caption: 'Bar-magnet field: lines leave N and enter S, crowded where the field is strongest.' },
];
