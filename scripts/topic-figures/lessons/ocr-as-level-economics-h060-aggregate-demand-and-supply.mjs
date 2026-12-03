// OCR AS Economics H060, Aggregate demand and supply: single-shift patterns (from the revision notes table).
import { C, svg, t } from '../_ocr-as-economics-helpers.mjs';
import { adasPanel } from '../_ocr-as-economics-adas.mjs';

export const slug = 'ocr-as-level-economics-h060-aggregate-demand-and-supply';

function diagram() {
  const w = 420, h = 350, x1 = 20, x2 = 460, y1 = 110, y2 = y1 + h + 16;
  const o = [t(450, 92, 'Demand shocks move P and Y the same way; supply shocks move them opposite ways', { size: 18, fill: C.muted, anchor: 'middle' })];
  o.push(adasPanel(x1, y1, w, h, 'AD', 0.3, 'AD shifts right', 'Price level up, real output up'));
  o.push(adasPanel(x2, y1, w, h, 'AD', -0.3, 'AD shifts left', 'Price level down, real output down'));
  o.push(adasPanel(x1, y2, w, h, 'SRAS', 0.3, 'SRAS shifts right', 'Price level down, real output up'));
  o.push(adasPanel(x2, y2, w, h, 'SRAS', -0.3, 'SRAS shifts left', 'Price level up, real output down'));
  return svg(900, y2 + h + 20, 'Single shifts in the AD/AS model', o.join('\n'));
}

export const figures = [{
  name: '01-single-shift-patterns',
  after: '## 4. Single shifts: the four basic cases',
  svg: diagram(),
  alt: 'Four small AD and SRAS diagrams. AD shifting right raises price level and real output. AD shifting left lowers both. SRAS shifting right lowers the price level and raises real output. SRAS shifting left raises the price level and lowers real output.',
  caption: 'Single shifts: demand shocks move the price level and real output the same way; supply shocks move them in opposite ways.',
}];
