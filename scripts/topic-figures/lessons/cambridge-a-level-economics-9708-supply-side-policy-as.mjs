// Cambridge A Level Economics 9708, 5.4 Supply-side policy: LRAS and SRAS shift right.
import { C, svg, axes, line, dash, dot, cap, t, panel } from '../cambridge-a-economics-helpers.mjs';

export const slug = 'cambridge-a-level-economics-9708-supply-side-policy-as';

function lras() {
  const o = [];
  const x0 = 90, y0 = 500, w = 440, h = 370;
  const X = (u) => x0 + u, Y = (v) => y0 - v;
  const ad = (u) => 134 - 0.8 * (u - 200);
  const s1 = (u) => 134 + 0.8 * (u - 200);
  const s2 = (u) => 134 + 0.8 * (u - 260);
  o.push(axes(x0, y0, w, h, 'Real output', 'Price level'));
  o.push(line(X(60), Y(ad(60)), X(330), Y(ad(330)), C.blue, 4.5)); o.push(cap(X(334), Y(ad(330)) + 4, 'AD', C.blue, 18));
  o.push(line(X(80), Y(s1(80)), X(320), Y(s1(320)), C.rust, 4.5)); o.push(cap(X(322), Y(s1(320)) + 4, 'SRAS1', C.rust, 16));
  o.push(line(X(140), Y(s2(140)), X(335), Y(s2(335)), C.olive, 4.5, '')); o.push(cap(X(338), Y(s2(335)) + 4, 'SRAS2', C.olive, 16));
  o.push(line(X(200), y0, X(200), Y(330), C.tealDark, 4.5)); o.push(cap(X(190), Y(330) - 8, 'LRAS1', C.tealDark, 16));
  o.push(dash(X(260), y0, X(260), Y(330), C.tealDark, 3)); o.push(cap(X(248), Y(345) - 4, 'LRAS2', C.tealDark, 16));
  o.push(dot(X(200), Y(134), C.mustard, 8)); o.push(dot(X(230), Y(110), C.mustard, 8));
  o.push(dash(x0, Y(134), X(200), Y(134), C.muted, 1.5)); o.push(dash(x0, Y(110), X(230), Y(110), C.muted, 1.5));
  o.push(dash(X(230), Y(110), X(230), y0, C.muted, 1.5));
  o.push(t(X(200), y0 + 24, 'Yf1', { size: 15, weight: 700, anchor: 'middle' }));
  o.push(t(X(260), y0 + 24, 'Yf2', { size: 15, weight: 700, anchor: 'middle' }));
  o.push(t(X(230), y0 + 44, 'Y2', { size: 15, weight: 700, anchor: 'middle' }));
  o.push(t(x0 - 10, Y(134) + 5, 'P1', { size: 15, weight: 700, anchor: 'end' }));
  o.push(t(x0 - 10, Y(110) + 5, 'P2', { size: 15, weight: 700, anchor: 'end' }));
  o.push(panel(640, 150, 235, 352, '#fff', C.panelEdge));
  const L = [
    ['Supply-side policy', 700, C.ink], ['raises productive', 400, C.ink], ['capacity: LRAS shifts', 400, C.ink], ['right, Yf1 to Yf2.', 400, C.ink], ['', 400, C.ink],
    ['SRAS and LRAS shift', 700, C.tealDark], ['right, AD unchanged:', 700, C.tealDark], ['real output rises,', 400, C.tealDark], ['price level falls,', 400, C.tealDark], ['employment usually', 400, C.tealDark], ['rises.', 400, C.tealDark], ['', 400, C.ink],
    ['The short-run demand', 400, C.muted], ['effect and long-run', 400, C.muted], ['supply effect differ.', 400, C.muted],
  ];
  L.forEach(([s, wt, fl], i) => s && o.push(t(656, 182 + i * 21.5, s, { size: 14.5, weight: wt, fill: fl })));
  return svg(900, 560, 'Supply-side policy shifts SRAS and LRAS right', o.join('\n'));
}

export const figures = [
  { name: '01-lras-shift', after: '## 5.4.1 Meaning: a policy aimed at LRAS', svg: lras(),
    alt: 'AD and AS diagram. A vertical LRAS shifts right from full-capacity output Yf1 to Yf2 and SRAS shifts right from SRAS1 to SRAS2. With AD unchanged, equilibrium moves to higher real output Y2 and a lower price level P2.',
    caption: 'A supply-side measure shifts LRAS right (Yf1 to Yf2); with SRAS too, output rises and the price level falls.' },
];
