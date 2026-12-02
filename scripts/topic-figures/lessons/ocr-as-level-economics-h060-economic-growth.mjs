// OCR AS Economics H060, Economic growth: the four stages of the economic cycle (no numbers).
import { C, svg, t, panel, axes, dash, dot, rect, lab, card, mkPlot, path } from '../_ocr-as-economics-helpers.mjs';

export const slug = 'ocr-as-level-economics-h060-economic-growth';

// Asymmetric cycle: trough at u=0, peak at u=0.62, trough at u=1.
const g = (u) => (u < 0.62 ? (0.5 * u) / 0.62 : 0.5 + (0.5 * (u - 0.62)) / 0.38);
const trend = (u) => 0.4 + 0.2 * u;
const actual = (u) => trend(u) - 0.17 * Math.cos(2 * Math.PI * g(u));

function diagram() {
  const p = mkPlot(100, 400, 740, 270);
  const o = [axes(p.x0, p.y0, p.w, p.h, 'Time', 'Real GDP')];
  const bands = [
    ['Recovery', 0, 0.22, C.tealLight],
    ['Boom', 0.22, 0.48, C.cream],
    ['Downturn', 0.48, 0.62, '#ead9c8'],
    ['Recession', 0.62, 1, '#f3d9c8'],
  ];
  bands.forEach(([n, a, b, f]) => {
    o.push(rect(p.X(a), p.Y(0.97), p.X(b) - p.X(a), p.y0 - p.Y(0.97), f, f, 0));
  });
  bands.forEach(([n, a, b]) => {
    o.push(t((p.X(a) + p.X(b)) / 2, p.Y(0.97) + 24, n, { size: 19, weight: 700, anchor: 'middle' }));
    if (a > 0) o.push(dash(p.X(a), p.Y(0.97), p.X(a), p.y0, C.muted, 2));
  });
  o.push(axes(p.x0, p.y0, p.w, p.h, 'Time', 'Real GDP'));
  // trend (dashed) and actual
  o.push(dash(p.X(0), p.Y(trend(0)), p.X(1), p.Y(trend(1)), C.olive, 3));
  o.push(lab(p.X(1) - 4, p.Y(trend(1)) - 10, 'Trend', C.olive, 17, 'end'));
  const pts = [];
  for (let i = 0; i <= 200; i++) { const u = i / 200; pts.push(`${i ? 'L' : 'M'}${p.X(u).toFixed(1)},${p.Y(actual(u)).toFixed(1)}`); }
  o.push(path(pts.join(' '), { stroke: C.blue, w: 5 }));
  o.push(lab(p.X(0.04), p.Y(actual(0.04)) + 38, 'Actual output', C.blue, 17));
  o.push(dot(p.X(0.62), p.Y(actual(0.62)), C.mustard, 9), dot(p.X(0), p.Y(actual(0)), C.mustard, 9), dot(p.X(1), p.Y(actual(1)), C.mustard, 9));
  o.push(lab(p.X(0.62) - 16, p.Y(actual(0.62)) - 10, 'Peak', C.ink, 18, 'end'));
  o.push(lab(p.X(1) - 4, p.Y(actual(1)) + 28, 'Trough', C.ink, 18, 'end'));
  // stage cards
  const cy = 450, cw = 205;
  const st = [
    ['Recovery', 'Output: growing again.', 'Unemployment: falls slowly.', 'Inflation: low, starting to rise.'],
    ['Boom', 'Output: growing above trend.', 'Unemployment: low and falling.', 'Inflation: rising.'],
    ['Downturn', 'Output: growing more slowly.', 'Unemployment: starts to rise.', 'Inflation: peaks.'],
    ['Recession', 'Output: falling.', 'Unemployment: rising.', 'Inflation: falling.'],
  ];
  const cols = [C.tealLight, C.cream, '#ead9c8', '#f3d9c8'];
  const edges = [C.tealDark, C.olive, C.rust, C.rust];
  const cs = st.map((s, i) => card(20 + i * (cw + 13), cy, cw, { title: s[0], body: s.slice(1), fill: cols[i], edge: edges[i], tsize: 18, bsize: 15 }));
  const h = Math.max(...cs.map((c) => c.h));
  st.forEach((s, i) => o.push(card(20 + i * (cw + 13), cy, cw, { title: s[0], body: s.slice(1), fill: cols[i], edge: edges[i], tsize: 18, bsize: 15, h }).svg));
  o.push(t(450, cy + h + 30, 'Recovery is complete when output regains its previous peak.', { size: 16, fill: C.muted, anchor: 'middle' }));
  return svg(900, Math.ceil(cy + h + 52), 'The four stages of the economic cycle', o.join('\n'));
}

export const figures = [{
  name: '01-economic-cycle',
  after: '## 4. The economic cycle',
  svg: diagram(),
  alt: 'Line chart of real GDP over time. Actual output fluctuates around a rising dashed trend line, passing through recovery, boom, downturn and recession, with a peak at the top of the boom and a trough at the bottom of the recession. Four cards describe output, unemployment and inflation in each stage.',
  caption: 'The economic cycle: actual output fluctuates around trend through recovery, boom, downturn and recession.',
}];
