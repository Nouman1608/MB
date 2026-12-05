// Extra helpers for the AQA A-level Chemistry figures (chunk c04): bolder charges on ions, small molecule drawing.
export * from './_aqa-chem-helpers.mjs';
import { C, t, tc, circ, bond, wedge, hash, lonePair, finish as baseFinish, fixCharges, card } from './_aqa-chem-helpers.mjs';
// Also enlarge charges that carry a number (2+, 3−) and make them bold.
export const fix2 = (s) => s.replace(/<tspan([^>]*?)font-size="([\d.]+)"([^>]*)>(\d+[+−])<\/tspan>/g, (m, a, f, b, c) => `<tspan${a}font-size="${+(f * 1.25).toFixed(1)}" font-weight="700"${b}>${c}</tspan>`);
export const finish = (...a) => fix2(baseFinish(...a));
// Atom disc with label.
export const atomAt = (o, x, y, s, { r = 15, fill = '#ffffff', size = 18, edge = C.ink } = {}) => {
  o.push(circ(x, y, r, fill, edge, 2.5)); o.push(tc(x, y + size * 0.35, s, { size, weight: 700 }));
};
// Bond from centre (cx,cy) to atom at offset (dx,dy); kind: 'plain' | 'wedge' | 'hash'.
export function arm(o, cx, cy, dx, dy, kind = 'plain', r1 = 18, r2 = 15) {
  const L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
  const x1 = cx + ux * r1, y1 = cy + uy * r1, x2 = cx + dx - ux * r2, y2 = cy + dy - uy * r2;
  if (kind === 'wedge') o.push(wedge(x1, y1, x2, y2, 8));
  else if (kind === 'hash') o.push(hash(x1, y1, x2, y2, 8));
  else o.push(bond(x1, y1, x2, y2, { w: 3.5 }));
}
export { card, lonePair, t, tc, circ, C };
