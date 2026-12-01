// Figure for OCR GCSE Economics J205, The labour market (1.4). Wage determination with a shortage below and a surplus above the equilibrium wage; no numbers.
import { C, svg, t, axes, dash, line, dot, card, W, px, py } from '../ocr-gcse-economics-helpers.mjs';

export const slug = 'ocr-gcse-economics-j205-the-labour-market';

function lm() {
  const o = [];
  const x0 = 110, y0 = 440;
  o.push(axes(x0, y0, 480, 340, 'Quantity of labour', 'Wage'));
  const S = (u) => 0.2 + 0.7 * u;
  const D = (u) => 0.95 - 0.7 * u;
  const e = (0.95 - 0.2) / 1.4, ep = S(e);
  o.push(line(px(0.05), py(S(0.05)), px(0.9), py(S(0.9)), C.tealDark, 4));
  o.push(line(px(0.05), py(D(0.05)), px(0.9), py(D(0.9)), C.blue, 4));
  o.push(t(px(0.9) + 8, py(S(0.9)) + 6, 'Supply', { size: 20, weight: 700, fill: C.tealDark }));
  o.push(t(px(0.9) + 8, py(D(0.9)) + 18, 'Demand', { size: 20, weight: 700, fill: C.blue }));
  o.push(dash(x0, py(ep), px(e), py(ep)), dash(px(e), py(ep), px(e), y0));
  o.push(dot(px(e), py(ep)));
  o.push(t(x0 - 10, py(ep) + 6, 'W1', { size: 18, weight: 700, anchor: 'end' }));
  o.push(t(px(e), y0 + 26, 'Q1', { size: 18, weight: 700, anchor: 'middle' }));
  const pl = 0.38, ql = (pl - 0.2) / 0.7, qdl = (0.95 - pl) / 0.7;
  o.push(line(px(ql), py(pl), px(qdl), py(pl), C.rust, 5));
  o.push(t(px(e) - 14, py(pl) + 54, 'shortage of workers', { size: 16, weight: 700, anchor: 'end', fill: C.rust }));
  const ph = 0.72, qsh = (ph - 0.2) / 0.7, qdh = (0.95 - ph) / 0.7;
  o.push(line(px(qdh), py(ph), px(qsh), py(ph), C.olive, 5));
  o.push(t((px(qdh) + px(qsh)) / 2, py(ph) - 12, 'surplus of workers', { size: 16, weight: 700, anchor: 'middle', fill: C.olive }));
  const cx = 650, cw = 235;
  const c1 = card(cx, 110, cw, { title: 'Wage below W1', body: ['Shortage of workers, so wages rise.'], fill: '#f3d9c8', edge: C.rust, tsize: 18, bsize: 15 });
  const c2 = card(cx, 110 + c1.h + 16, cw, { title: 'Wage above W1', body: ['Surplus of workers, so wages fall.'], fill: C.cream, edge: C.olive, tsize: 18, bsize: 15 });
  const c3 = card(cx, 110 + c1.h + c2.h + 32, cw, { title: 'The curves', body: ['Demand for labour slopes down: cheaper labour, more hired.', 'Supply slopes up: a higher wage, more willing workers.'], fill: C.tealLight, edge: C.tealDark, tsize: 18, bsize: 15 });
  o.push(c1.svg, c2.svg, c3.svg);
  return svg(W, Math.max(540, 110 + c1.h + c2.h + c3.h + 32 + 24), 'The labour market', o.join('\n'));
}

export const figures = [{
  name: '01-wage-determination',
  after: '## Wage determination through supply and demand',
  svg: lm(),
  alt: 'Labour market diagram with wage on the vertical axis. Downward-sloping demand for labour meets upward-sloping supply at the equilibrium wage W1. Below W1 there is a shortage of workers and wages rise; above W1 there is a surplus of workers and wages fall.',
  caption: 'The equilibrium wage is where the demand for labour equals the supply of labour.',
}];
