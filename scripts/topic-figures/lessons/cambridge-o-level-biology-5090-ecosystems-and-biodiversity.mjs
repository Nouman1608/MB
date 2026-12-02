// Cambridge O Level Biology 5090 19.3: a typical population growth curve (lesson and notes agree on the three phases).
import { C, svg, t } from '../cambridge-o-level-biology-helpers.mjs';
export const slug = 'cambridge-o-level-biology-5090-ecosystems-and-biodiversity';
const x0 = 120, yb = 500, w = 720, h = 330, top = yb - h;
const bands = [[0, 230, '1  Slow start', 'few individuals'], [230, 480, '2  Rapid increase', 'plentiful resources'], [480, 720, '3  Levelling off', 'resources become limiting']];
let b = '';
bands.forEach(([a, z, l1, l2], i) => {
  b += `<rect x="${x0 + a}" y="${top - 60}" width="${z - a}" height="${h + 60}" fill="${i === 1 ? '#ffffff' : '#eef4f3'}" stroke="${C.panelEdge}" stroke-width="2"/>`;
  b += t(x0 + (a + z) / 2, top - 32, l1, { size: 18, weight: 700, anchor: 'middle' });
  b += t(x0 + (a + z) / 2, top - 10, l2, { size: 16, fill: C.muted, anchor: 'middle' });
});
const K = 270, mid = 355, s = 48;
let d = '';
for (let x = 14; x <= 702; x += 8) {
  const y = yb - 14 - (K * (1 / (1 + Math.exp(-(x - mid) / s)) - 1 / (1 + Math.exp(mid / s)))) / (1 - 1 / (1 + Math.exp(mid / s)));
  d += (x === 14 ? 'M' : ' L') + (x0 + x) + ',' + y.toFixed(1);
}
b += `<path d="${d}" fill="none" stroke="${C.tealDark}" stroke-width="5" stroke-linecap="round"/>`;
b += `<line x1="${x0}" y1="${yb}" x2="${x0 + w + 20}" y2="${yb}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`;
b += `<line x1="${x0}" y1="${yb}" x2="${x0}" y2="${top - 70}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`;
b += t(x0 + w / 2, yb + 38, 'Time', { size: 19, weight: 700, anchor: 'middle' });
b += `<text transform="translate(66 ${top + h / 2 - 20}) rotate(-90)" font-size="19" font-weight="700" fill="${C.ink}" text-anchor="middle">Population size</text>`;
export const figures = [{
  name: '01-growth-curve',
  after: '### A typical growth curve',
  svg: svg(940, 560, 'A typical population growth curve', b, 'The curve rises slowly, then quickly, then levels off'),
  alt: 'A graph of population size against time showing an S-shaped curve in three phases. Phase 1, slow start, with few individuals. Phase 2, rapid increase, with plentiful resources. Phase 3, levelling off, as resources become limiting.',
  caption: 'Population growth starts slowly, speeds up, then levels off as resources become limiting.',
}];
