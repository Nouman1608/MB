import { fig, C, T, card, arrow, TOP } from './_igcse-ict-helpers.mjs';
export const slug = 'cambridge-igcse-ict-0417-use-stylesheets';
export const figures = [fig({
  name: '01-hierarchy', after: '## The hierarchy',
  title: 'Which style wins: the hierarchy',
  alt: 'Three levels in order of priority. 1 Inline style: highest. 2 Attached stylesheets: the later link wins over an earlier one for the same selector. 3 Non-conflicting properties from every source combine. An arrow on the left points down from highest priority across the first two levels.',
  caption: 'The CSS hierarchy: inline style first, then the later attached stylesheet, with non-conflicting properties combined.',
}, () => {
  let s = '';
  const x = 150, w = 700, h = 92, gap = 26;
  const items = [
    ['1  Inline style', 'Highest priority', C.tealLight, C.tealDark],
    ['2  Attached stylesheets', 'The later link wins over an earlier one for the same selector', C.cream, C.olive],
    ['3  Non-conflicting properties', 'Those from every source combine', C.sand, C.olive],
  ];
  let y = TOP + 6;
  const y0 = y;
  items.forEach(([a, b, f, e], i) => {
    s += card(x, y, w, a, b, { h, size: 18, headSize: 20, fill: f, edge: e, align: 'center' }).svg;
    y += h + gap;
  });
  const yEnd = y - gap;
  const yArr = y0 + 2 * h; s += arrow(70, y0 + 6, 70, yArr - 6, { w: 4 });
  s += T(70, y0 - 2, 'Higher', { size: 16, weight: 700, anchor: 'middle', fill: C.tealDark });
  s += T(70, yArr + 24, 'Lower', { size: 16, weight: 700, anchor: 'middle', fill: C.muted });
  return { svg: s, h: yEnd + 40 };
})];
