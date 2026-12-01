// Figure for Edexcel IGCSE Chemistry 4CH1, States of matter: the particle model and changes of state.
import { C, t, rect, circ, arrow, wrap, finish } from './_edexcel-igcse-chem-helpers.mjs';
export const slug = 'edexcel-igcse-chemistry-4ch1-states-of-matter';
function fig() {
  const o = []; const pw = 250, xs = [50, 325, 600], cxs = xs.map((x) => x + pw / 2), by = 235, bh = 160, cy = by + 80;
  o.push(arrow(cxs[0] + 40, 140, cxs[1] - 40, 140, { color: C.rust, marker: 'ahR' }));
  o.push(t((cxs[0] + cxs[1]) / 2, 126, 'Melting (heating)', { size: 16, anchor: 'middle', fill: C.rust, weight: 700 }));
  o.push(arrow(cxs[1] - 40, 172, cxs[0] + 40, 172, { color: C.blue, marker: 'ah' }));
  o.push(t((cxs[0] + cxs[1]) / 2, 198, 'Freezing (cooling)', { size: 16, anchor: 'middle', fill: C.blue, weight: 700 }));
  o.push(arrow(cxs[1] + 40, 140, cxs[2] - 40, 140, { color: C.rust, marker: 'ahR' }));
  o.push(t((cxs[1] + cxs[2]) / 2, 126, 'Boiling (heating)', { size: 16, anchor: 'middle', fill: C.rust, weight: 700 }));
  o.push(arrow(cxs[2] - 40, 172, cxs[1] + 40, 172, { color: C.blue, marker: 'ah' }));
  o.push(t((cxs[1] + cxs[2]) / 2, 198, 'Condensing (cooling)', { size: 16, anchor: 'middle', fill: C.blue, weight: 700 }));
  const heads = ['Solid', 'Liquid', 'Gas'], cols = [[C.tealLight, C.tealDark], ['#dfe9f6', C.blue], [C.cream, C.olive]];
  const txt = [
    ['Touching, regular, fixed positions', 'Vibrate about fixed positions', 'Strongest forces between particles', 'Fixed shape and volume'],
    ['Touching, irregular', 'Slide past one another', 'Weaker forces', 'Takes the container’s shape; fixed volume'],
    ['Far apart, random', 'Fast, random, all directions', 'Very weak forces', 'Fills the container'],
  ];
  const wr = txt.map((ls) => ls.map((l) => wrap(l, 15.5, pw - 30)));
  const nl = Math.max(...wr.map((w) => w.reduce((a, l) => a + l.length, 0)));
  const ph = (by + bh + 22 + nl * 21 + 36) - 220;
  cxs.forEach((cx, i) => {
    o.push(rect(xs[i], 220 - 0, pw, ph, '#ffffff', C.panelEdge, 2.5, 14));
    o.push(t(cx, 252, heads[i], { size: 22, weight: 700, anchor: 'middle', fill: cols[i][1] }));
  });
  const b = 268, bh2 = 150, c2 = b + bh2 / 2;
  cxs.forEach((cx, i) => o.push(rect(xs[i] + 15, b, pw - 30, bh2, cols[i][0], cols[i][1], 2, 10)));
  for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) o.push(circ(cxs[0] + (i - 2) * 28, c2 + (j - 1.5) * 28, 14, '#ffffff', C.tealDark, 2.5));
  [[-60, -40], [-30, -45], [0, -38], [30, -44], [58, -36], [-48, -12], [-20, -14], [10, -8], [40, -14], [68, -6], [-62, 18], [-34, 20], [-6, 26], [22, 20], [50, 26], [78, 18], [-40, 50], [-12, 54], [16, 52], [44, 54]].forEach(([dx, dy]) => o.push(circ(cxs[1] + dx * 0.95, c2 + dy * 0.85 - 6, 13, '#ffffff', C.blue, 2.5)));
  [[-85, -45], [30, -55], [80, -10], [-30, 0], [-70, 45], [25, 50], [95, 55]].forEach(([dx, dy]) => o.push(circ(cxs[2] + dx * 0.95, c2 + dy * 0.9, 13, '#ffffff', C.olive, 2.5)));
  let y = b + bh2 + 28;
  wr.forEach((w, i) => { let yy = y; w.forEach((ls) => ls.forEach((l, j) => { o.push(t(xs[i] + 20, yy, (j === 0 ? '• ' : '   ') + l, { size: 15.5 })); yy += 21; })); });
  return finish(o, 220 + ph, 'The particle model', ['Solid to gas directly is sublimation.', 'While a pure substance changes state its temperature stays constant.']);
}
export const figures = [{
  name: '01-particle-model', after: '## Using the particle model to explain properties (1.1)', svg: fig(),
  alt: 'Particle diagrams for solid, liquid and gas with the changes between them. Solid: particles touching in a regular arrangement in fixed positions, vibrating about those positions, strongest forces, fixed shape and volume. Liquid: particles touching but irregular, sliding past one another, weaker forces, takes the container shape with fixed volume. Gas: particles far apart and random, moving fast in all directions, very weak forces, fills the container. Arrows show melting by heating and freezing by cooling between solid and liquid, and boiling by heating and condensing by cooling between liquid and gas. Solid to gas directly is sublimation.',
  caption: 'Particle arrangement in the three states and the changes of state between them.' }];
