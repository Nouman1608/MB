// OCR AS Economics H060, Government failure: an excessive tax on a negative production externality (no numbers).
import { C, svg, t, axes, dash, dot, line, mkPlot, lab, stack, path } from '../_ocr-as-economics-helpers.mjs';
import { crvClip } from '../_ocr-as-economics-adas.mjs';

export const slug = 'ocr-as-level-economics-h060-government-failure';

function diagram() {
  const p = mkPlot(100, 480, 360, 340);
  const D = (u) => 0.95 - 0.8 * u, MPC = (u) => 0.15 + 0.7 * u, MSC = (u) => 0.3 + 0.7 * u, TAX = (u) => 0.57 + 0.7 * u;
  const qm = 0.8 / 1.5, qo = 0.65 / 1.5, qt = 0.38 / 1.5;
  const o = [axes(p.x0, p.y0, p.w, p.h, 'Quantity', 'Price, cost, benefit')];
  const tri = (pts, fill, edge) => path(`M${pts.map(([u, v]) => `${p.X(u).toFixed(1)},${p.Y(v).toFixed(1)}`).join(' L')} Z`, { fill, stroke: edge, w: 2 });
  o.push(tri([[qo, D(qo)], [qm, D(qm)], [qm, MSC(qm)]], C.cream, C.olive));
  o.push(tri([[qo, D(qo)], [qt, D(qt)], [qt, MSC(qt)]], '#f3d9c8', C.rust));
  o.push(line(p.X(0.05), p.Y(D(0.05)), p.X(0.88), p.Y(D(0.88)), C.blue, 4));
  o.push(line(p.X(0.05), p.Y(MPC(0.05)), p.X(0.88), p.Y(MPC(0.88)), C.tealDark, 4));
  o.push(line(p.X(0.05), p.Y(MSC(0.05)), p.X(0.88), p.Y(MSC(0.88)), C.olive, 4));
  const tx = crvClip(p, TAX, C.rust, 4, 0.2, 0.4, 0.03, 0.95);
  o.push(tx.svg);
  o.push(lab(p.X(0.88) + 8, p.Y(D(0.88)) + 6, 'MPB = MSB', C.blue, 15));
  o.push(lab(p.X(0.88) + 8, p.Y(MPC(0.88)) + 22, 'MPC', C.tealDark, 15));
  o.push(lab(p.X(0.88) + 8, p.Y(MSC(0.88)) - 2, 'MSC', C.olive, 15));
  o.push(lab(p.X(0.4) + 8, p.Y(TAX(0.4)) + 2, 'MPC + tax', C.rust, 15));
  for (const [q, n, a] of [[qt, 'Qtax', 'end'], [qo, 'Qopt', 'end'], [qm, 'Qm', 'start']]) {
    o.push(dash(p.X(q), p.y0, p.X(q), p.Y(q === qm ? MSC(q) : q === qo ? D(q) : MSC(q)), C.muted, 2));
    o.push(lab(p.X(q) + (a === 'end' ? 6 : -6), p.y0 + 22, n, C.ink, 15, a));
  }
  const kx = p.X(0.58), ky = p.Y(0.15);
  o.push(`<rect x="${kx}" y="${ky - 14}" width="16" height="16" fill="${C.cream}" stroke="${C.olive}" stroke-width="2"/>`, t(kx + 24, ky, 'Loss with no tax', { size: 14, weight: 700, fill: C.olive }));
  o.push(`<rect x="${kx}" y="${ky + 14}" width="16" height="16" fill="#f3d9c8" stroke="${C.rust}" stroke-width="2"/>`, t(kx + 24, ky + 28, 'Loss with excessive tax', { size: 14, weight: 700, fill: C.rust }));
  o.push(dot(p.X(qm), p.Y(D(qm)), C.mustard, 7), dot(p.X(qo), p.Y(D(qo)), C.mustard, 7), dot(p.X(qt), p.Y(D(qt)), C.mustard, 7));
  const s = stack(520, 108, 360, [
    { title: 'An excessive tax is government failure', body: ['A tax set correctly closes the gap between MPC and MSC (output Qopt). A tax that is too high (MPC + tax) cuts output to Qtax, below the optimum.', 'The yellow triangle is the loss with no tax; the salmon triangle is the new, larger loss with the excessive tax (see the key): complete government failure.'], fill: '#f3d9c8', edge: C.rust, tsize: 19, bsize: 15 },
    { title: 'Causes of government failure', body: ['Inadequate information (wrong tax, subsidy or limit). Unintended consequences. Distorted price signals. Administrative costs above the welfare gain. Conflicting objectives. Political self-interest and short-termism. Regulatory capture. Time lags.'], fill: '#ffffff', edge: C.panelEdge, tsize: 19, bsize: 15 },
  ]);
  o.push(s.svg);
  return svg(900, Math.ceil(Math.max(600, s.bottom + 28)), 'When the wrong tax makes things worse', o.join('\n'));
}

export const figures = [{
  name: '01-excessive-tax',
  after: '## 2. Worked example: the wrong tax',
  svg: diagram(),
  alt: 'Diagram of a negative production externality. Market output Qm exceeds the social optimum Qopt, with a pale welfare loss triangle between them. A tax set too high shifts the private cost curve above MSC and cuts output to Qtax, below the optimum, creating a larger shaded welfare loss triangle: complete government failure. A card lists the causes of government failure.',
  caption: 'A tax set too high cuts output below the social optimum and can create a larger welfare loss than no tax at all.',
}];
