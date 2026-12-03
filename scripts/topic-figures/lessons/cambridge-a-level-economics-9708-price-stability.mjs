// Cambridge A Level Economics 9708, 4.6 Price stability: demand-pull and cost-push inflation.
import { C, svg, axes, line, dash, dot, cap, t, panel, arr } from '../cambridge-a-economics-helpers.mjs';

export const slug = 'cambridge-a-level-economics-9708-price-stability';

const S = 0.607;
const ad = (u, sh = 0) => 230 - S * (u - 30 - sh);
const sras = (u, up = 0) => 60 + up + S * (u - 30);

function panelDraw(ox, title, mode) {
  const o = [];
  const y0 = 470;
  const X = (u) => ox + u, Y = (v) => y0 - v;
  o.push(cap(ox + 150, 126, title, C.tealDark, 19, 'middle'));
  o.push(axes(ox, y0, 340, 300, 'Real output', 'Price level'));
  const ad0 = [[X(30), Y(ad(30))], [X(310), Y(ad(310))]];
  o.push(line(...ad0[0], ...ad0[1], C.blue, 4.5));
  o.push(cap(X(312), Y(ad(310)) + 4, 'AD0', C.blue, 16));
  o.push(line(X(30), Y(sras(30)), X(310), Y(sras(310)), C.rust, 4.5));
  o.push(cap(X(312), Y(sras(310)) + 4, 'SRAS0', C.rust, 16));
  const e0 = [170, 145];
  if (mode === 'pull') {
    o.push(line(X(80), Y(ad(80, 50)), X(330), Y(ad(330, 50)), C.tealDark, 4.5));
    o.push(cap(X(334), Y(ad(330, 50)) + 4, 'AD1', C.tealDark, 16));
    const e1 = [195, 160];
    o.push(dash(X(e1[0]), Y(e1[1]), X(e1[0]), y0, C.muted, 1.5)); o.push(dash(ox, Y(e1[1]), X(e1[0]), Y(e1[1]), C.muted, 1.5));
    o.push(dot(X(e1[0]), Y(e1[1]), C.mustard, 7));
    o.push(arr(X(104), Y(190), X(144), Y(190), 'teal'));
  } else {
    o.push(line(X(30), Y(sras(30, 50)), X(285), Y(sras(285, 50)), C.olive, 4.5));
    o.push(cap(X(285) - 6, Y(sras(285, 50)) - 10, 'SRAS1', C.olive, 16));
    const e1 = [128.8, 170];
    o.push(dash(X(e1[0]), Y(e1[1]), X(e1[0]), y0, C.muted, 1.5)); o.push(dash(ox, Y(e1[1]), X(e1[0]), Y(e1[1]), C.muted, 1.5));
    o.push(dot(X(e1[0]), Y(e1[1]), C.mustard, 7));
    o.push(arr(X(240), Y(sras(240)) - 12, X(205), Y(sras(205, 50)) + 6 + 10, 'rust'));
  }
  o.push(dash(X(e0[0]), Y(e0[1]), X(e0[0]), y0, C.muted, 1.5)); o.push(dash(ox, Y(e0[1]), X(e0[0]), Y(e0[1]), C.muted, 1.5));
  o.push(dot(X(e0[0]), Y(e0[1]), C.mustard, 7));
  return o.join('');
}

function inflation() {
  const o = [];
  o.push(panelDraw(60, 'Demand-pull: AD shifts right', 'pull'));
  o.push(panelDraw(500, 'Cost-push: SRAS shifts left', 'push'));
  o.push(panel(30, 528, 410, 100, '#fff', C.panelEdge));
  o.push(cap(46, 556, 'AD grows faster than capacity', C.ink, 16));
  o.push(t(46, 580, 'Output and employment rise, prices rise.', { size: 15 }));
  o.push(t(46, 602, 'Prices up with output up: demand-pull.', { size: 15, fill: C.tealDark, weight: 700 }));
  o.push(panel(460, 528, 410, 100, '#fff', C.panelEdge));
  o.push(cap(476, 556, 'Production costs rise', C.ink, 16));
  o.push(t(476, 580, 'Output falls, prices rise.', { size: 15 }));
  o.push(t(476, 602, 'Prices up with output down: cost-push.', { size: 15, fill: C.rust, weight: 700 }));
  return svg(900, 660, 'Two causes of inflation', o.join('\n'));
}

export const figures = [
  { name: '01-demand-pull-cost-push', after: '## Causes of inflation', svg: inflation(),
    alt: 'Two AD and SRAS diagrams. In demand-pull inflation the AD curve shifts right, so real output and the price level both rise. In cost-push inflation the SRAS curve shifts left, so the price level rises and real output falls.',
    caption: 'Demand-pull is an AD shift right with output up; cost-push is an SRAS shift left with output down.' },
];
