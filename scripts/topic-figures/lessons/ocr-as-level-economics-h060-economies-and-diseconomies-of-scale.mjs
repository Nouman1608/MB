// OCR AS Economics H060, Economies and diseconomies of scale: the LRAC curve (no numbers).
import { C, svg, t, axes, dash, dot, arrow, mkPlot, lab, stack } from '../_ocr-as-economics-helpers.mjs';
import { crvClip } from '../_ocr-as-economics-adas.mjs';

export const slug = 'ocr-as-level-economics-h060-economies-and-diseconomies-of-scale';

function diagram() {
  const p = mkPlot(100, 480, 380, 330);
  const L = (u) => 0.25 + 1.3 * (u - 0.55) * (u - 0.55);
  const L1 = (u) => L(u) - 0.12;
  const o = [axes(p.x0, p.y0, p.w, p.h, 'Output', 'Cost per unit')];
  o.push(crvClip(p, L, C.blue, 4, 0.1, 0.95, 0.03, 0.95).svg, crvClip(p, L1, C.rust, 4, 0.1, 0.95, 0.03, 0.95).svg);
  o.push(lab(p.X(0.1) + 2, p.Y(L(0.1)) - 14, 'LRAC', C.blue, 19));
  o.push(lab(p.X(0.62), p.Y(L1(0.62)) + 32, 'LRAC1', C.rust, 18));
  o.push(dash(p.X(0.55), p.Y(L(0.55)), p.X(0.55), p.y0, C.muted, 2));
  o.push(dot(p.X(0.55), p.Y(L(0.55)), C.mustard, 9));
  o.push(lab(p.X(0.55), p.y0 + 22, 'MES', C.ink, 17, 'middle'));
  o.push(t(p.X(0.04), p.Y(0.86), 'Economies of scale:', { size: 15, weight: 700 }), t(p.X(0.04), p.Y(0.86) + 19, 'LRAC falls', { size: 15 }));
  o.push(t(p.X(0.98), p.Y(0.86), 'Diseconomies of scale:', { size: 15, weight: 700, anchor: 'end' }), t(p.X(0.98), p.Y(0.86) + 19, 'LRAC rises', { size: 15, anchor: 'end' }));
  o.push(arrow(p.X(0.78), p.Y(L(0.78)) + 4, p.X(0.78), p.Y(L1(0.78)) - 6, { color: C.rust, marker: 'ahR', w: 3.5 }));
  const s = stack(530, 108, 350, [
    { title: 'Internal economies: the firm grows', body: ['Movement along LRAC. Types: risk-bearing, financial, marketing, technical, managerial and purchasing economies.', 'MES: the lowest output at which LRAC reaches its minimum.'], fill: C.tealLight, edge: C.tealDark, tsize: 19, bsize: 15 },
    { title: 'Internal diseconomies', body: ['Communication, co-ordination and control, motivation, bureaucracy.'], fill: '#f3d9c8', edge: C.rust, tsize: 19, bsize: 15 },
    { title: 'External economies: the industry grows', body: ['External economies shift the whole LRAC curve down (LRAC to LRAC1). External diseconomies, such as congestion and rising rents, shift it up.'], fill: '#ffffff', edge: C.panelEdge, tsize: 19, bsize: 15 },
  ]);
  o.push(s.svg);
  return svg(900, Math.ceil(Math.max(580, s.bottom + 28)), 'Long-run average cost and scale', o.join('\n'));
}

export const figures = [{
  name: '01-lrac-and-mes',
  after: '## 1. Scale and long-run average cost',
  svg: diagram(),
  alt: 'U-shaped long-run average cost curve LRAC. Economies of scale lie on the falling part and diseconomies on the rising part, with the minimum efficient scale (MES) at the lowest point. A second curve LRAC1 lies below it to show that external economies shift the whole curve down. Cards list internal economies, internal diseconomies and external effects.',
  caption: 'Internal economies are a movement along LRAC to the minimum efficient scale; external economies shift the whole LRAC curve down.',
}];
