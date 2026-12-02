// Particle models of solid, liquid and gas, with the changes of state (0620 1.1).
import { C, t, rect, circ, arrow, wtext, rng, done } from './_cambridge-igcse-chem-0620-helpers.mjs';
export const slug = 'cambridge-igcse-chemistry-0620-solids-liquids-and-gases';
function scatter(seed, n, w, h, minD, pad) {
  const r = rng(seed); const pts = []; let guard = 0;
  while (pts.length < n && guard++ < 5000) {
    const p = [pad + r() * (w - 2 * pad), pad + r() * (h - 2 * pad)];
    if (pts.every((q) => Math.hypot(q[0] - p[0], q[1] - p[1]) >= minD)) pts.push(p);
  }
  return pts;
}
function fig() {
  const o = [];
  const bw = 190, bh = 190, y = 110, xs = [40, 355, 670];
  const R = 12;
  // solid: regular touching grid
  o.push(rect(xs[0], y, bw, bh, '#ffffff', C.panelEdge, 2.5, 12));
  for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) o.push(circ(xs[0] + 26 + i * 27, y + 26 + j * 27, R, C.teal, C.ink, 2));
  // liquid: mostly touching, random
  o.push(rect(xs[1], y, bw, bh, '#ffffff', C.panelEdge, 2.5, 12));
  scatter(5, 26, bw, bh, 2 * R + 3, 22).forEach(([a, b]) => o.push(circ(xs[1] + a, y + b, R, C.teal, C.ink, 2)));
  // gas: far apart
  o.push(rect(xs[2], y, bw, bh, '#ffffff', C.panelEdge, 2.5, 12));
  scatter(11, 7, bw, bh, 60, 24).forEach(([a, b]) => o.push(circ(xs[2] + a, y + b, R, C.teal, C.ink, 2)));
  const names = ['Solid', 'Liquid', 'Gas'];
  const desc = [['fixed shape and volume', 'particles touching, in a regular arrangement,', 'vibrating in place'], ['takes the shape of its container, fixed volume', 'particles mostly touching, random,', 'sliding past each other'], ['fills the container', 'particles far apart, random,', 'moving fast in all directions']];
  names.forEach((n, i) => {
    o.push(t(xs[i] + bw / 2, y + bh + 34, n, { size: 22, weight: 700, anchor: 'middle', fill: C.tealDark }));
    { let yy = wtext(o, xs[i] + bw / 2, y + bh + 62, desc[i][0], 290, { size: 15, anchor: 'middle', weight: 700 }); wtext(o, xs[i] + bw / 2, yy + 2, desc[i][1] + ' ' + desc[i][2], 200, { size: 15, anchor: 'middle', fill: C.muted }); }
  });
  // changes of state arrows
  const gaps = [[xs[0] + bw, xs[1]], [xs[1] + bw, xs[2]]];
  const lab = [['melting', 'freezing'], ['boiling,', 'condensing']];
  gaps.forEach(([a, b], i) => {
    o.push(arrow(a + 12, y + 70, b - 12, y + 70, { color: C.rust, marker: 'ahR', w: 4 }));
    o.push(arrow(b - 12, y + 120, a + 12, y + 120, { color: C.blue, w: 4 }));
    if (i === 0) o.push(t((a + b) / 2, y + 54, 'melting', { size: 15, weight: 700, anchor: 'middle', fill: C.rust }));
    else { o.push(t((a + b) / 2, y + 40, 'boiling,', { size: 15, weight: 700, anchor: 'middle', fill: C.rust })); o.push(t((a + b) / 2, y + 58, 'evaporating', { size: 15, weight: 700, anchor: 'middle', fill: C.rust })); }
    o.push(t((a + b) / 2, y + 146, i === 0 ? 'freezing' : 'condensing', { size: 15, weight: 700, anchor: 'middle', fill: C.blue }));
  });
  o.push(rect(40, 484, 820, 84, C.cream, C.olive, 2.5, 12));
  o.push(t(60, 518, 'Melting, boiling and evaporating take in energy.', { size: 17, weight: 700, fill: C.rust }));
  o.push(t(60, 548, 'Freezing and condensing give out energy.', { size: 17, weight: 700, fill: C.blue }));
  return done(o, 600, 'Solids, liquids and gases');
}
export const figures = [{
  name: '01-states-of-matter', after: '## Changes of state', svg: fig(),
  alt: 'Particle diagrams of a solid, a liquid and a gas. A solid has a fixed shape and volume, with particles touching in a regular arrangement and vibrating in place. A liquid takes the shape of its container with a fixed volume, with particles mostly touching, random, sliding past each other. A gas fills the container with particles far apart, random and moving fast in all directions. Melting, boiling and evaporating take in energy; freezing and condensing give out energy.',
  caption: 'Particle models of the three states and the changes of state between them.' }];
