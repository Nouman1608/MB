// OCR AS Economics H060, Aggregate demand (AD): movement along and shift of AD. Content from the revision notes.
import { C, svg, t, axes, dot, arrow, mkPlot, lab, guides, adF, stack } from '../_ocr-as-economics-helpers.mjs';
import { crvClip } from '../_ocr-as-economics-adas.mjs';

export const slug = 'ocr-as-level-economics-h060-aggregate-demand-ad';

function diagram() {
  const p = mkPlot(90, 480, 420, 340);
  const o = [axes(p.x0, p.y0, p.w, p.h, 'Real output', 'Price level')];
  const f0 = adF(0.92, 0.7), f1 = adF(0.92, 0.7, 0.2);
  o.push(crvClip(p, f0, C.blue, 4, 0.1, 0.9).svg, crvClip(p, f1, C.rust, 4, 0.3, 0.95).svg);
  const ua = 0.3, ub = 0.55;
  o.push(guides(p, ua, f0(ua), 'Y1', 'P1'), guides(p, ub, f0(ub), 'Y2', 'P2'));
  o.push(dot(p.X(ua), p.Y(f0(ua)), C.mustard), dot(p.X(ub), p.Y(f0(ub)), C.mustard));
  o.push(lab(p.X(ua) + 14, p.Y(f0(ua)) - 12, 'A', C.ink, 19), lab(p.X(ub) + 14, p.Y(f0(ub)) - 12, 'B', C.ink, 19));
  o.push(lab(p.X(0.9) + 8, p.Y(f0(0.9)) + 6, 'AD', C.blue, 20), lab(p.X(0.95) + 8, p.Y(f1(0.95)) + 6, 'AD1', C.rust, 20));
  o.push(arrow(p.X(0.64), p.Y(0.5), p.X(0.78), p.Y(0.5), { color: C.rust, marker: 'ahR', w: 4 }));
  const s = stack(560, 108, 320, [
    { title: 'AD = C + I + G + (X - M)', body: ['Total planned spending on domestic output at each price level.'], fill: C.tealLight, edge: C.tealDark, tsize: 19, bsize: 15 },
    { title: 'Why AD slopes downwards', body: ['Wealth: higher price level, real value of savings falls, households consume less.', 'Interest rate: higher price level, more money needed for transactions, interest rates rise, C and I fall.', 'International trade: higher domestic prices, exports fall and imports rise, X - M falls.'], fill: '#ffffff', edge: C.panelEdge, tsize: 19, bsize: 15 },
    { title: 'Shift of AD (AD to AD1)', body: ['Any change in a component not caused by the price level moves the whole curve.'], fill: '#f3d9c8', edge: C.rust, tsize: 19, bsize: 15 },
  ]);
  o.push(s.svg);
  return svg(900, Math.ceil(Math.max(560, s.bottom + 28)), 'Aggregate demand: movement along and shift', o.join('\n'));
}

export const figures = [{
  name: '01-ad-movement-and-shift',
  after: '## 3. The AD curve and the price level',
  svg: diagram(),
  alt: 'Downward-sloping aggregate demand curve AD on axes of price level and real output, with points A and B showing a movement along the curve when the price level changes, and a second curve AD1 to the right showing a shift. Cards list why AD slopes downwards (wealth, interest rate and international trade effects).',
  caption: 'A change in the price level moves along AD; a change in a component of AD not caused by the price level shifts the whole curve.',
}];
