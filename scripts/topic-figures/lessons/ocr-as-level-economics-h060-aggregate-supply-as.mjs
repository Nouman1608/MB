// OCR AS Economics H060, Aggregate supply (AS): SRAS, neo-classical LRAS and Keynesian LRAS (from the revision notes).
import { C, svg, t, panel, axes, mkPlot, lab, path, line } from '../_ocr-as-economics-helpers.mjs';
import { crvClip } from '../_ocr-as-economics-adas.mjs';

export const slug = 'ocr-as-level-economics-h060-aggregate-supply-as';

function left(x, y, w, h) {
  const p = mkPlot(x + 64, y + h - 56, w - 104, h - 56 - 96);
  const o = [panel(x, y, w, h), t(x + w / 2, y + 32, 'Neo-classical: SRAS and vertical LRAS', { size: 20, weight: 700, anchor: 'middle' }), t(x + w / 2, y + 58, 'Output depends only on capacity', { size: 16, fill: C.muted, anchor: 'middle' })];
  o.push(axes(p.x0, p.y0, p.w, p.h, 'Real output', 'Price level'));
  o.push(crvClip(p, (u) => 0.12 + 0.95 * u, C.blue, 4, 0.05, 0.9, 0.03, 0.97).svg);
  o.push(line(p.X(0.6), p.y0, p.X(0.6), p.Y(0.97), C.tealDark, 4));
  o.push(lab(p.X(0.9) + 8, p.Y(0.12 + 0.95 * 0.9) + 6, 'SRAS', C.blue, 18));
  o.push(lab(p.X(0.6) + 10, p.Y(0.97) + 14, 'LRAS', C.tealDark, 18));
  o.push(lab(p.X(0.6) + 10, p.y0 - 12, 'Potential output', C.ink, 16));
  return o.join('\n');
}
function right(x, y, w, h) {
  const p = mkPlot(x + 64, y + h - 56, w - 104, h - 56 - 96);
  const o = [panel(x, y, w, h), t(x + w / 2, y + 32, 'Keynesian: flat, rising, then vertical', { size: 20, weight: 700, anchor: 'middle' }), t(x + w / 2, y + 58, 'Keynesian LRAS', { size: 16, fill: C.muted, anchor: 'middle' })];
  o.push(axes(p.x0, p.y0, p.w, p.h, 'Real output', 'Price level'));
  const d = `M${p.X(0.05)},${p.Y(0.2)} L${p.X(0.3)},${p.Y(0.2)} C${p.X(0.5)},${p.Y(0.2)} ${p.X(0.7)},${p.Y(0.4)} ${p.X(0.7)},${p.Y(0.7)} L${p.X(0.7)},${p.Y(0.97)}`;
  o.push(path(d, { stroke: C.tealDark, w: 4 }));
  o.push(lab(p.X(0.05) + 4, p.Y(0.2) + 28, 'Spare capacity', C.ink, 16));
  o.push(lab(p.X(0.58), p.Y(0.55), 'Bottlenecks', C.ink, 16, 'end'));
  o.push(lab(p.X(0.7) + 12, p.Y(0.88), 'Full capacity', C.ink, 16));
  return o.join('\n');
}
function diagram() {
  const o = [left(20, 110, 430, 380), right(460, 110, 420, 380)];
  o.push(t(450, 524, 'A change in the price level moves along SRAS; it does not shift it.', { size: 17, fill: C.muted, anchor: 'middle' }));
  return svg(900, 546, 'Short-run and long-run aggregate supply', o.join('\n'));
}

export const figures = [{
  name: '01-sras-and-lras',
  after: '## 3. Long-run aggregate supply (LRAS)',
  svg: diagram(),
  alt: 'Two aggregate supply diagrams. Left: an upward-sloping SRAS curve crossing a vertical neo-classical LRAS at potential output. Right: a Keynesian LRAS that is flat at low output (spare capacity), then rising (bottlenecks), then vertical (full capacity).',
  caption: 'SRAS slopes upward; LRAS is vertical in the neo-classical view and flat, rising, then vertical in the Keynesian view.',
}];
