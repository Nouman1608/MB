// OCR AS Economics H060, Macroeconomic equilibrium: AD = SRAS, adjustment from disequilibrium and a gap below potential (no numbers).
import { C, svg, t, axesLow, dash, dot, line, arrow, mkPlot, lab, stack, adF, asF } from '../_ocr-as-economics-helpers.mjs';
import { crvClip } from '../_ocr-as-economics-adas.mjs';

export const slug = 'ocr-as-level-economics-h060-macroeconomic-equilibrium';

function diagram() {
  const p = mkPlot(100, 480, 380, 340);
  const AD = adF(0.95, 0.8), AS = asF(0.15, 0.8);
  const ue = 0.5, ve = 0.55, yp = 0.9;
  const o = [axesLow(p.x0, p.y0, p.w, p.h, 'Real output', 'Price level')];
  o.push(line(p.X(yp), p.y0, p.X(yp), p.Y(0.97), C.olive, 4));
  o.push(lab(p.X(yp) - 8, p.Y(0.97) + 6, 'LRAS', C.olive, 17, 'end'));
  o.push(crvClip(p, AD, C.blue, 4, 0.05, 0.9, 0.08, 0.95).svg, crvClip(p, AS, C.tealDark, 4, 0.05, 0.8, 0.08, 0.95).svg);
  o.push(lab(p.X(0.12), p.Y(AD(0.12)) - 12, 'AD', C.blue, 19), lab(p.X(0.07), p.Y(AS(0.07)) + 34, 'SRAS', C.tealDark, 19));
  o.push(dash(p.x0, p.Y(ve), p.X(ue), p.Y(ve), C.muted, 2), dash(p.X(ue), p.Y(ve), p.X(ue), p.y0, C.muted, 2));
  o.push(dot(p.X(ue), p.Y(ve), C.mustard, 9));
  o.push(lab(p.x0 - 10, p.Y(ve) + 6, 'P*', C.ink, 17, 'end'), lab(p.X(ue), p.y0 + 22, 'Y*', C.ink, 17, 'middle'), lab(p.X(yp), p.y0 + 22, 'Yp', C.ink, 17, 'middle'));
  // excess supply at a high price level, excess demand at a low one
  const hi = 0.8, lo = 0.3;
  o.push(arrow(p.X(AD(hi) === 0 ? 0 : (0.95 - hi) / 0.8) + 4, p.Y(hi), p.X((hi - 0.15) / 0.8) - 4, p.Y(hi), { color: C.rust, marker: 'ahR', w: 4 }));
  o.push(lab(p.X(0.5), p.Y(hi) - 12, 'Excess supply', C.rust, 15, 'middle'));
  o.push(arrow(p.X((lo - 0.15) / 0.8) + 4, p.Y(lo), p.X((0.95 - lo) / 0.8) - 4, p.Y(lo), { color: C.olive, marker: 'ahO', w: 4 }));
  o.push(lab(p.X(0.47), p.Y(lo) + 24, 'Excess demand', C.olive, 15, 'end'));
  // gap below potential
  o.push(arrow(p.X(ue) + 6, p.Y(0.1), p.X(yp) - 6, p.Y(0.1), { color: C.ink, marker: 'ah', w: 3 }));
  o.push(lab(p.X((ue + yp) / 2), p.Y(0.1) - 10, 'Below potential', C.ink, 15, 'middle'));
  const s = stack(540, 108, 340, [
    { title: 'How adjustment works', body: ['Excess supply at a high price level: unsold stocks build up, firms cut prices and output, the price level falls.', 'Excess demand at a low price level: stocks run down, firms raise prices and output, the price level rises.', 'The movement stops where AD = AS.'], fill: C.tealLight, edge: C.tealDark, tsize: 19, bsize: 15 },
    { title: 'Equilibrium is not full employment', body: ['Short-run equilibrium is AD = SRAS and can be at any output level. Long-run equilibrium needs LRAS too.', 'Below potential, neo-classical economists expect wages to fall and SRAS to shift right; Keynesians say output can stay below potential for a long time.'], fill: '#ffffff', edge: C.panelEdge, tsize: 19, bsize: 15 },
  ]);
  o.push(s.svg);
  return svg(900, Math.ceil(Math.max(600, s.bottom + 28)), 'Macroeconomic equilibrium', o.join('\n'));
}

export const figures = [{
  name: '01-equilibrium-and-adjustment',
  after: '## 2. How the economy reaches equilibrium',
  svg: diagram(),
  alt: 'AD and SRAS diagram with equilibrium price level P* and real output Y*, to the left of a vertical LRAS at potential output Yp. At a price level above P* SRAS exceeds AD, showing excess supply; below P* AD exceeds SRAS, showing excess demand. A double arrow marks that equilibrium output is below potential. Cards explain how adjustment works and that equilibrium is not full employment.',
  caption: 'Prices adjust until AD = AS; the equilibrium can lie below potential output, so equilibrium is not the same as full employment.',
}];
