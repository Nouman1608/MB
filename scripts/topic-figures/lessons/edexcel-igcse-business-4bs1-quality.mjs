// Edexcel IGCSE Business 4BS1, Quality: quality control, TQM and the chain to competitive advantage (5.4.1).
import { C, svg, t, card, text, pill, body, right } from '../edexcel-igcse-business-helpers.mjs';
import { rect } from '../shapes.mjs';
import { arrow } from '../style.mjs';

export const slug = 'edexcel-igcse-business-4bs1-quality';

function chain() {
  const o = [];
  o.push(t(30, 128, 'Quality as a competitive advantage', { size: 20, weight: 700, fill: C.tealDark }));
  const steps = [['Higher', 'quality'], ['Fewer problems', 'for customers'], ['Better reviews', 'and repeat', 'purchases'], ['Higher sales,', 'or a higher', 'price'], ['More revenue,', 'possibly', 'profit']];
  steps.forEach((s, i) => {
    const x = 30 + i * 172;
    o.push(rect(x, 145, 150, 110, i === 0 ? '#f2e7b8' : '#dce9e7', i === 0 ? C.olive : C.tealDark, 3, 12));
    s.forEach((l, j) => o.push(t(x + 75, 185 + j * 24 - (s.length === 2 ? 10 : 0), l, { size: 16, weight: 700, anchor: 'middle' })));
    if (i < 4) o.push(arrow(x + 152, 200, x + 170, 200, { color: C.ink, w: 3 }));
  });
  o.push(text(30, 295, ['It works only if customers notice the quality, value it, and cannot easily get it from a rival.'], { size: 17, fill: C.muted }));
  o.push(card(30, 335, 410, 270, 'Quality control', [
    'Checking output against the', 'standard and removing or', 'correcting items that fail,', 'usually by inspectors.', '',
    ['Finds faults after they happen', { size: 16, fill: C.rust }],
  ], { color: 'sand', size: 17, lh: 27, tsize: 21 }));
  o.push(card(460, 335, 410, 270, 'Total quality management', [
    'Every employee is responsible', 'for quality; faults are', 'prevented at source, aiming', 'for zero defects.', '',
    ['Each stage treats the next as', { size: 16, fill: C.tealDark }], ['its internal customer', { size: 16, fill: C.tealDark }],
  ], { color: 'teal', size: 17, lh: 27, tsize: 21 }));
  return svg(900, 640, 'Quality control, TQM and competitive advantage', body(o));
}

export const figures = [
  { name: '01-quality-chain', after: '## 7. Quality as a competitive advantage', svg: chain(),
    alt: 'A five-step chain: higher quality, fewer problems for customers, better reviews and repeat purchases, higher sales or a higher price, more revenue and possibly profit. It works only if customers notice the quality, value it and cannot easily get it from a rival. Below, two approaches. Quality control: checking output against the standard and removing or correcting items that fail, usually by inspectors; it finds faults after they happen. Total quality management: every employee is responsible for quality, faults are prevented at source with an aim of zero defects, and each stage treats the next as its internal customer.',
    caption: 'Quality control and TQM, and the chain from higher quality to competitive advantage (5.4.1).' },
];
