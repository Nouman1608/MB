import { fig, C, T, card, arrow, flowRow, TOP } from './_igcse-ict-helpers.mjs';
export const slug = 'cambridge-igcse-ict-0417-types-of-computer';
export const figures = [fig({
  name: '01-portability-trade-off', after: '## The two named criteria',
  title: 'Portability up, expandability down',
  alt: 'Five computer types in a row: desktop, laptop, tablet, phablet, smartphone. Moving from desktop to smartphone computers become more portable, less expandable, with a smaller screen and more reliance on touch input and battery power.',
  caption: 'From desktop to smartphone: more portable, less expandable, smaller screen, more reliance on touch input and battery power.',
}, () => {
  const r = flowRow(TOP + 6, [
    { head: 'Desktop', body: '', fill: C.tealLight, edge: C.tealDark },
    { head: 'Laptop', body: '' },
    { head: 'Tablet', body: '' },
    { head: 'Phablet', body: '' },
    { head: 'Smartphone', body: '', fill: C.cream, edge: C.olive },
  ], { gap: 30, h: 70, size: 17, headSize: 19 });
  let s = r.svg;
  const y = r.h + 36;
  s += arrow(40, y, 860, y, { w: 4 });
  s += T(450, y + 36, 'More portable', { size: 20, weight: 700, anchor: 'middle', fill: C.tealDark });
  s += T(450, y + 64, 'Less expandable · smaller screen', { size: 18, anchor: 'middle' });
  s += T(450, y + 90, 'More reliance on touch input and battery power', { size: 18, anchor: 'middle' });
  return { svg: s, h: y + 100 };
})];
