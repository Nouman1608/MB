// OCR GCSE Maths J560 8.03 Angles: alternate, corresponding and co-interior angles between parallel lines.
import { C, t, ln, make, sector, box } from '../ocr-gcse-maths-j560-helpers.mjs';
export const slug = 'ocr-gcse-mathematics-j560-angles';
const TH = 60; // transversal angle drawn (degrees, illustrative; no value is printed)
const yU = 235, yL = 365;
const run = (yL - yU) / Math.tan((TH * Math.PI) / 180);
function panel3(px, pw, head, sub, kind) {
  const o = [];
  const cx = px + pw / 2 - run / 2; // lower intersection x
  const P2 = [cx, yL], P1 = [cx + run, yU];
  const d = [Math.cos((TH * Math.PI) / 180), -Math.sin((TH * Math.PI) / 180)];
  o.push(`<rect x="${px}" y="120" width="${pw}" height="340" rx="14" fill="#ffffff" stroke="${C.panelEdge}" stroke-width="2.5"/>`);
  o.push(t(px + pw / 2, 156, head, { size: 21, weight: 700, anchor: 'middle', fill: C.tealDark }));
  for (const y of [yU, yL]) {
    o.push(ln(px + 22, y, px + pw - 22, y, C.ink, 3));
    const ax = px + 40;
    o.push(`<path d="M${ax},${y - 9} L${ax + 12},${y} L${ax},${y + 9}" fill="none" stroke="${C.ink}" stroke-width="3"/>`);
  }
  o.push(ln(P2[0] - 40 * d[0], P2[1] - 40 * d[1], P1[0] + 55 * d[0], P1[1] + 55 * d[1], C.rust, 3.5));
  const R = 44;
  if (kind === 'alt') { o.push(sector(P1[0], P1[1], R, 180, 240, C.mustard), sector(P2[0], P2[1], R, 0, 60, C.mustard)); }
  if (kind === 'cor') { o.push(sector(P1[0], P1[1], R, 0, TH, C.mustard), sector(P2[0], P2[1], R, 0, TH, C.mustard)); }
  if (kind === 'co') { o.push(sector(P1[0], P1[1], R, 240, 360, C.mustard), sector(P2[0], P2[1], R, 0, 60, C.teal)); }
  o.push(t(px + pw / 2, 440, sub, { size: 20, weight: 700, anchor: 'middle' }));
  return o.join('');
}
const o = [];
o.push(panel3(30, 270, 'Alternate (Z shape)', 'equal', 'alt'));
o.push(panel3(315, 270, 'Corresponding (F shape)', 'equal', 'cor'));
o.push(panel3(600, 270, 'Co-interior (C shape)', 'add up to 180°', 'co'));
o.push(box(30, 485, 840, 80, [['Write the full fact as the reason, for example “alternate angles are equal”.', { weight: 700 }], ['“Z angles” or “F angles” do not earn the reason mark.', { size: 18 }]], { size: 19, fill: '#eef3f2' }));
export const figures = [{
  name: '01-parallel-line-angles', after: '## Reasons: say it the way examiners expect',
  svg: make('angles', 590, 'Angles between parallel lines', o, 'Shaded angles in each pair; the arrows mark parallel lines'),
  alt: 'Three diagrams of two parallel lines crossed by a transversal. The shaded alternate angles (Z shape) are equal. The shaded corresponding angles (F shape) are equal. The shaded co-interior angles (C shape) add up to 180 degrees.',
  caption: 'Alternate and corresponding angles are equal; co-interior angles add up to 180°. Quote the full fact as the reason.',
}];
