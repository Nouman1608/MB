// Figure for Cambridge A Level Mathematics 9709, 4.1 Forces and equilibrium: weight resolved on a plane inclined at alpha (the notes' "Resolving" table).
// The angle is drawn at 30 degrees; only the symbol alpha is labelled.
import { svg, panel, t, C, arrow, path } from '../style.mjs';
import { dash, line, rect } from '../shapes.mjs';
import { W, near } from '../cambridge-a-level-maths-helpers.mjs';

export const slug = 'cambridge-a-level-mathematics-9709-forces-and-equilibrium';

function slope() {
  const a = (30 * Math.PI) / 180, sa = Math.sin(a), ca = Math.cos(a);
  const A = [90, 500], len = 560, B = [A[0] + len * ca, A[1] - len * sa];
  const up = [ca, -sa], down = [-ca, sa], out = [-sa, -ca], inn = [sa, ca];       // screen coordinates (y down)
  const S = 270;                                                                   // block position along the slope
  const Cc = [A[0] + S * ca, A[1] - S * sa];
  const G = [Cc[0] + 34 * out[0], Cc[1] + 34 * out[1]];
  const Lw = 150;                                                                  // length drawn for the weight mg
  // resolve the weight: components along the slope and into the slope sum to mg
  const along = [Lw * sa * down[0], Lw * sa * down[1]];
  const perp = [Lw * ca * inn[0], Lw * ca * inn[1]];
  near(along[0] + perp[0], 0, 1e-9); near(along[1] + perp[1], Lw, 1e-9);
  const tip = (v, k = 1) => [G[0] + v[0] * k, G[1] + v[1] * k];
  const o = [];
  o.push(`<polygon points="${A[0]},${A[1]} ${B[0]},${B[1]} ${B[0]},${A[1]}" fill="#e9e2c8" stroke="${C.rockDark}" stroke-width="4" stroke-linejoin="round"/>`);
  o.push(path(`M${A[0] + 90},${A[1]} A90,90 0 0 0 ${A[0] + 90 * ca},${A[1] - 90 * sa}`, { stroke: C.ink, w: 2.5 }));
  o.push(t(A[0] + 104, A[1] - 12, 'α', { size: 24, weight: 700 }));
  // block, rotated to lie on the slope
  o.push(`<g transform="rotate(${-30} ${G[0]} ${G[1]})">${rect(G[0] - 55, G[1] - 34, 110, 68, C.sand, C.ink, 3, 6)}</g>`);
  // weight and its components
  const wEnd = tip([0, Lw]);
  o.push(arrow(G[0], G[1], wEnd[0], wEnd[1], { color: C.blue, w: 5, marker: 'ah' }));
  const aEnd = tip(along), pEnd = tip(perp);
  o.push(dash(G[0], G[1], aEnd[0], aEnd[1], C.muted, 3), dash(G[0], G[1], pEnd[0], pEnd[1], C.muted, 3));
  o.push(dash(aEnd[0], aEnd[1], wEnd[0], wEnd[1], '#9fb5b0', 2), dash(pEnd[0], pEnd[1], wEnd[0], wEnd[1], '#9fb5b0', 2));
  // normal reaction R (out of the slope) and friction F (up the slope) for a particle at rest
  const R = tip(out, Lw * ca), F = tip(up, Lw * sa);
  o.push(arrow(G[0], G[1], R[0], R[1], { color: C.tealDark, w: 5, marker: 'ahT' }));
  o.push(arrow(G[0], G[1], F[0], F[1], { color: C.rust, w: 5, marker: 'ahR' }));
  o.push(t(wEnd[0] + 10, wEnd[1] + 6, 'mg', { size: 20, weight: 700, fill: C.blue }));
  o.push(t(aEnd[0] - 10, aEnd[1] + 26, 'mg sin α', { size: 16, weight: 700, fill: C.muted, anchor: 'end' }));
  o.push(t(pEnd[0] + 14, pEnd[1] + 22, 'mg cos α', { size: 16, weight: 700, fill: C.muted }));
  o.push(t(R[0] - 8, R[1] - 10, 'R', { size: 20, weight: 700, fill: C.tealDark, anchor: 'end' }));
  o.push(t(F[0] + 12, F[1] - 4, 'F', { size: 20, weight: 700, fill: C.rust }));
  // text panel
  const px = 600;
  o.push(panel(px, 130, 260, 400));
  const L = (y, s, o2 = {}) => t(px + 18, y, s, { size: 15, ...o2 });
  o.push(L(164, 'Weight on a plane', { weight: 700, size: 17 }));
  o.push(L(186, 'inclined at α', { weight: 700, size: 17 }));
  o.push(L(224, 'along the slope:', { fill: C.muted }));
  o.push(L(246, 'mg sin α, down the slope', { weight: 700 }));
  o.push(L(284, 'perpendicular:', { fill: C.muted }));
  o.push(L(306, 'mg cos α, into the slope', { weight: 700 }));
  o.push(L(348, 'Friction acts the opposite way', { fill: C.rust, weight: 700 }));
  o.push(L(370, 'to the motion without friction.', { fill: C.rust, weight: 700 }));
  o.push(L(412, 'With no other force the', { fill: C.tealDark }));
  o.push(L(434, 'particle stays at rest if', { fill: C.tealDark }));
  o.push(L(456, 'μ ≥ tan α, because then', { fill: C.tealDark, weight: 700 }));
  o.push(L(478, 'μmg cos α ≥ mg sin α.', { fill: C.tealDark, weight: 700 }));
  return svg(W, 560, 'Resolving the weight on a slope', o.join('\n'));
}

export const figures = [
  { name: '01-weight-on-a-slope', after: '## Components and resultants', svg: slope(),
    alt: 'A block on a plane inclined at angle alpha. The weight mg points straight down and is resolved into mg sin alpha along the slope, down the slope, and mg cos alpha perpendicular to the slope, into the slope. The normal reaction R points out of the slope and friction F points up the slope. A note says the particle stays at rest if mu is at least tan alpha.',
    caption: 'On a plane inclined at α, the weight resolves into mg sin α down the slope and mg cos α into the slope.' },
];
