// Shared helpers for the OxfordAQA A-level Chemistry (9620) group-2 revision-notes figures.
export * from './_aqa-chem-c02-helpers.mjs';
export { bump, vdbl, ax, eq } from './_aqa-chem-c01-helpers.mjs';
import { C as _C, path as _path } from './_aqa-chem-c02-helpers.mjs';
// Maxwell-Boltzmann style curve f(u)=k*u*exp(-u/a), u in 0..1 mapped to x0..x0+W. Returns helpers.
export function mbCurve(x0, y0, W, H, a, area = 1) {
  const f = (u) => area * u * Math.exp(-u / a);
  const ref = 0.15, sc = (H * 0.9) / (ref * Math.exp(-1)); // peak of a=0.15,area=1 gives 0.9H
  const X = (u) => x0 + u * W, Y = (u) => y0 - f(u) * sc;
  const line = () => { let d = `M${X(0)},${y0}`; for (let u = 0; u <= 1.0001; u += 0.01) d += ` L${X(u).toFixed(1)},${Y(u).toFixed(1)}`; return d; };
  const tail = (u0) => { let d = `M${X(u0)},${y0}`; for (let u = u0; u <= 1.0001; u += 0.01) d += ` L${X(u).toFixed(1)},${Y(u).toFixed(1)}`; return d + ` L${X(1)},${y0} Z`; };
  return { X, Y, f, line, tail };
}
import { t as _t, tc as _tc, rect as _rect } from './_aqa-chem-c02-helpers.mjs';
// Simple table: cols = widths, rows = arrays of strings (row 0 is the header). Returns y after table.
export function tbl(o, x, y, cols, rh, rows, { size = 17, head = _C.tealLight, firstColLeft = true } = {}) {
  let yy = y;
  rows.forEach((r, i) => {
    let xx = x;
    r.forEach((c, j) => {
      o.push(_rect(xx, yy, cols[j], rh, i === 0 ? head : '#ffffff', _C.panelEdge, 2, 0));
      o.push(j === 0 && firstColLeft ? _t(xx + 12, yy + rh / 2 + size * 0.35, c, { size, weight: i === 0 || j === 0 ? 700 : 400 }) : _tc(xx + cols[j] / 2, yy + rh / 2 + size * 0.35, c, { size, weight: i === 0 ? 700 : 400 }));
      xx += cols[j];
    });
    yy += rh;
  });
  return yy;
}
export { level } from './_aqa-chem-c03-helpers.mjs';
