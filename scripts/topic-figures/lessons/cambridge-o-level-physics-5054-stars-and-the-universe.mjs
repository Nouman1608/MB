// Figures for Cambridge O Level Physics 5054, Stars and the Universe (6.2). Life-cycle flow chart as in the notes; no numbers.
import { C, svg, panel, t, arrow, path } from '../style.mjs';
import { dash, line, dot, rect, note } from '../shapes.mjs';

export const slug = 'cambridge-o-level-physics-5054-stars-and-the-universe';
const W = 900;

function lifecycle() {
  const o = [];
  const box = (cx, y, w, h, lines, fill = C.tealLight, edge = C.tealDark) => {
    o.push(rect(cx - w / 2, y, w, h, fill, edge, 3, 10));
    const lh = 21, y0 = y + h / 2 - ((lines.length - 1) * lh) / 2 + 6;
    lines.forEach((s, i) => o.push(t(cx, y0 + i * lh, s, { size: 17, weight: i === 0 ? 700 : 400, anchor: 'middle' })));
  };
  const down = (x1, y1, x2, y2) => o.push(arrow(x1, y1, x2, y2, { color: C.ink, marker: 'ah', w: 3 }));
  box(450, 100, 340, 52, ['Interstellar cloud of gas and dust', '(contains hydrogen)'], C.cream, C.olive);
  down(450, 152, 450, 184);
  o.push(t(470, 174, 'gravity pulls it together: collapses, heats up', { size: 15, fill: C.muted }));
  box(450, 188, 340, 40, ['Protostar'], C.sand, C.olive);
  down(450, 228, 450, 262);
  o.push(t(470, 252, 'inward gravity = outward force from high central temperature', { size: 15, fill: C.muted }));
  box(450, 266, 400, 52, ['Stable star', 'hydrogen fuses into helium'], C.teal, C.tealDark);
  o.push(t(450, 342, 'most central hydrogen converted to helium', { size: 15, fill: C.muted, anchor: 'middle' }));
  o.push(arrow(300, 318, 240, 366, { color: C.ink, marker: 'ah', w: 3 }));
  o.push(arrow(600, 318, 660, 366, { color: C.ink, marker: 'ah', w: 3 }));
  o.push(t(236, 352, 'most stars', { size: 16, weight: 700, anchor: 'end', fill: C.tealDark }));
  o.push(t(662, 352, 'more massive stars', { size: 16, weight: 700, fill: C.rust }));
  box(240, 370, 300, 40, ['Red giant'], '#f0d6c8', C.rust);
  box(660, 370, 300, 40, ['Red supergiant'], '#f0d6c8', C.rust);
  down(240, 410, 240, 446);
  down(660, 410, 660, 446);
  box(240, 450, 300, 66, ['Planetary nebula', 'with a white dwarf at the centre']);
  box(660, 450, 300, 40, ['Supernova'], '#f6e3a0', C.olive);
  down(660, 490, 660, 526);
  box(660, 530, 300, 92, ['Nebula of hydrogen and new', 'heavier elements, with a neutron', 'star or black hole at the centre']);
  down(660, 622, 660, 660);
  box(660, 664, 300, 50, ['Nebula may form new stars', 'with orbiting planets'], C.cream, C.olive);
  const n = note(40, 552, 340, [
    'Stability',
    'Inward gravitational attraction is',
    'balanced by the outward force from',
    'the high temperature at the centre.',
  ]);
  o.push(n.svg);
  return svg(W, 744, 'Life cycle of a star', o.join('\n'));
}

export const figures = [
  { name: '01-star-life-cycle', after: '## The life cycle of a star (6.2.2, part 2)', svg: lifecycle(),
    alt: 'Flow chart of the life cycle of a star. An interstellar cloud of gas and dust collapses under gravity into a protostar, then becomes a stable star fusing hydrogen into helium. Most stars become a red giant, then a planetary nebula with a white dwarf at the centre. More massive stars become a red supergiant, then a supernova, leaving a nebula of hydrogen and heavier elements with a neutron star or black hole at the centre. The nebula may form new stars with orbiting planets.',
    caption: 'Life cycle of a star: most stars end as a white dwarf; more massive stars end as a neutron star or black hole.' },
];
