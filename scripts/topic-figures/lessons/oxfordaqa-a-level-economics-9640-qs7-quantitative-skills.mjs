// QS7: building a price index from inflation rates, then deflating (lesson worked example 2).
import { C, svg, t } from '../style.mjs';
import { rect, note } from '../shapes.mjs';

export const slug = 'oxfordaqa-a-level-economics-9640-qs7-quantitative-skills';
const W = 900;

function chain() {
  const o = [];
  const base = 380, sc = 2.2, x0 = 70, bw = 110, gap = 40;
  const data = [['Year 1', 100.0, ''], ['Year 2', 102.0, '+2.0%'], ['Year 3', 107.61, '+5.5%'], ['Year 4', 116.22, '+8.0%'], ['Year 5', 120.29, '+3.5%']];
  o.push(t(60, 108, 'Price index (year 1 = 100), built by multiplying growth factors', { size: 18, weight: 700 }));
  data.forEach(([yr, v, inf], i) => {
    const x = x0 + i * (bw + gap), h = v * sc * 0.75;
    o.push(rect(x, base - h, bw, h, i === 4 ? C.tealLight : C.cream, i === 4 ? C.tealDark : C.olive, 3, 6));
    o.push(t(x + bw / 2, base - h - 10, v.toFixed(2), { size: 20, weight: 700, anchor: 'middle' }));
    o.push(t(x + bw / 2, base + 26, yr, { size: 17, weight: 700, anchor: 'middle' }));
    if (inf) o.push(t(x + bw / 2, base - h / 2 + 6, `× ${(1 + parseFloat(inf) / 100).toFixed(3)}`, { size: 17, weight: 700, anchor: 'middle', fill: C.olive }));
    if (inf) o.push(t(x + bw / 2, base + 46, `inflation ${inf.slice(1)}`, { size: 14, anchor: 'middle', fill: C.muted }));
  });
  const n = note(60, 450, 780, [
    'A state pension rises from 900 a month in year 1 to 1,050 in year 5.',
    'Real pension in year 1 prices = 1,050 / 120.29 × 100 = 872.9.',
    ['Money rise 16.7%, but real change = (872.9 − 900) / 900 = −3.0%.', { fill: C.rust, weight: 700 }],
  ], { head: false });
  o.push(n.svg);
  return svg(W, 450 + n.height + 40, 'From inflation rates to a price index, then to real terms', o.join('\n'));
}

export const figures = [
  { name: '01-index-from-inflation', after: '## Worked example 2: building a price index from inflation rates', svg: chain(),
    alt: 'Bar chart of a price index with year 1 equal to 100, built by multiplying growth factors: year 2 is 102.00 after 2.0 per cent inflation, year 3 is 107.61 after 5.5 per cent, year 4 is 116.22 after 8.0 per cent and year 5 is 120.29 after 3.5 per cent. A note shows a pension rising from 900 to 1,050 is 872.9 in year 1 prices, a real fall of 3.0 per cent although the money rise is 16.7 per cent.',
    caption: 'Multiply the growth factors to build the index, then divide by it to get real values.' },
];
