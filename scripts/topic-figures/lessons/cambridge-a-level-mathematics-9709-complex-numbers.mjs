// Figure for Cambridge A Level Mathematics 9709, 3.9 Complex numbers: greatest and least |z| on the circle |z - 3 - 4i| = 2.
import { svg, panel, t, C } from '../style.mjs';
import { dash, line, dot } from '../shapes.mjs';
import { W, frame, axesAt, circle, xtick, ytick, near } from '../cambridge-a-level-maths-helpers.mjs';

export const slug = 'cambridge-a-level-mathematics-9709-complex-numbers';

function locus() {
  const S = 56; // px per unit, equal on both axes so the circle is a circle
  const g = frame(70, 540, 9 * S, 8 * S, -1, 8, -1, 7);
  // geometry, computed
  const cx = 3, cy = 4, k = 2, OC = Math.hypot(cx, cy);
  near(OC, 5);
  const ux = cx / OC, uy = cy / OC;
  const near1 = [cx - k * ux, cy - k * uy], far1 = [cx + k * ux, cy + k * uy];
  near(Math.hypot(...near1), 3); near(Math.hypot(...far1), 7);
  const o = [];
  o.push(axesAt(g, { xl: 'Re', yl: 'Im', xlOff: [0, 34] }));
  o.push(circle(g.X(cx), g.Y(cy), k * S, { fill: C.tealLight, stroke: C.tealDark, w: 4 }).replace('fill="' + C.tealLight + '"', 'fill="' + C.tealLight + '" fill-opacity="0.7"'));
  o.push(dash(g.X(0), g.Y(0), g.X(far1[0]), g.Y(far1[1]), C.ink, 2.5));
  o.push(line(g.X(0), g.Y(0), g.X(near1[0]), g.Y(near1[1]), C.rust, 5));
  o.push(dot(g.X(0), g.Y(0), C.mustard), dot(g.X(cx), g.Y(cy), C.mustard), dot(g.X(near1[0]), g.Y(near1[1]), C.rust, 8), dot(g.X(far1[0]), g.Y(far1[1]), C.blue, 8));
  o.push(t(g.X(0) - 14, g.Y(0) + 26, 'O', { size: 19, weight: 700, anchor: 'end' }));
  o.push(t(g.X(cx) + 14, g.Y(cy) + 28, 'C = 3 + 4i', { size: 18, weight: 700 }));
  o.push(t(g.X(2.3), g.Y(1.45), 'nearest to O', { size: 16, weight: 700, fill: C.rust }));
  o.push(t(g.X(far1[0]) + 14, g.Y(far1[1]) - 8, 'furthest from O', { size: 16, weight: 700, fill: C.blue }));
  { const lx = g.X(1.5) - 30, ly = g.Y(2) - 22; o.push(t(lx, ly, '|OC| = 5', { size: 17, weight: 700, anchor: 'middle' }).replace('<text', `<text transform="rotate(-53 ${lx} ${ly})"`)); }
  const px = 600;
  o.push(panel(px, 130, 270, 330));
  o.push(t(px + 20, 168, '|z − 3 − 4i| = 2', { size: 21, weight: 700 }));
  o.push(t(px + 20, 198, 'circle, centre 3 + 4i,', { size: 17 }));
  o.push(t(px + 20, 220, 'radius 2', { size: 17 }));
  o.push(t(px + 20, 262, 'On a circle, |z| is', { size: 17, weight: 700, fill: C.tealDark }));
  o.push(t(px + 20, 284, 'greatest or least along', { size: 17, fill: C.tealDark }));
  o.push(t(px + 20, 306, 'the line through O and C:', { size: 17, fill: C.tealDark }));
  o.push(t(px + 20, 348, 'least |z| = |OC| − k', { size: 18, weight: 700, fill: C.rust }));
  o.push(t(px + 20, 374, '= 5 − 2 = 3', { size: 18, weight: 700, fill: C.rust }));
  o.push(t(px + 20, 416, 'greatest |z| = |OC| + k', { size: 18, weight: 700, fill: C.blue }));
  o.push(t(px + 20, 442, '= 5 + 2 = 7', { size: 18, weight: 700, fill: C.blue }));
  return svg(W, 600, 'Greatest and least |z| on a circle', o.join('\n'));
}

export const figures = [
  { name: '01-circle-locus-greatest-least', after: '## Loci', svg: locus(),
    alt: 'Argand diagram with a circle of radius 2 centred at 3 + 4i. A dashed line from the origin O through the centre C has length 5. The point of the circle nearest O is at distance 5 minus 2, which is 3, and the furthest point is at distance 5 plus 2, which is 7.',
    caption: 'On the circle |z − 3 − 4i| = 2, the least |z| is |OC| − 2 = 3 and the greatest is |OC| + 2 = 7.' },
];
