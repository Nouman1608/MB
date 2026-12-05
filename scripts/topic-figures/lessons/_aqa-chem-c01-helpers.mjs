// Extra helpers for chunk 01 AQA A-level Chemistry figures: energy-profile bumps, Maxwell-Boltzmann curve, equilibrium arrows.
export * from './_aqa-chem-helpers.mjs';
import { C, t, tc, arrow, path } from './_aqa-chem-helpers.mjs';
// Smooth bump from (xs,ys) via peak (xm,yp) to (xe,ye), flat before and after (from xa to xb).
export function bump(xa, xs, xm, xe, xb, ys, yp, ye, col = C.ink, w = 4) {
  const d = (xm - xs) * 0.55, d2 = (xe - xm) * 0.55;
  return path(`M${xa},${ys} L${xs},${ys} C${xs + d},${ys} ${xm - d},${yp} ${xm},${yp} C${xm + d2},${yp} ${xe - d2},${ye} ${xe},${ye} L${xb},${ye}`, { stroke: col, w });
}
// Double-headed vertical arrow.
export const vdbl = (x, y1, y2, col = C.ink, w = 3) =>
  `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" stroke="${col}" stroke-width="${w}" marker-start="url(#ah)" marker-end="url(#ah)"/>`;
// Equilibrium arrows: top goes right, bottom goes left.
export const eq = (x1, x2, y, col = C.ink) => arrow(x1, y - 9, x2, y - 9, { color: col, w: 4 }) + arrow(x2, y + 9, x1, y + 9, { color: col, w: 4 });
// Axes with arrowheads. Labels: x title centred below, y title rotated.
export function ax(o, x0, y0, w, h, xl, yl) {
  o.push(arrow(x0, y0, x0 + w, y0, { w: 3 })); o.push(arrow(x0, y0, x0, y0 - h, { w: 3 }));
  o.push(tc(x0 + w / 2, y0 + 58, xl, { size: 17, weight: 700 }));
  o.push(`<text x="${x0 - 34}" y="${y0 - h / 2}" font-size="17" font-weight="700" fill="${C.ink}" text-anchor="middle" transform="rotate(-90 ${x0 - 34} ${y0 - h / 2})">${yl}</text>`);
}
