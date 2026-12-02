// OCR AS Economics H060, Elasticity: curve shapes for each value of PED and PES (no numbers).
import { C, svg, t, panel, path, line } from '../_ocr-as-economics-helpers.mjs';

export const slug = 'ocr-as-level-economics-h060-elasticity';

const mk = (x, y, w, h) => ({ x0: x + 30, y0: y + h - 26, w: w - 52, h: h - 78, X(u) { return this.x0 + u * this.w; }, Y(v) { return this.y0 - v * this.h; } });
const pl = (p, f, u0, u1, col, n = 40) => {
  const pts = [];
  for (let i = 0; i <= n; i++) { const u = u0 + ((u1 - u0) * i) / n; pts.push(`${i ? 'L' : 'M'}${p.X(u).toFixed(1)},${p.Y(f(u)).toFixed(1)}`); }
  return path(pts.join(' '), { stroke: col, w: 4 });
};
function mini(x, y, w, h, title, f, u0, u1, col, vertical = false, vu = 0.5) {
  const p = mk(x, y, w, h);
  const o = [panel(x, y, w, h), t(x + w / 2, y + 24, title, { size: 15, weight: 700, anchor: 'middle' })];
  o.push(line(p.x0, p.y0, p.x0 + p.w, p.y0, C.ink, 2.5), line(p.x0, p.y0, p.x0, p.y0 - p.h, C.ink, 2.5));
  o.push(t(p.x0 - 6, p.y0 - p.h - 6, 'P', { size: 13, weight: 700, anchor: 'end' }), t(p.x0 + p.w, p.y0 + 18, 'Q', { size: 13, weight: 700, anchor: 'end' }));
  if (vertical) o.push(line(p.X(vu), p.Y(0.02), p.X(vu), p.Y(0.97), col, 4));
  else o.push(pl(p, f, u0, u1, col));
  return o.join('\n');
}

function diagram() {
  const w = 168, h = 190, gap = 8, x0 = 20;
  const o = [];
  const dem = [
    ['0 (vertical)', null, 0, 0, true],
    ['Inelastic', (u) => 0.95 - 2.8 * (u - 0.3), 0.3, 0.62, false],
    ['1 (unitary)', (u) => 0.22 / u, 0.24, 0.95, false],
    ['Elastic', (u) => 0.75 - 0.4 * u, 0.1, 0.95, false],
    ['Infinite', () => 0.5, 0.05, 0.95, false],
  ];
  const sup = [
    ['0 (vertical)', null, 0, 0, true],
    ['Inelastic', (u) => 1.4 * (u - 0.25), 0.25, 0.95, false],
    ['1 (unitary)', (u) => 0.95 * u, 0.02, 0.95, false],
    ['Elastic', (u) => 0.15 + 0.7 * u, 0.0, 0.95, false],
    ['Infinite', () => 0.5, 0.05, 0.95, false],
  ];
  o.push(t(20, 100, 'Demand curves', { size: 21, weight: 700 }));
  dem.forEach(([ti, f, a, b, v], i) => o.push(mini(x0 + i * (w + gap), 112, w, h, ti, f, a, b, C.blue, v)));
  const y2 = 112 + h + 40;
  o.push(t(20, y2 - 12, 'Supply curves', { size: 21, weight: 700 }));
  sup.forEach(([ti, f, a, b, v], i) => o.push(mini(x0 + i * (w + gap), y2, w, h, ti, f, a, b, C.tealDark, v)));
  o.push(t(450, y2 + h + 36, 'Along a straight-line demand curve PED changes: elastic near the top, unitary at the midpoint, inelastic near the bottom.', { size: 15, fill: C.muted, anchor: 'middle' }));
  return svg(900, y2 + h + 60, 'Elasticity and the shape of the curve', o.join('\n'));
}

export const figures = [{
  name: '01-elasticity-curve-shapes',
  after: '## 1. Elasticity as one idea',
  svg: diagram(),
  alt: 'Two rows of five small diagrams. Demand curves: vertical for a value of 0, steep for inelastic, a rectangular hyperbola for unitary elasticity, shallow for elastic and horizontal for infinite elasticity. Supply curves: vertical for 0, a straight line starting on the quantity axis for inelastic, a straight line through the origin for unitary, a straight line starting on the price axis for elastic and horizontal for infinite.',
  caption: 'The shape of a demand or supply curve shows its elasticity: vertical for 0, horizontal for infinite, and a hyperbola or a line through the origin for exactly 1.',
}];
