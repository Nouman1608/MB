// Shared helpers for the OCR GCSE Mathematics (J560) figures: geometry helpers and a text-fit check.
import { C, svg as baseSvg, t, panel, arrow } from './style.mjs';

export const W = 900;
const rad = (d) => (d * Math.PI) / 180;
export const f1 = (v) => (Math.round(v * 100) / 100).toString();

// math-convention point (angle in degrees, anticlockwise, y up) -> svg coordinates
export const pt = (cx, cy, r, ang) => [cx + r * Math.cos(rad(ang)), cy - r * Math.sin(rad(ang))];

// filled sector from angle a0 to a1 (anticlockwise, degrees)
export function sector(cx, cy, r, a0, a1, fill, stroke = C.ink, sw = 2.5) {
  const [x0, y0] = pt(cx, cy, r, a0), [x1, y1] = pt(cx, cy, r, a1);
  const large = Math.abs(a1 - a0) > 180 ? 1 : 0;
  return `<path d="M${f1(cx)},${f1(cy)} L${f1(x0)},${f1(y0)} A${r},${r} 0 ${large} 0 ${f1(x1)},${f1(y1)} Z" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>`;
}
// circular arc only (stroke)
export function arcPath(cx, cy, r, a0, a1, stroke = C.ink, sw = 4) {
  const [x0, y0] = pt(cx, cy, r, a0), [x1, y1] = pt(cx, cy, r, a1);
  const large = Math.abs(a1 - a0) > 180 ? 1 : 0;
  return `<path d="M${f1(x0)},${f1(y0)} A${r},${r} 0 ${large} 0 ${f1(x1)},${f1(y1)}" fill="none" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round"/>`;
}

export const ln = (x1, y1, x2, y2, col = C.ink, w = 3, extra = '') =>
  `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round" ${extra}/>`;
export const dsh = (x1, y1, x2, y2, col = C.muted, w = 2.5) => ln(x1, y1, x2, y2, col, w, 'stroke-dasharray="8 7"');
export const poly = (pts, fill = 'none', stroke = C.ink, w = 3, extra = '') =>
  `<polygon points="${pts.map((p) => p.map(f1).join(',')).join(' ')}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" ${extra}/>`;
export const pline = (pts, stroke = C.ink, w = 3.5) =>
  `<polyline points="${pts.map((p) => p.map(f1).join(',')).join(' ')}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
export const circ = (cx, cy, r, fill, stroke = C.ink, sw = 3) =>
  `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;

// rounded box with centred text lines
export function box(x, y, w, h, lines, { fill = C.panel, edge = C.panelEdge, size = 19, weight = 400, color = C.ink, lh } = {}) {
  const L = Array.isArray(lines) ? lines : [lines];
  const step = lh || size * 1.3;
  const y0 = y + h / 2 - ((L.length - 1) * step) / 2 + size * 0.34;
  return panel(x, y, w, h, fill, edge) + L.map((s, i) => {
    const o = Array.isArray(s) ? s[1] : {};
    const txt = Array.isArray(s) ? s[0] : s;
    return t(x + w / 2, f1(y0 + i * step), txt, { size, weight, fill: color, anchor: 'middle', ...o });
  }).join('');
}

// heading band on top of a panel
export function card(x, y, w, h, head, { fill = C.panel, headFill = C.tealDark, size = 20 } = {}) {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${fill}" stroke="${C.panelEdge}" stroke-width="2.5"/>` +
    `<path d="M${x},${y + 44} L${x},${y + 14} Q${x},${y} ${x + 14},${y} L${x + w - 14},${y} Q${x + w},${y} ${x + w},${y + 14} L${x + w},${y + 44} Z" fill="${headFill}"/>` +
    t(x + w / 2, y + 30, head, { size, weight: 700, fill: '#ffffff', anchor: 'middle' });
}

// number line helper: returns x for a value
export function numberLine(x0, x1, y, min, max) {
  const X = (v) => x0 + ((v - min) / (max - min)) * (x1 - x0);
  return { X, line: ln(x0, y, x1, y, C.ink, 3) };
}

// ---- text-fit check (estimated widths; run on every figure) ----
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&quot;/g, '"');
export function fit(name, s) {
  const [, , H] = /viewBox="0 0 (\d+) (\d+)"/.exec(s).map(Number);
  if (!Number.isInteger(H)) throw new Error(`${name}: non-integer height`);
  const boxes = [];
  for (const m of s.matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)) {
    const a = Object.fromEntries([...m[1].matchAll(/([\w-]+)="([^"]*)"/g)].map((k) => [k[1], k[2]]));
    const txt = decode(m[2]);
    const size = +a['font-size'];
    const w = txt.length * size * (a['font-weight'] === '700' ? 0.6 : 0.56);
    const x = +a.x, y = +a.y, an = a['text-anchor'] || 'start';
    const l = an === 'middle' ? x - w / 2 : an === 'end' ? x - w : x;
    if (l < 8 || l + w > W - 8) console.warn(`  [fit] ${name}: "${txt.slice(0, 40)}" spans ${l.toFixed(0)}..${(l + w).toFixed(0)}`);
    if (y > H - 4) console.warn(`  [fit] ${name}: "${txt.slice(0, 40)}" below bottom`);
    boxes.push({ txt, l, r: l + w, tp: y - size * 0.8, bt: y + size * 0.2 });
  }
  for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
    const p = boxes[i], q = boxes[j];
    if (p.l < q.r - 2 && q.l < p.r - 2 && p.tp < q.bt - 2 && q.tp < p.bt - 2)
      console.warn(`  [overlap?] ${name}: "${p.txt.slice(0, 30)}" / "${q.txt.slice(0, 30)}"`);
  }
  return s;
}
export const make = (name, h, title, parts, subtitle) => fit(name, baseSvg(W, h, title, parts.join('\n'), subtitle));
export { C, t, panel, arrow, baseSvg };
