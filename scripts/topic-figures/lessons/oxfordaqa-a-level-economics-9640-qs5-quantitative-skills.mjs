// QS5: rebasing two index series before comparing (lesson worked example 2).
import { C, svg, panel, t } from '../style.mjs';
import { rect, line, note } from '../shapes.mjs';

export const slug = 'oxfordaqa-a-level-economics-9640-qs5-quantitative-skills';
const W = 900;

function rebase() {
  const o = [];
  const base = 400, sc = 1.5;
  const bar = (x, v, label, sub, fill, edge) => {
    const h = v * sc;
    o.push(rect(x, base - h, 110, h, fill, edge, 3, 6));
    o.push(t(x + 55, base - h - 10, String(v), { size: 22, weight: 700, anchor: 'middle', fill: edge }));
    o.push(t(x + 55, base + 26, label, { size: 17, weight: 700, anchor: 'middle' }));
    o.push(t(x + 55, base + 46, sub, { size: 14, anchor: 'middle', fill: C.muted }));
  };
  // left: not comparable
  o.push(panel(30, 80, 410, 410, '#ffffff'));
  o.push(t(235, 116, 'Direct comparison (wrong)', { size: 20, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(t(235, 140, 'different base years', { size: 15, anchor: 'middle', fill: C.muted }));
  bar(75, 138, 'Country B 2024', '(2015 = 100)', C.cream, C.olive);
  bar(250, 112, 'Country C 2024', '(2020 = 100)', '#dfe9f6', C.blue);
  o.push(t(235, 470, 'suggests a 26-point gap', { size: 16, weight: 700, anchor: 'middle', fill: C.rust }));
  // right: rebased
  o.push(panel(460, 80, 410, 410, '#ffffff'));
  o.push(t(665, 116, 'Rebased to 2020 = 100', { size: 20, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(t(665, 140, 'B: 138 / 120 × 100 = 115', { size: 15, anchor: 'middle', fill: C.muted }));
  bar(505, 115, 'Country B 2024', '(2020 = 100)', C.cream, C.olive);
  bar(680, 112, 'Country C 2024', '(2020 = 100)', '#dfe9f6', C.blue);
  o.push(line(480, base - 150, 850, base - 150, C.muted, 2));
  o.push(t(850, base - 158, '100', { size: 14, anchor: 'end', fill: C.muted }));
  o.push(t(665, 470, 'B grew 15%, C grew 12% from 2020 to 2024', { size: 16, weight: 700, anchor: 'middle', fill: C.tealDark }));
  return svg(W, 520, 'Rebase before you compare index numbers', o.join('\n'));
}

export const figures = [
  { name: '01-rebase-index', after: '## 2. Comparing series with different base years', svg: rebase(),
    alt: 'Two sets of bars. On the left, Country B real GDP index 138 in 2024 with 2015 as base and Country C index 112 in 2024 with 2020 as base, which wrongly suggests a 26-point gap because the base years differ. On the right, Country B rebased to 2020 equals 100 is 138 divided by 120 times 100, which is 115, against 112 for Country C, so B grew 15 per cent and C grew 12 per cent from 2020 to 2024.',
    caption: 'Rebase one series so both share a base year: 115 against 112 means 15% against 12% growth.' },
];
