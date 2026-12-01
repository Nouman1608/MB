import { C, svg, tx, rect, takeaway, takeH, mk, arrow } from '../oxfordaqa-igcse-business-helpers.mjs';
export const slug = 'oxfordaqa-igcse-business-9225-organisational-structures';
export const figures = [];
const add = mk(figures);

// 01 Time for a message: tall (5 levels) against flat (3 levels)
{
  const col = (cx, n, head, sub, total, edge, fill) => {
    let s = tx(cx, 112, head, { size: 22, weight: 700, anchor: 'middle' }) + tx(cx, 138, sub, { size: 16, anchor: 'middle', fill: C.muted });
    const bw = 200, bh = 44, gap = 40;
    for (let i = 0; i < n; i++) {
      const y = 160 + i * (bh + gap);
      s += rect(cx - bw / 2, y, bw, bh, fill, edge, 10, 2.5) + tx(cx, y + 29, i === 0 ? 'Level 1: director' : `Level ${i + 1}`, { size: 18, weight: 700, anchor: 'middle' });
      if (i < n - 1) s += arrow(cx, y + bh + 2, cx, y + bh + gap - 4, { w: 3 }) + tx(cx + 14, y + bh + gap / 2 + 6, '1 day', { size: 16, fill: C.muted });
    }
    const yEnd = 160 + n * (bh + gap) - gap + 22;
    return { s, yEnd };
  };
  const tall = col(235, 5, 'Tall structure', 'many levels, narrow spans', 4, C.rust, '#f6e6da');
  const flat = col(665, 3, 'Flat structure', 'few levels, wide spans', 2, C.tealDark, C.tealLight);
  let b = tall.s + flat.s;
  b += rect(115, tall.yEnd + 6, 240, 56, '#ffffff', C.rust, 28, 2.5) + tx(235, tall.yEnd + 42, '4 days to reach level 5', { size: 19, weight: 700, anchor: 'middle', fill: C.rust });
  b += rect(545, flat.yEnd + 6, 240, 56, '#ffffff', C.tealDark, 28, 2.5) + tx(665, flat.yEnd + 42, '2 days to reach level 3', { size: 19, weight: 700, anchor: 'middle', fill: C.tealDark });
  const ty = tall.yEnd + 86, tk = 'More levels mean more delays and more chance that a message is changed on the way.';
  b += takeaway(ty, 'Flat structures send messages faster and more directly.', tk);
  add('01-message-time-tall-vs-flat',
    svg(900, ty + takeH(tk) + 26, 'How structure affects communication', b),
    'A message from the director takes one day to pass between levels. In a tall structure with 5 levels it takes 4 days to reach the bottom. In a flat structure with 3 levels it takes 2 days.',
    'Each extra level adds a day, so tall structures communicate more slowly than flat ones.',
    '## How structure affects communication');
}
