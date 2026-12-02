// Figure for AQA GCSE Chemistry 8462, Three states of matter: particle arrangement and changes of state.
import { C, t, tc, rect, circ, arrow, finish } from './_aqa-gcse-chem-8462-helpers.mjs';
export const slug = 'aqa-gcse-chemistry-8462-three-states-of-matter';
function fig() {
  const o = []; const y0 = 104, w = 230, h = 270, xs = [50, 335, 620];
  const heads = [['Solid', C.tealLight, C.tealDark], ['Liquid', '#dfe9f6', C.blue], ['Gas', '#f3d9c8', C.rust]];
  heads.forEach(([n, fill, edge], i) => { o.push(rect(xs[i], y0, w, h, fill, edge, 3, 14)); o.push(t(xs[i] + 18, y0 + 34, n, { size: 21, weight: 700, fill: edge })); });
  const r = 13;
  // solid: regular pattern, touching
  for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) o.push(circ(xs[0] + 59 + b * 2 * r + 2, y0 + 80 + a * 2 * r + 2, r, '#ffffff', C.tealDark, 2.5));
  // liquid: touching, no regular pattern
  const liq = [[75, 90], [100, 112], [128, 88], [152, 118], [180, 92], [60, 134], [86, 160], [116, 140], [144, 168], [172, 144], [198, 122], [70, 186], [100, 192], [130, 192], [158, 196], [186, 178]];
  liq.forEach(([dx, dy]) => o.push(circ(xs[1] + dx, y0 + dy, r, '#ffffff', C.blue, 2.5)));
  // gas: far apart, no pattern
  const gas = [[60, 90], [170, 100], [110, 140], [190, 176], [60, 195], [130, 190], [40, 150]];
  gas.forEach(([dx, dy]) => o.push(circ(xs[2] + dx, y0 + dy, r, '#ffffff', C.rust, 2.5)));
  const txt = [['Regular pattern, touching', 'Vibrate about fixed positions'], ['Touching, no regular pattern', 'Move around each other'], ['Far apart, no pattern', 'Move quickly in all directions']];
  txt.forEach(([a, b], i) => { o.push(tc(xs[i] + w / 2, y0 + h - 40, a, { size: 15, weight: 700 })); o.push(tc(xs[i] + w / 2, y0 + h - 18, b, { size: 15 })); });
  // changes of state
  const ys = y0 + h + 40;
  const pair = (xa, xb, up, down, pt) => {
    o.push(arrow(xa, ys, xb, ys, { w: 3.5, color: C.rust, marker: 'ahR' })); o.push(tc((xa + xb) / 2, ys - 12, up, { size: 15, weight: 700, fill: C.rust }));
    o.push(arrow(xb, ys + 50, xa, ys + 50, { w: 3.5, color: C.blue })); o.push(tc((xa + xb) / 2, ys + 82, down, { size: 15, weight: 700, fill: C.blue }));
    o.push(tc((xa + xb) / 2, ys + 28, 'at the ' + pt, { size: 14, fill: C.muted }));
  };
  pair(xs[0] + w / 2 + 20, xs[1] + w / 2 - 20, 'Melting: energy taken in', 'Freezing: energy given out', 'melting point');
  pair(xs[1] + w / 2 + 20, xs[2] + w / 2 - 20, 'Boiling: energy taken in', 'Condensing: energy given out', 'boiling point');
  return finish(o, ys + 96, 'The three states of matter', ['During a change of state the temperature stays constant: the energy overcomes the forces between particles and does not make them move faster.']);
}
export const figures = [{
  name: '01-particle-model-changes-of-state', after: '## The simple particle model', svg: fig(),
  alt: 'Three panels of particles drawn as small spheres. Solid: a regular pattern, touching, particles vibrate about fixed positions. Liquid: touching with no regular pattern, particles move around each other. Gas: far apart with no pattern, particles move quickly in all directions. Below, arrows show melting from solid to liquid with energy taken in and freezing back with energy given out, at the melting point; and boiling from liquid to gas with energy taken in and condensing back with energy given out, at the boiling point. The temperature stays constant during a change of state.',
  caption: 'Particle model of solid, liquid and gas, and the four changes of state with the energy flow.' }];
