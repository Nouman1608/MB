import { C, tx, rect, mk, finish, table } from '../aqa-gcse-business-helpers.mjs';
import { line } from '../shapes.mjs';
export const slug = 'aqa-gcse-business-8132-organisational-structures';
export const figures = [];
const add = mk(figures);

// 01 Tall against flat
{
  let b = '';
  const box = (cx, y, f = C.tealLight) => rect(cx - 20, y, 40, 26, f, C.tealDark, 2.5, 4);
  // tall tree 1-2-4-8 on the left (centres 55..405)
  const ys = [140, 205, 270, 335];
  const bottom = Array.from({ length: 8 }, (_, i) => 55 + i * 50);
  const pairs = (a) => a.reduce((o, v, i) => (i % 2 ? o : [...o, (v + a[i + 1]) / 2]), []);
  const l3 = pairs(bottom), l2 = pairs(l3), l1 = pairs(l2);
  const levels = [l1, l2, l3, bottom];
  let s = '';
  levels.forEach((lv, li) => {
    lv.forEach((cx, i) => {
      s += box(cx, ys[li]);
      if (li > 0) {
        const p = levels[li - 1][Math.floor(i / 2)];
        s += line(p, ys[li - 1] + 26, cx, ys[li], C.ink, 2);
      }
    });
  });
  b += tx(230, 118, 'Tall: many levels', { size: 20, weight: 700, anchor: 'middle' });
  b += s;
  // flat tree 1-8 on the right (centres 495..845)
  const fb = Array.from({ length: 8 }, (_, i) => 495 + i * 50);
  const top = (fb[0] + fb[7]) / 2;
  b += tx(670, 118, 'Flat: few levels', { size: 20, weight: 700, anchor: 'middle' });
  b += box(top, 140);
  fb.forEach((cx) => { b += box(cx, 205) + line(top, 166, cx, 205, C.ink, 2); });
  const cols = [{ w: 220, head: '' }, { w: 310, head: 'Tall' }, { w: 310, head: 'Flat' }];
  const rows = [['Chain of command', 'Long', 'Short'], ['Span of control', 'Narrow', 'Wide'], ['Decisions', 'Slow', 'Fast'], ['Management cost', 'High', 'Low'], ['Promotion steps', 'Many', 'Few']];
  const t = table(30, 395, cols, rows, { size: 16 });
  b += t.svg;
  const ty = 395 + t.h + 28;
  add('01-tall-flat',
    finish('Tall and flat structures', b, ty, 'Delayering removes management levels.', 'The chain of command gets shorter and spans of control get wider.'),
    'Two organisation charts. A tall structure has many levels, with each manager having a narrow span of control. A flat structure has few levels and a wide span of control. A table compares them: tall has a long chain of command, narrow span, slow decisions, high management cost and many promotion steps; flat has a short chain of command, wide span, fast decisions, low management cost and few promotion steps.',
    'Tall and flat structures drawn side by side and compared on chain of command, span of control, decisions, cost and promotion steps.',
    '## Tall and flat structures');
}
