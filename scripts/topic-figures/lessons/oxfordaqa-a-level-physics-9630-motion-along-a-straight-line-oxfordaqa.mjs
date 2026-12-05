import { C, svg, panel, t, line, poly, baseAxes, rt, make } from '../oxa-phys-helpers.mjs';
const { slug, figures, add } = make('oxfordaqa-a-level-physics-9630-motion-along-a-straight-line-oxfordaqa');
export { slug, figures };

{
  let b = panel(30, 100, 400, 430) + panel(470, 100, 400, 430);
  const ts = 95; // px per time unit, g = 1 in these units
  // v-t (upwards positive): free fall from rest, rebounds of 0.7 then 0.5 of the first impact speed
  const ox = 75, oy = 310, vs = 100;
  b += baseAxes(ox, oy, 335, 130, 't', 'v');
  b += line(ox, oy, ox, oy + vs + 25, C.ink, 3);
  const V = (tt, v) => [ox + tt * ts, oy - v * vs];
  b += poly([V(0, 0), V(1, -1)], C.rust, 4.5) + poly([V(1, 0.7), V(2.4, -0.7)], C.rust, 4.5) + poly([V(2.4, 0.5), V(3.4, -0.5)], C.rust, 4.5);
  b += poly([V(1, -1), V(1, 0.7)], C.muted, 2) + poly([V(2.4, -0.7), V(2.4, 0.5)], C.muted, 2);
  b += t(250, 150, 'v–t graph', { size: 19, weight: 700, anchor: 'middle' });
  b += t(250, 470, 'parallel straight lines, gradient −g', { size: 16, anchor: 'middle', fill: C.tealDark, weight: 700 });
  b += t(250, 496, 'sudden jump at each bounce', { size: 16, anchor: 'middle', fill: C.muted });
  // s-t
  const ox2 = 515, oy2 = 430, ss = 200;
  b += baseAxes(ox2, oy2, 335, 230, 't', 's');
  const Sx = (tt, s) => [ox2 + tt * ts, oy2 - s * ss];
  const arc = (t0, t1, u, s0) => { const pts = []; for (let i = 0; i <= 30; i++) { const tt = t0 + ((t1 - t0) * i) / 30, d = tt - t0; pts.push(Sx(tt, s0 + u * d - 0.5 * d * d)); } return poly(pts, C.rust, 4.5); };
  b += arc(0, 1, 0, 0.5) + arc(1, 2.4, 0.7, 0) + arc(2.4, 3.4, 0.5, 0);
  b += t(670, 150, 's–t graph', { size: 19, weight: 700, anchor: 'middle' });
  b += t(670, 470, 'arches shrink with each bounce', { size: 16, anchor: 'middle', fill: C.tealDark, weight: 700 });
  b += t(670, 496, 'gradient zero at each top', { size: 16, anchor: 'middle', fill: C.muted });
  add('01-bouncing-ball-graphs',
    svg(900, 570, 'A bouncing ball: v–t and s–t graphs', b),
    'Two graphs for a bouncing ball with upwards positive. The v–t graph is a series of parallel straight lines of gradient minus g with a sudden jump from negative to positive at each bounce, and each rebound speed is smaller than the impact speed before it. The s–t graph is a run of shrinking arches with zero gradient at the top of each.',
    'Bouncing ball with upwards positive: parallel v–t lines of gradient −g that jump at each bounce, and shrinking s–t arches.',
    '## Non-uniform acceleration: the bouncing ball');
}
