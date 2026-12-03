// OCR AS Economics H060, Inflation: demand-pull and cost-push on AD/AS, with the four terms (no numbers).
import { C, svg, t, card } from '../_ocr-as-economics-helpers.mjs';
import { adasPanel } from '../_ocr-as-economics-adas.mjs';

export const slug = 'ocr-as-level-economics-h060-inflation';

function diagram() {
  const w = 430, h = 350, y = 110;
  const o = [];
  o.push(adasPanel(15, y, w, h, 'AD', 0.3, 'Demand-pull inflation', 'AD shifts right; output rises unless at full capacity'));
  o.push(adasPanel(455, y, w, h, 'SRAS', -0.3, 'Cost-push inflation', 'SRAS shifts left; output falls (stagflation risk)'));
  const cy = y + h + 24, cw = 205;
  const terms = [
    ['Inflation', 'A sustained rise in the general price level.'],
    ['Disinflation', 'A falling but still positive inflation rate.'],
    ['Deflation', 'A sustained fall in the general price level (negative inflation).'],
    ['Hyperinflation', 'Extremely rapid, accelerating inflation.'],
  ];
  const cs = terms.map(([n, b], i) => card(15 + i * (cw + 14), cy, cw, { title: n, body: [b], fill: '#ffffff', edge: C.panelEdge, tsize: 18, bsize: 15 }));
  const hh = Math.max(...cs.map((c) => c.h));
  terms.forEach(([n, b], i) => o.push(card(15 + i * (cw + 14), cy, cw, { title: n, body: [b], fill: '#ffffff', edge: C.panelEdge, tsize: 18, bsize: 15, h: hh }).svg));
  return svg(900, cy + hh + 24, 'Two causes of inflation', o.join('\n'));
}

export const figures = [{
  name: '01-demand-pull-and-cost-push',
  after: '## 7. Causes of inflation',
  svg: diagram(),
  alt: 'Two AD and SRAS diagrams. In demand-pull inflation AD shifts right, raising the price level and real output unless the economy is at full capacity. In cost-push inflation SRAS shifts left, raising the price level and lowering real output, with a risk of stagflation. Four cards define inflation, disinflation, deflation and hyperinflation.',
  caption: 'Demand-pull inflation comes from AD shifting right; cost-push inflation comes from SRAS shifting left.',
}];
