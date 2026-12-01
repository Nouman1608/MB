import { C, svg, panel, t, tl, line, rect, circ, poly, ray, dim, dash, box, make } from '../oxfordaqa-igcse-physics-helpers.mjs';
const { slug, figures, add } = make('oxfordaqa-igcse-physics-9203-moments-and-levers-oxfordaqa');
export { slug, figures };

// 01 lever
{
  const by = 312, px = 340, lx = 170, ex = 700;
  let a = rect(110, by - 8, 690, 16, '#d9c28a', C.ink, 2.5) + poly([[px - 26, by + 36], [px, by + 8], [px + 26, by + 36]], C.ink, 3, C.panel) + hatchLine(px - 50, by + 36, px + 50);
  a += t(px, by + 68, 'pivot', { size: 17, weight: 700, anchor: 'middle' });
  a += ray(lx, by - 150, lx, by - 10, C.rust, 6) + t(lx, by - 162, 'load', { size: 18, weight: 700, anchor: 'middle', fill: C.rust });
  a += ray(ex, by - 72, ex, by - 10, C.tealDark, 6) + t(ex, by - 84, 'effort', { size: 18, weight: 700, anchor: 'middle', fill: C.tealDark });
  a += dim(lx, by + 96, px, by + 96, '', { color: C.rust }) + t((lx + px) / 2, by + 126, 'load distance', { size: 17, weight: 700, anchor: 'middle', fill: C.rust });
  a += dim(px, by + 96, ex, by + 96, '', { color: C.tealDark }) + t((px + ex) / 2, by + 126, 'effort distance', { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark });
  a += dash(lx, by + 8, lx, by + 100, C.muted, 2) + dash(ex, by + 8, ex, by + 100, C.muted, 2);
  a += t(330, 150, 'anticlockwise moment', { size: 16, weight: 600, anchor: 'middle', fill: C.muted }) + t(620, 150, 'clockwise moment', { size: 16, weight: 600, anchor: 'middle', fill: C.muted });
  add('01-lever',
    svg(900, 610, 'A lever as a force multiplier', panel(20, 110, 860, 350) + a + box(20, 475, 860, 120, ['effort × effort distance = load × load distance', 'Effort further from the pivot than the load, so the effort is smaller than the load.', 'Force multiplication = load ÷ effort = effort distance ÷ load distance.'], { size: 17, lh: 32 })),
    'A bar balanced on a pivot. A large load acts downward close to the pivot on the left and a smaller effort acts downward far from the pivot on the right. The load distance and effort distance are marked, and the principle of moments gives effort times effort distance equals load times load distance.',
    'A small effort far from the pivot balances a larger load close to it; the price is that the effort moves further.',
    '## Levers as force multipliers');
}
function hatchLine(x1, y, x2) { let s = line(x1, y, x2, y, C.ink, 4); for (let x = x1 + 6; x < x2; x += 14) s += line(x, y + 2, x - 9, y + 13, C.ink, 1.5); return s; }
