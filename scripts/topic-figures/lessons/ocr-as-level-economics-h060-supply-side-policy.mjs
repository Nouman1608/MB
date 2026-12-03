// OCR AS Economics H060, Supply side policy: a rightward shift of LRAS (no numbers).
import { C, svg, t, axes, dash, dot, line, arrow, mkPlot, lab, stack, adF } from '../_ocr-as-economics-helpers.mjs';
import { crvClip } from '../_ocr-as-economics-adas.mjs';

export const slug = 'ocr-as-level-economics-h060-supply-side-policy';

function diagram() {
  const p = mkPlot(100, 480, 380, 340);
  const AD = adF(0.95, 0.8), y1 = 0.5, y2 = 0.66;
  const o = [axes(p.x0, p.y0, p.w, p.h, 'Real output', 'Price level')];
  o.push(crvClip(p, AD, C.blue, 4, 0.05, 0.95, 0.05, 0.95).svg);
  o.push(line(p.X(y1), p.y0, p.X(y1), p.Y(0.95), C.tealDark, 4), line(p.X(y2), p.y0, p.X(y2), p.Y(0.95), C.rust, 4));
  o.push(lab(p.X(y1) - 8, p.Y(0.95) + 8, 'LRAS1', C.tealDark, 17, 'end'), lab(p.X(y2) + 8, p.Y(0.95) + 8, 'LRAS2', C.rust, 17, 'start'));
  o.push(lab(p.X(0.95) + 8, p.Y(AD(0.95)) + 6, 'AD', C.blue, 19));
  for (const [u, n, nm] of [[y1, 'Y1', 'P1'], [y2, 'Y2', 'P2']]) {
    o.push(dash(p.x0, p.Y(AD(u)), p.X(u), p.Y(AD(u)), C.muted, 2));
    o.push(dot(p.X(u), p.Y(AD(u)), C.mustard, 9));
    o.push(lab(p.x0 - 10, p.Y(AD(u)) + 6, nm, C.ink, 17, 'end'));
    o.push(lab(p.X(u), p.y0 + 22, n, C.ink, 17, u === y1 ? 'end' : 'start'));
  }
  o.push(arrow(p.X(y1) + 10, p.Y(0.2), p.X(y2) - 10, p.Y(0.2), { color: C.rust, marker: 'ahR', w: 4 }));
  const s = stack(540, 108, 340, [
    { title: 'Supply side measures', body: ['Market-based: privatisation, deregulation, competition policy, tax and benefit reform, labour market flexibility.', 'Interventionist: subsidies, investment in infrastructure, education, training and R&amp;D.', 'Immigration control changes the size and skills of the labour force.'], fill: C.tealLight, edge: C.tealDark, tsize: 19, bsize: 15 },
    { title: 'On the diagram', body: ['Raising productive capacity shifts LRAS right: higher real output and a lower price level than with LRAS1.'], fill: '#ffffff', edge: C.panelEdge, tsize: 19, bsize: 15 },
    { title: 'Evaluate in six words', body: ['Lags, cost, uncertainty, equity, targeting, interaction.'], fill: '#f3d9c8', edge: C.rust, tsize: 19, bsize: 15 },
  ]);
  o.push(s.svg);
  return svg(900, Math.ceil(Math.max(600, s.bottom + 28)), 'Supply side policy shifts LRAS right', o.join('\n'));
}

export const figures = [{
  name: '01-lras-shift',
  after: '## 1. The aim of supply side policy',
  svg: diagram(),
  alt: 'AD curve with a vertical LRAS1 that shifts right to LRAS2 after supply side policy, so equilibrium moves to higher real output Y2 and a lower price level P2. Cards group the supply side measures into market-based and interventionist, explain the diagram and give six evaluation words.',
  caption: 'Supply side policy raises productive capacity: LRAS shifts right, giving higher real output and a lower price level than with LRAS1.',
}];
