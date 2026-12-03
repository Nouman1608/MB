import { svg, panel } from '../style.mjs';
import { C, W, T, wrap, card, arrow } from './_cambridge-a-ict-helpers.mjs';

export const slug = 'cambridge-a-level-ict-9626-prototyping';

const bx = (x, y, w, h, label, { fill = C.tealLight, edge = C.tealDark, dashed = false } = {}) => card(x, y, w, '', label, { h, align: 'center', size: 15, fill, edge, dashed }).svg;
function frame(px, py, title, why) {
  let s = panel(px, py, 420, 250);
  s += T(px + 20, py + 36, title, { size: 22, weight: 700 });
  wrap('Needed when: ' + why, 380, 15).forEach((l, i) => { s += T(px + 20, py + 62 + i * 20, l, { size: 15, fill: C.muted }); });
  return s;
}
let b = '';
// Evolutionary
{
  const px = 20, py = 112, dy = py + 118;
  b += frame(px, py, 'Evolutionary', 'Requirements are unclear or changing');
  b += bx(px + 20, dy, 110, 46, 'Build') + bx(px + 155, dy, 110, 46, 'Test with users') + bx(px + 290, dy, 110, 46, 'Improve');
  b += arrow(px + 132, dy + 23, px + 153, dy + 23, { w: 3 }) + arrow(px + 267, dy + 23, px + 288, dy + 23, { w: 3 });
  b += `<path d="M${px + 345} ${dy + 48} V${dy + 70} H${px + 75} V${dy + 50}" fill="none" stroke="${C.ink}" stroke-width="3" stroke-linejoin="round" marker-end="url(#ah)"/>`;
  b += T(px + 20, dy + 100, 'Repeated again and again; the final version', { size: 15 }) + T(px + 20, dy + 120, 'becomes the real system.', { size: 15 });
}
// Incremental
{
  const px = 460, py = 112, dy = py + 106;
  b += frame(px, py, 'Incremental', 'A large system can be split into parts');
  ['Component A', 'Component B', 'Component C'].forEach((n, i) => {
    b += bx(px + 20 + i * 135, dy, 120, 44, n);
    b += arrow(px + 80 + i * 135, dy + 46, px + 80 + i * 135, dy + 76, { w: 3 });
  });
  b += bx(px + 20, dy + 78, 390, 46, 'Combined into the whole system', { fill: C.cream, edge: C.olive });
}
// Throwaway
{
  const px = 20, py = 382, dy = py + 112;
  b += frame(px, py, 'Throwaway', 'Requirements are poorly understood; mistakes are costly');
  b += bx(px + 20, dy, 150, 46, 'Prototype');
  b += arrow(px + 172, dy + 23, px + 228, dy + 23, { w: 3 });
  b += bx(px + 230, dy, 170, 46, 'Discarded', { fill: C.panel, edge: C.rust, dashed: true });
  b += T(px + 20, dy + 82, 'The real system is then built afresh.', { size: 15 });
}
// Rapid
{
  const px = 460, py = 382, dy = py + 100;
  b += frame(px, py, 'Rapid', 'Fast feedback is needed');
  b += bx(px + 20, dy + 12, 190, 62, 'Built as quickly as possible with fast tools');
  b += arrow(px + 212, dy + 30, px + 268, dy + 8, { w: 3 }) + arrow(px + 212, dy + 56, px + 268, dy + 78, { w: 3 });
  b += bx(px + 270, dy - 14, 130, 44, 'May be discarded', { fill: C.panel, edge: C.rust, dashed: true });
  b += bx(px + 270, dy + 56, 130, 44, 'May be developed', { fill: C.cream, edge: C.olive });
}

export const figures = [{
  name: '01-four-prototype-types',
  after: '## The four types',
  svg: svg(W, 660, 'The four types of prototype', b),
  alt: 'Four panels. Evolutionary: build, test with users, improve, repeated again and again until the final version becomes the real system; needed when requirements are unclear or changing. Incremental: separate prototypes for components A, B and C are combined into the whole system; needed when a large system can be split into parts. Throwaway: a prototype to find out what is needed is discarded and the real system is built afresh; needed when requirements are poorly understood and mistakes are costly. Rapid: built as quickly as possible with fast tools, then may be discarded or developed; needed when fast feedback is needed.',
  caption: 'The four prototype types: evolutionary improves one prototype until it is the system; incremental combines component prototypes; throwaway is discarded; rapid is built as fast as possible.',
}];
