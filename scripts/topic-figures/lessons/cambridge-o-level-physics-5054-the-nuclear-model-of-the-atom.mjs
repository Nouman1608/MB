// Figures for Cambridge O Level Physics 5054, The nuclear model of the atom (5.1). Alpha-particle scattering, qualitative.
import { C, svg, panel, t, arrow, path } from '../style.mjs';
import { dash, line, dot, rect, note } from '../shapes.mjs';

export const slug = 'cambridge-o-level-physics-5054-the-nuclear-model-of-the-atom';
const W = 900;

function scattering() {
  const o = [];
  // gold foil and nucleus
  o.push(rect(440, 130, 20, 340, C.cream, C.olive, 2.5));
  o.push(t(450, 118, 'thin gold foil', { size: 17, weight: 700, anchor: 'middle' }));
  // source
  o.push(rect(50, 200, 90, 160, '#dfe5e8', C.ink, 3, 8));
  o.push(t(95, 275, 'alpha', { size: 16, weight: 700, anchor: 'middle' }));
  o.push(t(95, 295, 'source', { size: 16, weight: 700, anchor: 'middle' }));
  // straight-through rays
  for (const y of [330, 375, 420]) o.push(arrow(150, y, 790, y, { color: C.blue, marker: 'ah', w: 3 }));
  // large deflection (passes close to the nucleus, repelled)
  o.push(`<path d="M150 225 L395 225 Q448 222 470 190 L585 120" fill="none" stroke="${C.rust}" stroke-width="4" marker-end="url(#ahR)"/>`);
  // bounce back (almost head-on)
  o.push(`<path d="M150 262 L426 262 Q440 266 432 278 L255 322" fill="none" stroke="${C.rust}" stroke-width="4" marker-end="url(#ahR)"/>`);
  // nucleus
  o.push(dot(450, 262, C.rust, 7));
  o.push(t(478, 268, 'nucleus', { size: 16, weight: 700, fill: C.rust }));
  // detector
  o.push(rect(800, 305, 46, 135, '#c3ccd1', C.ink, 3, 6));
  o.push(t(823, 462, 'movable', { size: 15, weight: 700, anchor: 'middle' }));
  o.push(t(823, 480, 'detector', { size: 15, weight: 700, anchor: 'middle' }));
  // observation labels
  o.push(t(540, 316, 'most pass straight through', { size: 16, weight: 700, fill: C.blue }));
  o.push(t(604, 132, 'a few deflected through large angles', { size: 16, weight: 700, fill: C.rust }));
  o.push(t(170, 252, 'very few bounce back', { size: 16, weight: 700, fill: C.rust }));
  o.push(t(60, 150, 'all in a vacuum', { size: 15, fill: C.muted, italic: true }));
  const n = note(60, 505, 780, [
    'What each observation shows',
    'Most pass straight through: the atom is mostly empty space and the nucleus is very small.',
    'A few deflected through large angles: the nucleus is positively charged (repels alpha particles).',
    'Very few bounce back: the nucleus contains most of the mass.',
  ]);
  o.push(n.svg);
  return svg(W, 505 + n.height + 36, 'Alpha-particle scattering', o.join('\n'));
}

export const figures = [
  { name: '01-alpha-scattering', after: '## The alpha-particle scattering experiment', svg: scattering(),
    alt: 'Alpha particles from a source hit a thin gold foil in a vacuum, with a movable detector. Most pass straight through, a few are deflected through large angles by the small positively charged nucleus, and very few bounce back. A panel explains that this shows the atom is mostly empty space, the nucleus is small and positively charged, and it holds most of the mass.',
    caption: 'Alpha scattering: most pass straight through, a few are deflected, very few bounce back.' },
];
