// OCR AS Economics H060, Development: structural change as income rises (no numbers: lesson and notes use different examples).
import { C, svg, t, card, arrow, rect } from '../_ocr-as-economics-helpers.mjs';

export const slug = 'ocr-as-level-economics-h060-development';

function diagram() {
  const o = [];
  const cw = 273, gap = 20, x0 = 20, y = 110;
  const stages = [
    { st: 'Low income', sec: 'Primary sector', why: 'Most labour is needed to grow food.', fill: C.sand, edge: C.olive },
    { st: 'Industrialising', sec: 'Secondary sector grows', why: 'Farm productivity releases labour; investment goes into factories.', fill: C.tealLight, edge: C.tealDark },
    { st: 'High income', sec: 'Tertiary sector dominates', why: 'Demand for services rises with income; manufacturing moves abroad.', fill: '#cfdcf0', edge: C.blue },
  ];
  const cs = stages.map((s, i) => card(x0 + i * (cw + gap), y, cw, { title: s.st, body: [s.sec, s.why], fill: s.fill, edge: s.edge, tsize: 22, bsize: 17 }));
  const h = Math.max(...cs.map((c) => c.h));
  stages.forEach((s, i) => o.push(card(x0 + i * (cw + gap), y, cw, { title: s.st, body: [s.sec, s.why], fill: s.fill, edge: s.edge, tsize: 22, bsize: 17, h }).svg));
  const ay = y + h + 40;
  o.push(arrow(60, ay, 840, ay, { w: 6 }));
  o.push(t(450, ay + 32, 'Rising income per head', { size: 18, weight: 700, anchor: 'middle' }));
  const ky = ay + 60;
  const key = card(20, ky, 860, { title: 'The three sectors', body: ['Primary: extracting or harvesting natural resources (farming, fishing, mining). Secondary: making goods (manufacturing, construction, energy). Tertiary: providing services (retail, finance, health, education).', 'Structure of the economy: the share of output or employment in each sector. A falling sector share is not always a falling number of workers.'], fill: '#ffffff', edge: C.panelEdge, tsize: 19, bsize: 16 });
  o.push(key.svg);
  return svg(900, Math.ceil(ky + key.h + 24), 'Structural change as income rises', o.join('\n'));
}

export const figures = [{
  name: '01-structural-change',
  after: '## 1. The structure of the economy',
  svg: diagram(),
  alt: 'Three cards left to right under an arrow labelled rising income per head. Low income: the primary sector dominates because most labour is needed to grow food. Industrialising: the secondary sector grows as farm productivity releases labour and investment goes into factories. High income: the tertiary sector dominates as demand for services rises with income and manufacturing moves abroad. A box defines the primary, secondary and tertiary sectors.',
  caption: 'As income per head rises, the main sector shifts from primary to secondary to tertiary.',
}];
