// OCR AS Economics H060, Fiscal policy: the Laffer curve and tax definitions (no numbers: lesson and notes use different invented tax bands).
import { C, svg, t, axes, dash, dot, mkPlot, lab, stack } from '../_ocr-as-economics-helpers.mjs';
import { crvClip } from '../_ocr-as-economics-adas.mjs';

export const slug = 'ocr-as-level-economics-h060-fiscal-policy';

function diagram() {
  const p = mkPlot(100, 470, 380, 330);
  const f = (u) => 3.6 * u * (1 - u) + 0.03 * u;
  const o = [axes(p.x0, p.y0, p.w, p.h, 'Tax rate', 'Tax revenue')];
  o.push(crvClip(p, f, C.blue, 5, 0.0, 1.0, 0.0, 1.0).svg);
  const up = 0.5;
  o.push(dash(p.X(up), p.Y(f(up)), p.X(up), p.y0, C.muted, 2));
  o.push(dot(p.X(up), p.Y(f(up)), C.mustard, 9));
  o.push(lab(p.X(up), p.Y(f(up)) - 18, 'Peak (position uncertain)', C.ink, 16, 'middle'));
  o.push(lab(p.x0, p.y0 + 22, '0%', C.ink, 16, 'middle'), lab(p.X(1), p.y0 + 22, '100%', C.ink, 16, 'middle'));
  o.push(lab(p.X(0.47), p.Y(0.45), 'Laffer curve', C.blue, 18, 'end'));
  const s = stack(530, 108, 350, [
    { title: 'The Laffer curve', body: ['Tax revenue first rises, then falls, as the tax rate rises.', 'Revenue is zero at 0% and near zero at 100%. Above the peak, a rate cut raises revenue.', 'It does not show that every tax cut pays for itself.'], fill: C.tealLight, edge: C.tealDark, tsize: 19, bsize: 15 },
    { title: 'Average and marginal tax rates', body: ['Average tax rate = total tax / total income.', 'Marginal tax rate = extra tax / extra income.', 'Progressive: the average rate rises with income. Proportional: it is constant. Regressive: it falls as income rises.'], fill: '#ffffff', edge: C.panelEdge, tsize: 19, bsize: 15 },
  ]);
  o.push(s.svg);
  return svg(900, Math.ceil(Math.max(580, s.bottom + 28)), 'Taxes and the Laffer curve', o.join('\n'));
}

export const figures = [{
  name: '01-laffer-curve',
  after: '## 8. The Laffer curve',
  svg: diagram(),
  alt: 'The Laffer curve: tax revenue plotted against tax rate rises from zero at a 0 per cent rate to a peak of uncertain position, then falls towards zero at 100 per cent. Cards define the average and marginal tax rate and progressive, proportional and regressive taxes.',
  caption: 'Tax revenue rises, then falls, as the tax rate rises; above the peak a rate cut raises revenue, but the position of the peak is uncertain.',
}];
