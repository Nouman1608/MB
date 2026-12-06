// Shared helpers for OxfordAQA A-level Chemistry (9620) revision-notes figures, group G1 (3.1.1 to 3.1.4).
export * from './_aqa-chem-c02-helpers.mjs';
import { C, t, tc, rect, circ, line, path } from './_aqa-chem-c02-helpers.mjs';
// Spin arrow (electron) as a drawn line with a head: up or down, centred at (cx, cy), half-height 11.
export function spin(o, cx, cy, up = true, col = C.rust) {
  const a = up ? cy + 11 : cy - 11, b = up ? cy - 11 : cy + 11, h = up ? 1 : -1;
  o.push(`<path d="M${cx},${a} L${cx},${b} M${cx - 6},${b + 8 * h} L${cx},${b} L${cx + 6},${b + 8 * h}" fill="none" stroke="${col}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`);
}
// Orbital box (square) at (x,y) side s, holding n electrons (0,1,2).
export function orbBox(o, x, y, n, s = 38) {
  o.push(rect(x, y, s, s, '#ffffff', C.ink, 2.5, 4));
  if (n === 1) spin(o, x + s / 2, y + s / 2, true);
  if (n === 2) { spin(o, x + s / 2 - 7, y + s / 2, true); spin(o, x + s / 2 + 7, y + s / 2, false, C.blue); }
}
// Row of rounded step boxes joined by arrows. items: [{head, lines}] ; returns nothing.
export function steps(o, x0, y, w, h, gap, items, opt = {}) {
  items.forEach((it, i) => {
    const x = x0 + i * (w + gap);
    o.push(rect(x, y, w, h, opt.fill || C.tealLight, opt.edge || C.tealDark, 3, 12));
    o.push(tc(x + w / 2, y + 30, it.head, { size: opt.hs || 17, weight: 700, fill: C.tealDark }));
    it.lines.forEach((l, j) => o.push(tc(x + w / 2, y + 58 + j * 23, l, { size: opt.ls || 15 })));
    if (i < items.length - 1) o.push(`<line x1="${x + w + 4}" y1="${y + h / 2}" x2="${x + w + gap - 4}" y2="${y + h / 2}" stroke="${C.ink}" stroke-width="3.5" marker-end="url(#ah)"/>`);
  });
}
export { C, t, tc, rect, circ, line, path };
// Dot-and-cross atom: label at centre, ring radius r, electrons at angles (degrees, 0 = right, 90 = up) as dots or crosses.
import { eDot, eCross } from './_aqa-chem-helpers.mjs';
export function ringAtom(o, cx, cy, r, label, els, { ringCol = C.tealDark, size = 24 } = {}) {
  o.push(circ(cx, cy, r, 'none', ringCol, 2.5));
  if (label) o.push(tc(cx, cy + size * 0.36, label, { size, weight: 700 }));
  els.forEach(([ang, kind]) => {
    const a = (ang * Math.PI) / 180, x = +(cx + r * Math.cos(a)).toFixed(1), y = +(cy - r * Math.sin(a)).toFixed(1);
    o.push(kind === 'x' ? eCross(x, y, C.rust) : eDot(x, y, C.ink, 5.5));
  });
}
