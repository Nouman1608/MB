// Three-column "A -> B -> C" table helper for the OCR AS Level Economics (H060) figures.
import { C, t, card, arrow, rect } from './_ocr-as-economics-helpers.mjs';

// rows: array of [a, b, c]; heads: 3 headings. Returns { svg, bottom }.
export function table3(rows, heads, { y = 108, xs = [20, 330, 640], ws = [270, 270, 240], fills = [C.cream, '#f3d9c8', C.tealLight], edges = [C.olive, C.rust, C.tealDark], bsize = 16, arrows = true } = {}) {
  const o = [];
  heads.forEach((h, i) => o.push(rect(xs[i], y, ws[i], 40, fills[i], edges[i], 3, 10), t(xs[i] + ws[i] / 2, y + 27, h, { size: 19, weight: 700, anchor: 'middle' })));
  let yy = y + 52;
  rows.forEach((r) => {
    const cs = r.map((txt, i) => card(xs[i], yy, ws[i], { title: '', body: [txt], bsize }));
    const h = Math.max(...cs.map((c) => c.h), 56);
    r.forEach((txt, i) => o.push(card(xs[i], yy, ws[i], { title: '', body: [txt], fill: i === 0 ? fills[0] : '#ffffff', edge: i === 0 ? edges[0] : C.panelEdge, bsize, h }).svg));
    if (arrows) { o.push(arrow(xs[0] + ws[0] + 4, yy + h / 2, xs[1] - 4, yy + h / 2, { w: 3.5 }), arrow(xs[1] + ws[1] + 4, yy + h / 2, xs[2] - 4, yy + h / 2, { w: 3.5 })); }
    yy += h + 10;
  });
  return { svg: o.join('\n'), bottom: yy };
}
