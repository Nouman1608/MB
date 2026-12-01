import { C, svg, T, lbox, box } from '../oxfordaqa-igcse-cs-helpers.mjs';

export const slug = 'oxfordaqa-igcse-computer-science-9210-efficiency-of-algorithms';
export const figures = [];

// 01 Linear search against binary search (value not in a sorted list)
{
  const sizes = [10, 100, 1000, 1000000];
  // binary search maximum comparisons = floor(log2(n)) + 1  -> 4, 7, 10, 20
  const binMax = sizes.map((n) => Math.floor(Math.log2(n)) + 1);
  if (binMax.join() !== '4,7,10,20') throw new Error('binary max ' + binMax);
  const fmt = (n) => n.toLocaleString('en-GB');
  const x0 = 200, W = 520; // bar start, max length for 1,000,000 (log scale)
  const len = (v) => Math.max(10, (Math.log10(v) / 6) * W);
  let b = '';
  b += T(450, 112, 'Searching a sorted list for a value that is not in it', { size: 18, weight: 700, anchor: 'middle' });
  // legend
  b += `<rect x="260" y="130" width="22" height="22" rx="4" fill="${C.rust}"/>` + T(290, 148, 'Linear search', { size: 17 });
  b += `<rect x="450" y="130" width="22" height="22" rx="4" fill="${C.tealDark}"/>` + T(480, 148, 'Binary search (at most)', { size: 17 });
  sizes.forEach((n, i) => {
    const y = 180 + i * 96;
    b += box(30, y - 12, 840, 86, { fill: '#ffffff' });
    b += T(x0 - 20, y + 36, `${fmt(n)} items`, { size: 19, weight: 700, anchor: 'end' });
    b += `<rect x="${x0}" y="${y}" width="${len(n)}" height="26" rx="5" fill="${C.rust}"/>` + T(x0 + len(n) + 10, y + 20, fmt(n), { size: 17, weight: 700 });
    b += `<rect x="${x0}" y="${y + 34}" width="${len(binMax[i])}" height="26" rx="5" fill="${C.tealDark}"/>` + T(x0 + len(binMax[i]) + 10, y + 54, String(binMax[i]), { size: 17, weight: 700 });
  });
  b += T(450, 588, 'Bar lengths use a log scale so that all four sizes fit.', { size: 15, anchor: 'middle', fill: C.muted });
  b += lbox(30, 608, 840, 84, [
    ['Binary search halves the sorted list each time, so the gap grows with the size of the list.', { weight: 700 }],
    ['It only works if the list is sorted. Efficiency matters most for large amounts of data.', { fill: C.muted }],
  ], { size: 17 });
  figures.push({
    name: '01-linear-v-binary-steps',
    svg: svg(900, 722, 'Linear search against binary search', b),
    alt: 'Bar chart on a log scale of comparisons needed to show a value is not in a sorted list. With 10 items linear search needs 10 and binary search at most 4. With 100 items, 100 and 7. With 1,000 items, 1,000 and 10. With 1,000,000 items, 1,000,000 and 20. Binary search halves the list each time but needs a sorted list.',
    caption: 'The gap between the two searches is small for small lists and huge for large lists.',
    after: '## Efficiency depends on the data size',
  });
}
