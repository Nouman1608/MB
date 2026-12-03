// OCR AS Economics H060, Costs and revenue: shapes of the cost curves and AR/MR (no numbers: lesson and notes use different examples).
import { C, svg, t, panel, axes, dash, dot, mkPlot, lab, line } from '../_ocr-as-economics-helpers.mjs';
import { crvClip } from '../_ocr-as-economics-adas.mjs';

export const slug = 'ocr-as-level-economics-h060-costs-and-revenue';

const avc = (u) => (u < 0.5 ? 0.2 : 0.2 + 1.8 * (u - 0.5) * (u - 0.5));
const afc = (u) => 0.07 / u;
const ac = (u) => avc(u) + afc(u);

function costs(x, y, w, h) {
  const p = mkPlot(x + 64, y + h - 56, w - 130, h - 56 - 96);
  const o = [panel(x, y, w, h), t(x + w / 2, y + 32, 'Short-run cost curves', { size: 21, weight: 700, anchor: 'middle' }), t(x + w / 2, y + 58, 'AC = AFC + AVC; AFC always falls', { size: 16, fill: C.muted, anchor: 'middle' })];
  o.push(axes(p.x0, p.y0, p.w, p.h, 'Output', 'Cost per unit'));
  const cAC = crvClip(p, ac, C.rust, 4, 0.1, 0.96, 0.03, 0.97);
  const cAVC = crvClip(p, avc, C.tealDark, 4, 0.1, 0.96, 0.03, 0.97);
  const cAFC = crvClip(p, afc, C.blue, 4, 0.1, 0.96, 0.03, 0.97);
  o.push(cAC.svg, cAVC.svg, cAFC.svg);
  o.push(lab(p.X(0.96) + 8, p.Y(ac(0.96)) - 4, 'AC', C.rust, 18));
  o.push(lab(p.X(0.96) + 8, p.Y(avc(0.96)) + 14, 'AVC', C.tealDark, 18));
  o.push(lab(p.X(0.96) + 8, p.Y(afc(0.96)) + 6, 'AFC', C.blue, 18));
  return o.join('\n');
}
function revenue(x, y, w, h) {
  const p = mkPlot(x + 64, y + h - 56, w - 130, h - 56 - 96);
  const o = [panel(x, y, w, h), t(x + w / 2, y + 32, 'Average and marginal revenue', { size: 21, weight: 700, anchor: 'middle' }), t(x + w / 2, y + 58, 'AR is the demand curve; MR lies below it', { size: 16, fill: C.muted, anchor: 'middle' })];
  o.push(axes(p.x0, p.y0, p.w, p.h, 'Output', 'Price, revenue per unit'));
  const AR = (u) => 0.9 - 0.8 * u, MR = (u) => 0.9 - 1.6 * u;
  o.push(crvClip(p, AR, C.blue, 4, 0.04, 0.97, 0.03, 0.95).svg);
  o.push(crvClip(p, MR, C.rust, 4, 0.04, 0.97, 0.0, 0.95).svg);
  const um = 0.5625;
  o.push(dash(p.X(um), p.Y(AR(um)), p.X(um), p.y0, C.muted, 2));
  o.push(dot(p.X(um), p.Y(AR(um)), C.mustard, 8), dot(p.X(um), p.y0, '#ffffff', 7));
  o.push(lab(p.X(0.97) + 8, p.Y(AR(0.97)) + 6, 'AR', C.blue, 18));
  o.push(lab(p.X(0.2), p.Y(0.5) + 6, 'MR', C.rust, 18, 'end'));
  o.push(lab(p.X(um) + 14, p.Y(AR(um)) - 10, 'Unit elastic', C.ink, 15));
  o.push(lab(p.X(um), p.y0 + 22, 'MR = 0', C.ink, 16, 'middle'));
  return o.join('\n');
}
function diagram() {
  const o = [costs(20, 110, 430, 380), revenue(460, 110, 420, 380)];
  return svg(900, 510, 'Cost and revenue curves', o.join('\n'));
}

export const figures = [{
  name: '01-cost-and-revenue-curves',
  after: '## 3. Total and average revenue',
  svg: diagram(),
  alt: 'Two diagrams. Left: short-run average fixed cost (AFC) falling continuously, average variable cost (AVC) constant at first then rising as the fixed factor becomes crowded, and average cost (AC) U-shaped above AVC, with AC equal to AFC plus AVC. Right: a downward-sloping average revenue (AR) curve, the demand curve, with marginal revenue (MR) below it reaching zero at the output where demand is unit elastic and total revenue is greatest.',
  caption: 'AFC falls as output rises, AVC eventually rises and AC is U-shaped; AR is the demand curve with MR below it, and TR is greatest where MR = 0.',
}];
