// Cambridge IGCSE Biology 0610 2.2: the magnification formula in three forms.
import { C, svg, t, box, SLUG } from '../cambridge-igcse-biology-helpers.mjs';
export const slug = SLUG + 'size-of-specimens';
export const facts = ['magnification', 'image size', 'actual size'];

function body() {
  let s = '';
  // formula triangle: I on top, A and M below
  s += `<path d="M230,150 L400,440 L60,440 Z" fill="${C.tealLight}" stroke="${C.ink}" stroke-width="3" stroke-linejoin="round"/>`;
  s += `<line x1="122" y1="332" x2="338" y2="332" stroke="${C.ink}" stroke-width="3"/><line x1="230" y1="332" x2="230" y2="440" stroke="${C.ink}" stroke-width="3"/>`;
  s += t(230, 290, 'I', { size: 54, weight: 700, anchor: 'middle' });
  s += t(145, 408, 'A', { size: 54, weight: 700, anchor: 'middle' });
  s += t(315, 408, 'M', { size: 54, weight: 700, anchor: 'middle' });
  s += t(230, 480, 'Cover what you want to find', { size: 18, anchor: 'middle', fill: C.muted });
  // key
  s += t(60, 540, 'I = image size;  A = actual size;  M = magnification', { size: 18, weight: 600 });
  // three forms
  const rows = [['Magnification', 'M = I ÷ A', 'image ÷ actual'], ['Actual size', 'A = I ÷ M', 'image ÷ magnification'], ['Image size', 'I = M × A', 'magnification × actual']];
  rows.forEach(([nm, f, w], i) => {
    const y = 160 + i * 120;
    s += box(500, y, 460, 100, '#fff');
    s += t(522, y + 36, 'Find ' + nm.toLowerCase(), { size: 20, weight: 700, fill: C.tealDark });
    s += t(522, y + 76, f, { size: 32, weight: 700 }) + t(700, y + 74, w, { size: 18, fill: C.muted });
  });
  return s;
}
export const figures = [{
  name: '01-formula', after: '## The formula and its three forms',
  svg: svg(1000, 580, 'Magnification, image size and actual size', body(), 'magnification = image size ÷ actual size'),
  alt: 'A formula triangle with I (image size) at the top and A (actual size) and M (magnification) below. To find magnification, use image divided by actual size. To find actual size, use image divided by magnification. To find image size, use magnification multiplied by actual size.',
  caption: 'Magnification = image size ÷ actual size; rearrange it to find actual size or image size.',
}];
