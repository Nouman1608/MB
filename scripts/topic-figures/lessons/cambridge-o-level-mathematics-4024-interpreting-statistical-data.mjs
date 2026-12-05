// Cambridge O Level Mathematics 4024 9.8 Interpreting statistical data: counts versus proportions, Town X and Town Y (notes table).
import { assert, C, svg, panel, t, rect, W, fig, near } from './_o-maths-helpers.mjs';
export const slug = 'cambridge-o-level-mathematics-4024-interpreting-statistical-data';
export const notesAfter = '## Counts versus proportions';
export const needles = ['120', '400', '90', '200'];

const towns = [['Town X', 120, 400, C.tealLight], ['Town Y', 90, 200, C.cream]];
const pct = towns.map(([, y, tot]) => (y / tot) * 100);
assert.deepEqual(pct, [30, 45]);
const o = [];
// left chart: counts of "yes" (0 to 140), right chart: proportion (0 to 50%)
const chart = (x0, title, vals, max, unit, labels) => {
  const w = 300, h = 260, y0 = 440;
  o.push(t(x0 + w / 2, 160, title, { size: 21, weight: 700, anchor: 'middle' }));
  o.push(`<line x1="${x0}" y1="${y0}" x2="${x0 + w}" y2="${y0}" stroke="${C.ink}" stroke-width="2.5"/><line x1="${x0}" y1="${y0}" x2="${x0}" y2="${y0 - h}" stroke="${C.ink}" stroke-width="2.5"/>`);
  vals.forEach((v, i) => {
    const bh = (v / max) * h, bx = x0 + 40 + i * 130;
    o.push(rect(bx, y0 - bh, 90, bh, towns[i][3], C.ink, 2.5));
    o.push(t(bx + 45, y0 - bh - 12, labels[i], { size: 22, weight: 700, anchor: 'middle' }));
    o.push(t(bx + 45, y0 + 32, towns[i][0], { size: 19, weight: 700, anchor: 'middle' }));
  });
  o.push(t(x0 + w / 2, y0 + 70, unit, { size: 16, anchor: 'middle', fill: C.muted }));
};
chart(70, '"Yes" answers (counts)', [120, 90], 140, 'Town X has more yes answers', ['120', '90']);
chart(500, 'Proportion saying yes', pct, 50, 'Town Y has the greater proportion', ['30%', '45%']);
o.push(panel(70, 560, 760, 110));
o.push(t(90, 598, 'Town X: 120 out of 400 = 30%.   Town Y: 90 out of 200 = 45%.', { size: 20, weight: 700 }));
o.push(t(90, 640, 'When the totals differ, compare percentages, not counts.', { size: 19 }));
export const figures = [fig('01-counts-v-proportions', '## Interpreting statistical diagrams',
  svg(W, 700, 'Counts versus proportions', o.join('\n'), 'Town X has more "yes" answers, but Town Y has the greater proportion'),
  'Two bar charts. On the left, yes answers: Town X 120 and Town Y 90. On the right, the proportion saying yes: Town X 30 percent and Town Y 45 percent, because 120 of 400 is 30 percent and 90 of 200 is 45 percent.',
  'Town X has more "yes" answers (120 against 90), but Town Y has the greater proportion (45% against 30%), because the totals are 400 and 200.')];
