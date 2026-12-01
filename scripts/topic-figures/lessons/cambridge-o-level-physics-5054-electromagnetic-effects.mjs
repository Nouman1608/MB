// Figures for Cambridge O Level Physics 5054, Electromagnetic effects (4.5). Transformer diagram, symbols only.
import { C, svg, panel, t, arrow, path } from '../style.mjs';
import { dash, line, dot, rect, note } from '../shapes.mjs';
import { wire } from '../cambridge-o-level-physics-helpers.mjs';

export const slug = 'cambridge-o-level-physics-5054-electromagnetic-effects';
const W = 900;

function transformer() {
  const o = [];
  // soft-iron core (a rectangular ring)
  o.push(`<rect x="300" y="170" width="300" height="200" fill="#b8c4cb" stroke="${C.ink}" stroke-width="3"/>`);
  o.push(`<rect x="360" y="230" width="180" height="80" fill="${C.bg}" stroke="${C.ink}" stroke-width="3"/>`);
  o.push(t(450, 262, 'soft-iron core', { size: 17, weight: 700, anchor: 'middle' }));
  o.push(t(450, 288, 'changing field', { size: 15, anchor: 'middle', fill: C.rust }));
  // dashed field loop inside the core
  o.push(`<rect x="330" y="200" width="240" height="140" fill="none" stroke="${C.rust}" stroke-width="2.5" stroke-dasharray="7 6"/>`);
  o.push(arrow(430, 200, 470, 200, { color: C.rust, marker: 'ahR', w: 3 }));
  // primary coil: 6 turns, secondary coil: 3 turns
  for (let k = 0; k < 6; k++) o.push(`<ellipse cx="330" cy="${205 + k * 22}" rx="40" ry="8" fill="none" stroke="${C.blue}" stroke-width="4"/>`);
  for (let k = 0; k < 3; k++) o.push(`<ellipse cx="570" cy="${237 + k * 22}" rx="40" ry="8" fill="none" stroke="${C.tealDark}" stroke-width="4"/>`);
  // a.c. source and lamp
  o.push(wire([[290, 205], [150, 205], [150, 232]], C.blue));
  o.push(wire([[290, 315], [150, 315], [150, 288]], C.blue));
  o.push(`<circle cx="150" cy="260" r="28" fill="#ffffff" stroke="${C.ink}" stroke-width="3"/>`);
  o.push(`<path d="M134 260 Q142 246 150 260 T166 260" fill="none" stroke="${C.ink}" stroke-width="3"/>`);
  o.push(wire([[610, 237], [750, 237], [750, 232]], C.tealDark));
  o.push(wire([[610, 281], [750, 281], [750, 288]], C.tealDark));
  o.push(`<circle cx="750" cy="260" r="28" fill="#ffffff" stroke="${C.ink}" stroke-width="3"/>`);
  o.push(line(738, 248, 762, 272, C.ink, 3), line(762, 248, 738, 272, C.ink, 3));
  // labels
  o.push(t(150, 330, 'a.c. input', { size: 17, weight: 700, anchor: 'middle' }));
  o.push(t(150, 352, 'V<tspan baseline-shift="sub" font-size="14">p</tspan>', { size: 20, weight: 700, anchor: 'middle', fill: C.blue }));
  o.push(t(750, 330, 'output', { size: 17, weight: 700, anchor: 'middle' }));
  o.push(t(750, 352, 'V<tspan baseline-shift="sub" font-size="14">s</tspan>', { size: 20, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(t(330, 150, 'Primary coil (N<tspan baseline-shift="sub" font-size="14">p</tspan> turns)', { size: 17, weight: 700, anchor: 'middle', fill: C.blue }));
  o.push(t(570, 150, 'Secondary coil (N<tspan baseline-shift="sub" font-size="14">s</tspan> turns)', { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark }));
  const n = note(60, 410, 780, [
    'a.c. in the primary → changing field in the core → alternating e.m.f. induced in the secondary',
    ['V<tspan baseline-shift="sub" font-size="14">p</tspan> ÷ V<tspan baseline-shift="sub" font-size="14">s</tspan> = N<tspan baseline-shift="sub" font-size="14">p</tspan> ÷ N<tspan baseline-shift="sub" font-size="14">s</tspan>', { fill: C.tealDark, weight: 700 }],
    'Step-up: N<tspan baseline-shift="sub" font-size="14">s</tspan> > N<tspan baseline-shift="sub" font-size="14">p</tspan>; step-down: N<tspan baseline-shift="sub" font-size="14">s</tspan> &lt; N<tspan baseline-shift="sub" font-size="14">p</tspan> (drawn here). No output from steady d.c.',
  ]);
  o.push(n.svg);
  return svg(W, 410 + n.height + 40, 'The transformer', o.join('\n'));
}

export const figures = [
  { name: '01-transformer', after: '## 4.5.6 The transformer', svg: transformer(),
    alt: 'A transformer: an a.c. source drives a primary coil on one side of a soft-iron core, with a changing magnetic field running round the core, and a secondary coil with fewer turns on the other side lights a lamp. The turns ratio gives Vp over Vs equals Np over Ns. A step-up transformer has more secondary turns, a step-down fewer, and it does not work on steady d.c.',
    caption: 'Transformer: Vp ÷ Vs = Np ÷ Ns; it needs a changing (a.c.) input.' },
];
