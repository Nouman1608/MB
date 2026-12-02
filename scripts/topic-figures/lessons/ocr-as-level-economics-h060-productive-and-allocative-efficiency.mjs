// OCR AS Economics H060, Productive and allocative efficiency: AC curve, and surplus at the efficient output (no numbers).
import { C, svg, t, panel, axes, dash, dot, line, mkPlot, lab, path } from '../_ocr-as-economics-helpers.mjs';
import { crvClip } from '../_ocr-as-economics-adas.mjs';

export const slug = 'ocr-as-level-economics-h060-productive-and-allocative-efficiency';

function left(x, y, w, h) {
  const p = mkPlot(x + 60, y + h - 56, w - 110, h - 56 - 100);
  const AC = (u) => 0.25 + 1.6 * (u - 0.5) * (u - 0.5);
  const o = [panel(x, y, w, h), t(x + w / 2, y + 30, 'Productive efficiency', { size: 20, weight: 700, anchor: 'middle' }), t(x + w / 2, y + 54, 'Output from given inputs is at its maximum', { size: 14, fill: C.muted, anchor: 'middle' })];
  o.push(axes(p.x0, p.y0, p.w, p.h, 'Output', 'Cost per unit'));
  o.push(crvClip(p, AC, C.blue, 4, 0.08, 0.92, 0.03, 0.97).svg);
  o.push(lab(p.X(0.92) + 6, p.Y(AC(0.92)) + 6, 'AC', C.blue, 18));
  o.push(dash(p.X(0.5), p.Y(AC(0.5)), p.X(0.5), p.y0, C.muted, 2), dash(p.x0, p.Y(AC(0.5)), p.X(0.5), p.Y(AC(0.5)), C.muted, 2));
  o.push(dot(p.X(0.5), p.Y(AC(0.5)), C.mustard, 9));
  o.push(lab(p.X(0.5) + 16, p.Y(AC(0.5)) + 32, 'Lowest AC', C.ink, 15));
  return o.join('\n');
}
function right(x, y, w, h) {
  const p = mkPlot(x + 60, y + h - 56, w - 130, h - 56 - 100);
  const D = (u) => 0.95 - 0.8 * u, S = (u) => 0.15 + 0.7 * u;
  const qe = 0.8 / 1.5, pe = D(qe), qr = 0.4;
  const poly = (pts, fill, edge) => path(`M${pts.map(([u, v]) => `${p.X(u).toFixed(1)},${p.Y(v).toFixed(1)}`).join(' L')} Z`, { fill, stroke: edge, w: 1.5 });
  const o = [panel(x, y, w, h), t(x + w / 2, y + 30, 'Allocative efficiency', { size: 20, weight: 700, anchor: 'middle' }), t(x + w / 2, y + 54, 'Price (marginal benefit) = marginal cost', { size: 14, fill: C.muted, anchor: 'middle' })];
  o.push(axes(p.x0, p.y0, p.w, p.h, 'Quantity', 'Price'));
  o.push(poly([[0, 0.95], [0, pe], [qe, pe]], C.tealLight, C.tealDark));
  o.push(poly([[0, 0.15], [0, pe], [qe, pe]], C.cream, C.olive));
  o.push(poly([[qr, D(qr)], [qr, S(qr)], [qe, pe]], '#f3d9c8', C.rust));
  o.push(line(p.X(0.02), p.Y(D(0.02)), p.X(0.8), p.Y(D(0.8)), C.blue, 4), line(p.X(0.02), p.Y(S(0.02)), p.X(0.8), p.Y(S(0.8)), C.tealDark, 4));
  o.push(lab(p.X(0.8) + 8, p.Y(D(0.8)) + 6, 'D = MB', C.blue, 16), lab(p.X(0.8) + 8, p.Y(S(0.8)) + 6, 'S = MC', C.tealDark, 16));
  o.push(dot(p.X(qe), p.Y(pe), C.mustard, 8));
  o.push(dash(p.X(qe), p.Y(pe), p.X(qe), p.y0, C.muted, 2));
  o.push(t(p.X(0.03), p.Y(0.6), 'Consumer surplus', { size: 14, weight: 700, fill: C.tealDark }));
  o.push(t(p.X(0.03), p.Y(0.43), 'Producer surplus', { size: 14, weight: 700, fill: C.olive }));
  o.push(lab(p.X(qr) - 6, p.y0 + 22, 'Actual Q', C.rust, 14, 'end'));
  o.push(dash(p.X(qr), p.y0, p.X(qr), p.Y(D(qr)), C.rust, 2));
  o.push(lab(p.X(qe) + 6, p.y0 + 22, 'Efficient Q', C.ink, 14, 'start'));
  o.push(t(p.X(qr) + 10, p.Y(0.5) + 4, '', {}));
  o.push(t(p.X(0.62), p.Y(0.17) + 2, 'Deadweight loss if output', { size: 13, fill: C.rust, weight: 700 }), t(p.X(0.62), p.Y(0.17) + 18, 'is below efficient Q', { size: 13, fill: C.rust, weight: 700 }));
  return o.join('\n');
}
function diagram() {
  const o = [left(15, 108, 380, 400), right(405, 108, 480, 400)];
  o.push(t(450, 540, 'Productive efficiency answers how to produce; allocative efficiency answers what and how much.', { size: 16, fill: C.muted, anchor: 'middle' }));
  return svg(900, 566, 'Productive and allocative efficiency', o.join('\n'));
}

export const figures = [{
  name: '01-two-efficiencies',
  after: '## 3. Allocative efficiency',
  svg: diagram(),
  alt: 'Two diagrams. Left: a U-shaped average cost curve with productive efficiency at its lowest point. Right: demand (marginal benefit) and supply (marginal cost) with consumer surplus above the price and producer surplus below it at the efficient output, and a shaded deadweight loss triangle if output is below the efficient quantity.',
  caption: 'Productive efficiency is at the lowest point of AC; allocative efficiency is where price equals marginal cost and total surplus is greatest.',
}];
