// Figures for OxfordAQA International GCSE Geography 9230, Global variations in economic development (3.2.2.1).
// Uses the lesson's own DTM table (qualitative levels only; no invented numbers).
import { C, svg, t, path } from '../style.mjs';
import { axes, dot, rect } from '../shapes.mjs';
import { wt } from './oxfordaqa-igcse-geography-9230-helpers.mjs';

export const slug = 'oxfordaqa-igcse-geography-9230-global-variations-economic-development';
const W = 900;

function dtm() {
  const o = [];
  const x0 = 90, y0 = 440, sw = 148;
  const cx = (i) => x0 + sw * i + sw / 2;
  for (let i = 0; i < 5; i++) if (i % 2 === 0) o.push(rect(x0 + sw * i, 115, sw, y0 - 115, '#ffffff', C.panelEdge, 1, 0));
  o.push(axes(x0, y0, 760, 330, '', 'Rate (level only)'));
  o.push(t(x0 - 12, 160, 'High', { size: 15, weight: 700, anchor: 'end' }));
  o.push(t(x0 - 12, 405, 'Low', { size: 15, weight: 700, anchor: 'end' }));
  const birth = [145, 150, 270, 345, 405], death = [172, 300, 385, 385, 365];
  const pts = (ys) => ys.map((y, i) => `${i ? 'L' : 'M'}${cx(i)},${y}`).join(' ');
  o.push(path(pts(birth), { stroke: C.tealDark, w: 5 }), path(pts(death), { stroke: C.rust, w: 5 }));
  birth.forEach((y, i) => o.push(dot(cx(i), y, C.tealLight, 7)));
  death.forEach((y, i) => o.push(dot(cx(i), y, '#f3d9c8', 7)));
  o.push(t(cx(0) + 4, 128, 'Birth rate', { size: 17, weight: 700, fill: C.tealDark, anchor: 'middle' }));
  o.push(t(cx(3) + 20, 330, 'Birth rate', { size: 17, weight: 700, fill: C.tealDark, anchor: 'middle' }));
  o.push(t(cx(2) + 70, 425, 'Death rate', { size: 17, weight: 700, fill: C.rust, anchor: 'middle' }));
  o.push(t(250, 345, 'Death rate', { size: 17, weight: 700, fill: C.rust, anchor: 'middle' }));
  const rows = [
    ['Stage 1', 'Growth: low', 'Pre-industrial (few countries now)'],
    ['Stage 2', 'Growth: rapid', 'Many LICs'],
    ['Stage 3', 'Growth: still growing', 'NEEs'],
    ['Stage 4', 'Growth: slow or stable', 'Many HICs'],
    ['Stage 5', 'Growth: falling', 'Some ageing HICs'],
  ];
  rows.forEach(([a, b, c], i) => {
    const x = x0 + sw * i + 4;
    o.push(rect(x, 462, sw - 8, 118, '#ffffff', C.tealDark, 2.5, 12));
    o.push(t(x + (sw - 8) / 2, 490, a, { size: 18, weight: 700, anchor: 'middle', fill: C.tealDark }));
    o.push(t(x + (sw - 8) / 2, 515, b, { size: 13, anchor: 'middle' }));
    o.push(wt(x + (sw - 8) / 2, 543, c, 19, { size: 13, anchor: 'middle', weight: 700, fill: C.olive }, 16).svg);
  });
  o.push(t(450, 612, 'Death rates fall first (food, water, medicine); birth rates fall later.', { size: 16, anchor: 'middle', fill: C.muted }));
  return svg(W, 640, 'Demographic Transition Model and development', o.join('\n'));
}

export const figures = [
  { name: '01-dtm-stages', after: '## Link to the Demographic Transition Model', svg: dtm(),
    alt: 'Schematic Demographic Transition Model graph. Birth rate stays high through stages 1 and 2, then falls to low and very low. Death rate falls fast in stage 2, stays low in stages 3 and 4 and rises slightly in stage 5. Below each stage: growth and typical development.',
    caption: 'The DTM: stage by stage, with the lesson’s link to development (levels only, not real data).' },
];
