// Figures for Cambridge O Level Statistics (4040), Cumulative frequency in graphical form (4.2).
// Data are the lesson's Worked example 1: cumulative percentages of bulbs failed, Factory X and Factory Y.
import { C, svg, t } from '../style.mjs';
import { dash, line, dot, note } from '../shapes.mjs';
import { lin, tc, frame, xTicks, yTicks, poly, cross } from '../o-level-statistics-helpers.mjs';

export const slug = 'cambridge-o-level-statistics-4040-cumulative-frequency-graphical-form';
const W = 900;
const hrs = [200, 400, 600, 800, 1000, 1200];
const X = [0, 10, 35, 70, 95, 100];
const Y = [0, 5, 20, 50, 85, 100];
const interp = (xs, ys, v) => { for (let i = 0; i < xs.length - 1; i++) if (v >= xs[i] && v <= xs[i + 1]) return ys[i] + ((v - xs[i]) / (xs[i + 1] - xs[i])) * (ys[i + 1] - ys[i]); };
if (interp(hrs, X, 700) !== 52.5 || interp(hrs, Y, 700) !== 35) throw new Error('700 h readings');

function chart() {
  const o = [];
  const x0 = 110, y0 = 520, pw = 700, ph = 360;
  const sx = lin(200, 1200, x0, x0 + pw), sy = lin(0, 100, y0, y0 - ph);
  o.push(xTicks(sx, hrs, y0, { gridTo: y0 - ph }));
  o.push(yTicks(sy, [0, 20, 40, 60, 80, 100], x0, { gridTo: x0 + pw, label: (v) => v + '%' }));
  o.push(frame(x0, y0, pw, ph));
  o.push(tc(x0 + pw / 2, y0 + 62, 'Lifetime, hours', { size: 17, weight: 700 }));
  o.push(t(x0 - 70, y0 - ph - 22, 'Cumulative percentage failed', { size: 17, weight: 700 }));
  o.push(poly(hrs.map((h, i) => [sx(h), sy(X[i])]), C.blue, 4));
  o.push(poly(hrs.map((h, i) => [sx(h), sy(Y[i])]), C.rust, 4));
  hrs.forEach((h, i) => { o.push(cross(sx(h), sy(X[i]), C.blue, 6, 3)); o.push(cross(sx(h), sy(Y[i]), C.rust, 6, 3)); });
  o.push(dash(sx(700), y0, sx(700), sy(52.5), C.ink, 2));
  o.push(dash(x0, sy(52.5), sx(700), sy(52.5), C.blue, 2));
  o.push(dash(x0, sy(35), sx(700), sy(35), C.rust, 2));
  o.push(dot(sx(700), sy(52.5), C.blue, 6));
  o.push(dot(sx(700), sy(35), C.rust, 6));
  o.push(t(x0 + 14, sy(52.5) - 12, 'X: 52.5% by 700 h', { size: 16, weight: 700, fill: C.blue }));
  o.push(t(x0 + 14, sy(35) - 12, 'Y: 35% by 700 h', { size: 16, weight: 700, fill: C.rust }));
  o.push(line(x0 + 500, 440, x0 + 540, 440, C.blue, 4)); o.push(t(x0 + 550, 446, 'Factory X', { size: 17, weight: 700, fill: C.blue }));
  o.push(line(x0 + 500, 470, x0 + 540, 470, C.rust, 4)); o.push(t(x0 + 550, 476, 'Factory Y', { size: 17, weight: 700, fill: C.rust }));
  const n = note(110, 600, 700, [
    'At the same time, the graph with the smaller percentage has failed less.',
    'Y lies to the right of X: Y’s bulbs tend to last longer.',
  ], { head: false });
  o.push(n.svg);
  return svg(W, 600 + n.height + 36, 'Comparing two cumulative percentage polygons', o.join('\n'));
}

export const figures = [
  { name: '01-two-polygons', after: '## Comparing two groups with cumulative percentages', svg: chart(),
    alt: 'Two cumulative percentage polygons on one grid, lifetime in hours from 200 to 1200 against cumulative percentage failed. Factory X passes through 10 percent at 400 hours, 35 at 600, 70 at 800, 95 at 1000 and 100 at 1200. Factory Y passes through 5, 20, 50, 85 and 100 at the same times. Guide lines at 700 hours read 52.5 percent for X and 35 percent for Y, so Y is to the right of X.',
    caption: 'At 700 hours 52.5% of Factory X bulbs but only 35% of Factory Y bulbs have failed, so Y lasts longer.' },
];
