import { C, svg, T, lbox, box, arrow, elbow, plainline, diamond, proc, pill } from '../oxfordaqa-igcse-cs-helpers.mjs';

export const slug = 'oxfordaqa-igcse-computer-science-9210-sorting-algorithms';
export const figures = [];

// 01 Bubble sort passes as a flowchart (no data values)
{
  let b = '';
  const cx = 360;
  b += proc(cx, 140, 300, 50, ['Start a pass at the first item']);
  b += arrow(cx, 165, cx, 198, { w: 3.5 });
  b += proc(cx, 222, 300, 50, ['Compare an adjacent pair']);
  b += arrow(cx, 247, cx, 276, { w: 3.5 });
  b += diamond(cx, 322, 260, 90, ['Pair in the', 'wrong order?']);
  b += arrow(cx + 130, 322, 545, 322, { w: 3.5 }) + T(cx + 138, 310, 'Yes', { size: 16, weight: 700, fill: C.tealDark });
  b += proc(665, 322, 230, 62, ['Swap the pair', 'and note a swap was made'], { size: 15, fill: C.cream, edge: C.olive });
  b += arrow(cx, 367, cx, 412, { w: 3.5 }) + T(cx + 12, 396, 'No', { size: 16, weight: 700, fill: C.rust });
  b += elbow([[665, 353], [665, 458], [cx + 130, 458]], { w: 3.5 });
  b += diamond(cx, 458, 260, 90, ['More pairs in', 'this pass?']);
  b += arrow(cx, 503, cx, 548, { w: 3.5 }) + T(cx + 12, 532, 'No', { size: 16, weight: 700, fill: C.rust });
  b += diamond(cx, 594, 280, 90, ['Any swaps made', 'in this pass?']);
  b += arrow(cx, 639, cx, 684, { w: 3.5 }) + T(cx + 12, 668, 'No', { size: 16, weight: 700, fill: C.rust });
  b += pill(cx, 710, 300, 48, ['List is sorted: stop'], { size: 17 });
  // More pairs: Yes loops back to compare
  b += elbow([[cx - 130, 458], [110, 458], [110, 222], [cx - 150, 222]], { w: 3.5 });
  b += T(118, 446, 'Yes', { size: 16, weight: 700, fill: C.tealDark });
  // Any swaps: Yes loops back to start a pass
  b += elbow([[cx - 140, 594], [50, 594], [50, 140], [cx - 150, 140]], { w: 3.5 });
  b += T(58, 582, 'Yes', { size: 16, weight: 700, fill: C.tealDark });
  b += lbox(560, 520, 310, 150, [
    ['Repeat passes until a', { weight: 700 }], ['whole pass makes no swaps.', { weight: 700 }],
    ['After each pass the largest', { fill: C.muted, size: 15 }], ['unplaced item has bubbled', { fill: C.muted, size: 15 }], ['to the end.', { fill: C.muted, size: 15 }],
  ], { size: 17, lh: 27 });
  figures.push({
    name: '01-bubble-sort-passes',
    svg: svg(900, 744, 'Bubble sort: passes until no swaps', b),
    alt: 'Flowchart of a bubble sort. Start a pass at the first item and compare an adjacent pair. If the pair is in the wrong order, swap it and note that a swap was made. If more pairs remain in the pass, compare the next pair. When the pass ends, if any swaps were made, start another pass. If no swaps were made, the list is sorted and the sort stops. After each pass the largest unplaced item has bubbled to the end.',
    caption: 'Bubble sort compares adjacent pairs and repeats passes until a whole pass makes no swaps.',
    after: '## Bubble sort',
  });
}

// 02 Comparisons for a list in reverse order: bubble sort against merge sort
{
  const data = [[100, 9900, 356], [1000, 999000, 5044]];
  const fmt = (n) => n.toLocaleString('en-GB');
  const x0 = 220, W = 520;
  const len = (v) => (Math.log10(v) / 6) * W;
  let b = '';
  b += T(450, 112, 'Comparisons needed to sort a list that starts in reverse order', { size: 18, weight: 700, anchor: 'middle' });
  b += `<rect x="260" y="132" width="22" height="22" rx="4" fill="${C.rust}"/>` + T(290, 150, 'Bubble sort (with a swap flag)', { size: 16 });
  b += `<rect x="580" y="132" width="22" height="22" rx="4" fill="${C.tealDark}"/>` + T(610, 150, 'Merge sort', { size: 16 });
  data.forEach(([n, bub, mer], i) => {
    const y = 190 + i * 112;
    b += box(30, y - 12, 840, 100, { fill: '#ffffff' });
    b += T(x0 - 20, y + 42, `${fmt(n)} items`, { size: 19, weight: 700, anchor: 'end' });
    b += `<rect x="${x0}" y="${y}" width="${len(bub)}" height="30" rx="5" fill="${C.rust}"/>` + T(x0 + len(bub) + 10, y + 22, fmt(bub), { size: 17, weight: 700 });
    b += `<rect x="${x0}" y="${y + 40}" width="${len(mer)}" height="30" rx="5" fill="${C.tealDark}"/>` + T(x0 + len(mer) + 10, y + 62, fmt(mer), { size: 17, weight: 700 });
  });
  b += T(450, 438, 'Bar lengths use a log scale so that both list sizes fit.', { size: 15, anchor: 'middle', fill: C.muted });
  b += lbox(30, 460, 840, 100, [
    ['Merge sort needs far fewer comparisons on long lists.', { weight: 700 }],
    ['Bubble sort is simple and needs almost no extra storage; merge sort needs extra lists.', { fill: C.muted }],
  ], { size: 17 });
  figures.push({
    name: '02-bubble-v-merge-comparisons',
    svg: svg(900, 590, 'Bubble sort against merge sort', b),
    alt: 'Bar chart on a log scale of comparisons needed to sort a list that starts in reverse order. For 100 items bubble sort with a swap flag needs 9,900 comparisons and merge sort needs 356. For 1,000 items bubble sort needs 999,000 and merge sort needs 5,044. Merge sort needs far fewer comparisons on long lists but uses extra memory for sub-lists.',
    caption: 'On long lists merge sort needs far fewer comparisons than bubble sort.',
    after: '## Comparing bubble sort and merge sort',
  });
}
