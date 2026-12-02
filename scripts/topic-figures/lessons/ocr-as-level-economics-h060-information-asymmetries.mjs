// OCR AS Economics H060, Information asymmetries: information failure on a diagram (no numbers).
import { C, svg, t, axes, dash, dot, line, mkPlot, lab, stack, path } from '../_ocr-as-economics-helpers.mjs';

export const slug = 'ocr-as-level-economics-h060-information-asymmetries';

function diagram() {
  const p = mkPlot(100, 480, 360, 340);
  const PB = (u) => 0.95 - 0.8 * u, TB = (u) => 0.8 - 0.8 * u, MPC = (u) => 0.15 + 0.7 * u;
  const qm = 0.8 / 1.5, qi = 0.65 / 1.5;
  const o = [axes(p.x0, p.y0, p.w, p.h, 'Quantity', 'Price, cost, benefit')];
  const pts = [[qi, MPC(qi)], [qm, TB(qm)], [qm, MPC(qm)]];
  o.push(path(`M${pts.map(([u, v]) => `${p.X(u).toFixed(1)},${p.Y(v).toFixed(1)}`).join(' L')} Z`, { fill: '#f3d9c8', stroke: C.rust, w: 2 }));
  o.push(line(p.X(0.05), p.Y(PB(0.05)), p.X(0.8), p.Y(PB(0.8)), C.blue, 4));
  o.push(line(p.X(0.05), p.Y(TB(0.05)), p.X(0.8), p.Y(TB(0.8)), C.rust, 4));
  o.push(line(p.X(0.05), p.Y(MPC(0.05)), p.X(0.8), p.Y(MPC(0.8)), C.tealDark, 4));
  o.push(lab(p.X(0.8) + 8, p.Y(PB(0.8)) + 6, 'Perceived MPB', C.blue, 15));
  o.push(lab(p.X(0.8) + 8, p.Y(TB(0.8)) + 6, 'True MPB', C.rust, 15));
  o.push(lab(p.X(0.8) + 8, p.Y(MPC(0.8)) + 6, 'MPC', C.tealDark, 15));
  o.push(dash(p.X(qi), p.y0, p.X(qi), p.Y(MPC(qi)), C.muted, 2), dash(p.X(qm), p.y0, p.X(qm), p.Y(MPC(qm)), C.muted, 2));
  o.push(dot(p.X(qm), p.Y(MPC(qm)), C.mustard, 8), dot(p.X(qi), p.Y(MPC(qi)), C.mustard, 8));
  o.push(lab(p.X(qi) + 6, p.y0 + 22, 'Qinformed', C.ink, 15, 'end'), lab(p.X(qm) - 6, p.y0 + 22, 'Qm', C.ink, 15, 'start'));
  const s = stack(520, 108, 360, [
    { title: 'Information failure on a diagram', body: ['Buyers overestimate the benefit, so perceived MPB lies above true MPB. The market produces Qm, above the informed output: overconsumption.', 'The welfare loss (shaded) lies between the cost curve and the true benefit curve, from the informed output to the market output.', 'If perceived MPB were below true MPB the result would be underconsumption.'], fill: '#f3d9c8', edge: C.rust, tsize: 19, bsize: 15 },
    { title: 'Two problems, two timings', body: ['Before the deal: asymmetric information, where one party knows more than the other.', 'After the deal: moral hazard, where behaviour changes because one party is protected from the consequences and cannot be observed.'], fill: '#ffffff', edge: C.panelEdge, tsize: 19, bsize: 15 },
  ]);
  o.push(s.svg);
  return svg(900, Math.ceil(Math.max(600, s.bottom + 28)), 'When buyers misjudge the benefit', o.join('\n'));
}

export const figures = [{
  name: '01-information-failure',
  after: '## 5. Information failure on a diagram',
  svg: diagram(),
  alt: 'Diagram with perceived marginal private benefit above true marginal private benefit and a marginal private cost curve. The market output Qm, where perceived benefit equals cost, is above the informed output, so there is overconsumption and a shaded welfare loss triangle between the cost curve and the true benefit curve. Cards distinguish asymmetric information before a deal from moral hazard after it.',
  caption: 'When buyers overestimate a benefit, the market output exceeds the informed output and the welfare loss lies between the cost curve and the true benefit curve.',
}];
