// Cambridge IGCSE Biology 0610 6.1 / 16.x: inheritance of sex (XX female, XY male).
import { C, svg, t, box, arr, SLUG } from '../cambridge-igcse-biology-helpers.mjs';
export const slug = SLUG + 'chromosomes-genes-and-proteins';
export const facts = ['xx', 'xy', '1 female : 1 male'];

function body() {
  let s = '';
  const x0 = 250, y0 = 250, cw = 150, ch = 90;
  // parents
  s += box(60, 120, 270, 70, C.tealLight) + t(195, 150, 'Female parent: XX', { size: 22, weight: 700, anchor: 'middle' }) + t(195, 178, 'all eggs carry X', { size: 18, anchor: 'middle' });
  s += box(630, 120, 290, 70, C.cream) + t(775, 150, 'Male parent: XY', { size: 22, weight: 700, anchor: 'middle' }) + t(775, 178, 'half of sperm carry X, half carry Y', { size: 18, anchor: 'middle' });
  // grid: columns = egg X, X ; rows = sperm X, Y
  s += t(x0 + cw, y0 - 40, 'Eggs (from the female)', { size: 19, weight: 700, anchor: 'middle', fill: C.tealDark });
  ['X', 'X'].forEach((g, i) => { s += t(x0 + i * cw + cw / 2, y0 - 10, g, { size: 26, weight: 700, anchor: 'middle' }); });
  s += t(x0 - 100, y0 + ch - 14, 'Sperm', { size: 19, weight: 700, anchor: 'middle', fill: C.tealDark }) + t(x0 - 100, y0 + ch + 8, '(from the male)', { size: 17, anchor: 'middle', fill: C.tealDark });
  ['X', 'Y'].forEach((g, j) => { s += t(x0 - 24, y0 + j * ch + ch / 2 + 9, g, { size: 26, weight: 700, anchor: 'middle' }); });
  const cell = [['XX', 'XX'], ['XY', 'XY']];
  cell.forEach((row, j) => row.forEach((g, i) => {
    s += box(x0 + i * cw, y0 + j * ch, cw, ch, j === 0 ? C.tealLight : C.cream, C.ink, 0, 2.5) + t(x0 + i * cw + cw / 2, y0 + j * ch + ch / 2 + 10, g, { size: 30, weight: 700, anchor: 'middle' });
    s += t(x0 + i * cw + cw / 2, y0 + j * ch + ch / 2 + 36, j === 0 ? 'female' : 'male', { size: 16, anchor: 'middle', fill: C.muted });
  }));
  s += box(x0 + 330, y0 + 14, 330, 150, '#fff');
  s += t(x0 + 350, y0 + 52, '1 female : 1 male', { size: 24, weight: 700 });
  s += t(x0 + 350, y0 + 88, 'Chance of a boy = 1/2', { size: 20 });
  s += t(x0 + 350, y0 + 116, 'for every child', { size: 20 });
  s += t(x0 + 350, y0 + 146, 'The sperm decides the sex', { size: 18, fill: C.muted });
  return s;
}
export const figures = [{
  name: '01-sex-inheritance', after: '## Inheritance of sex (Core)',
  svg: svg(960, 500, 'Inheritance of sex', body()),
  alt: 'A genetic diagram for the inheritance of sex. The female parent is XX and all eggs carry X. The male parent is XY and half of the sperm carry X and half carry Y. The grid of offspring shows XX, XX, XY and XY, giving 1 female to 1 male. The chance of a boy is 1 in 2 for every child, and the sperm decides the sex.',
  caption: 'Females are XX and males are XY, so each child has a 1 in 2 chance of being a boy.',
}];
