// Figure for Cambridge A Level Chemistry 9701, Physical and chemical properties of the first row transition elements: shapes of 3dxy and 3dz2.
import { C, t, tc, arrow, finish, rect } from './_cam-chem-helpers.mjs';
export const slug = 'cambridge-a-level-chemistry-9701-a-general-physical-and-chemical-properties-of-the-first';
const lobe = (cx, cy, dx, dy, rx, ry, rot, fill = '#d9e4f3') =>
  `<ellipse cx="${cx + dx}" cy="${cy + dy}" rx="${rx}" ry="${ry}" transform="rotate(${rot} ${cx + dx} ${cy + dy})" fill="${fill}" stroke="${C.blue}" stroke-width="3"/>`;
function fig() {
  const o = [];
  o.push(rect(50, 110, 390, 370, '#ffffff', C.panelEdge, 2.5, 14)); o.push(rect(460, 110, 390, 370, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(tc(245, 140, '3dxy', { size: 21, weight: 700, fill: C.tealDark })); o.push(tc(655, 140, '3dz²', { size: 21, weight: 700, fill: C.tealDark }));
  // dxy: four lobes between the x and y axes
  const a = 245, b = 310, d = 64 / Math.SQRT2 * 1.0;
  [[1, -1, -45], [1, 1, 45], [-1, 1, -45], [-1, -1, 45]].forEach(([sx, sy, r]) => o.push(lobe(a, b, sx * 52, sy * 52, 44, 24, r)));
  o.push(arrow(a - 150, b, a + 150, b, { w: 3 })); o.push(arrow(a, b + 130, a, b - 130, { w: 3 }));
  o.push(t(a + 154, b + 6, 'x', { size: 20, weight: 700 })); o.push(t(a + 10, b - 134, 'y', { size: 20, weight: 700 }));
  o.push(tc(245, 462, 'four lobes in the xy plane, between the axes', { size: 15 }));
  // dz2: two lobes along z plus a ring in the xy plane
  const c = 655;
  o.push(lobe(c, b, 0, -70, 26, 50, 0)); o.push(lobe(c, b, 0, 70, 26, 50, 0));
  o.push(`<ellipse cx="${c}" cy="${b}" rx="74" ry="20" fill="none" stroke="${C.blue}" stroke-width="3.5"/>`);
  o.push(arrow(c, b + 130, c, b - 138, { w: 3 })); o.push(arrow(c - 150, b, c + 150, b, { w: 3 }));
  o.push(arrow(c + 40, b - 40, c - 70, b + 50, { w: 3 }));
  o.push(t(c + 12, b - 134, 'z', { size: 20, weight: 700 })); o.push(t(c + 154, b + 6, 'x', { size: 20, weight: 700 })); o.push(t(c - 96, b + 66, 'y', { size: 20, weight: 700 }));
  o.push(tc(655, 462, 'two lobes along z plus a ring in the xy plane', { size: 15 }));
  return finish(o, 490, 'Shapes of two 3d orbitals', ['Always label the x, y and z axes and centre the shape on the nucleus.']);
}
export const figures = [{ name: '01-d-orbital-shapes', after: '## Sketching 3d<sub>xy</sub> and 3d<sub>z²</sub>', svg: fig(),
  alt: 'Two orbital sketches with labelled axes. 3dxy has four lobes in the xy plane lying between the x and y axes. 3dz2 has two lobes along the z axis and a ring around the nucleus in the xy plane.',
  caption: 'The 3dxy orbital has four lobes between the x and y axes; the 3dz² orbital has two lobes along z and a ring in the xy plane.' }];
