import { C, svg, T, lbox, box, arrow, elbow, plainline, diamond, proc, pill } from '../oxfordaqa-igcse-cs-helpers.mjs';

export const slug = 'oxfordaqa-igcse-computer-science-9210-searching-algorithms';
export const figures = [];

// 01 Iterative binary search as a flowchart (sorted list needed)
{
  let b = '';
  const cx = 330;
  b += proc(cx, 150, 400, 70, ['low ← 0', 'high ← LEN(data) - 1,  found ← False'], { size: 17, fill: C.cream, edge: C.olive });
  b += arrow(cx, 185, cx, 220, { w: 3.5 });
  b += diamond(cx, 275, 320, 100, ['low ≤ high', 'AND NOT found ?']);
  b += arrow(cx, 325, cx, 365, { w: 3.5 }) + T(cx + 14, 352, 'Yes', { size: 16, weight: 700, fill: C.tealDark });
  b += proc(cx, 392, 300, 50, ['mid ← (low + high) DIV 2']);
  b += arrow(cx, 417, cx, 462, { w: 3.5 });
  b += diamond(cx, 515, 340, 100, ['Compare data[mid]', 'with the target']);
  // No exit of the loop test
  b += arrow(490, 275, 600, 275, { w: 3.5 }) + T(545, 262, 'No', { size: 16, weight: 700, fill: C.rust, anchor: 'middle' });
  b += pill(735, 275, 250, 70, ['Loop ends: item found,', 'or range empty (absent)'], { size: 15 });
  // three outcomes
  const oy = 650, bw = 170, bh = 56;
  const left = 135, mid = 330, right = 525;
  b += elbow([[160, 515], [left, 515], [left, oy - bh / 2 - 4]], { w: 3.5 });
  b += T(120, 505, 'data[mid] < target', { size: 15, weight: 700, anchor: 'middle' });
  b += arrow(cx, 565, cx, oy - bh / 2 - 4, { w: 3.5 });
  b += T(cx + 8, 592, 'data[mid] > target', { size: 15, weight: 700 });
  b += elbow([[500, 515], [right, 515], [right, oy - bh / 2 - 4]], { w: 3.5 });
  b += T(537, 600, 'data[mid] = target', { size: 15, weight: 700 });
  b += proc(left, oy, bw, bh, ['low ← mid + 1', 'discard the lower half'], { size: 14 });
  b += proc(mid, oy, bw, bh, ['high ← mid - 1', 'discard the upper half'], { size: 14 });
  b += proc(right, oy, bw, bh, ['found ← True', 'stop'], { size: 14, fill: C.cream, edge: C.olive });
  // loop back: collector under the three boxes, up the left side into the loop test
  b += plainline(left, oy + bh / 2, left, 705, C.ink, 3) + plainline(mid, oy + bh / 2, mid, 705, C.ink, 3) + plainline(right, oy + bh / 2, right, 705, C.ink, 3);
  b += plainline(left, 705, right, 705, C.ink, 3);
  b += plainline(left, 705, 30, 705, C.ink, 3) + plainline(30, 705, 30, 275, C.ink, 3);
  b += arrow(30, 275, 166, 275, { w: 3.5 });
  b += T(450, 735, 'Repeat until the item is found or low becomes greater than high.', { size: 16, anchor: 'middle', fill: C.muted });
  // notes panel
  b += lbox(640, 380, 230, 150, [
    ['Needs a sorted list', { weight: 700 }],
    ['Each pass throws away', { fill: C.muted, size: 15 }],
    ['the half that cannot', { fill: C.muted, size: 15 }],
    ['hold the target.', { fill: C.muted, size: 15 }],
  ], { size: 17, lh: 26, fill: '#ffffff' });
  figures.push({
    name: '01-binary-search-flow',
    svg: svg(900, 764, 'Binary search (iterative)', b),
    alt: 'Flowchart of an iterative binary search on a sorted list. Set low to 0, high to LEN(data) minus 1 and found to False. While low is at most high and not found, set mid to (low plus high) DIV 2 and compare data[mid] with the target. If data[mid] is less than the target, set low to mid plus 1. If it is greater, set high to mid minus 1. If it equals the target, set found to True and stop. The loop ends when the item is found or the range is empty, meaning the item is absent.',
    caption: 'Each pass compares the middle item with the target and discards the half that cannot contain it.',
    after: '## Binary search',
  });
}
