// Bar chart panel for Cambridge 9700 revision-notes figures.
import { C, t, panel } from './style.mjs';

// bars: [{label,value,fill}] ; max = axis maximum ; ticks = [..]
export function barPanel(x, y, w, h, title, yLabel, bars, max, ticks, fmt = (v) => String(v), xTitle = null) {
  const left = x + 70, base = y + h - (xTitle ? 80 : 50), top = y + 70, ph = base - top;
  let s = panel(x, y, w, h);
  s += t(x + w / 2, y + 34, title, { size: 19, weight: 700, anchor: 'middle', fill: C.tealDark });
  s += t(left - 10, top - 14, yLabel, { size: 15, anchor: 'start', fill: C.muted });
  ticks.forEach((tv) => {
    const ty = base - (tv / max) * ph;
    s += `<line x1="${left}" y1="${ty}" x2="${x + w - 20}" y2="${ty}" stroke="${C.panelEdge}" stroke-width="1.5"/>` + t(left - 8, ty + 5, fmt(tv), { size: 15, anchor: 'end', fill: C.muted });
  });
  s += `<line x1="${left}" y1="${base}" x2="${x + w - 20}" y2="${base}" stroke="${C.ink}" stroke-width="3"/><line x1="${left}" y1="${base}" x2="${left}" y2="${top - 6}" stroke="${C.ink}" stroke-width="3"/>`;
  const slot = (x + w - 20 - left) / bars.length, bw = slot * 0.55;
  bars.forEach((b, i) => {
    const bx = left + slot * i + (slot - bw) / 2, bh = (b.value / max) * ph;
    s += `<rect x="${bx}" y="${base - bh}" width="${bw}" height="${bh}" fill="${b.fill}" stroke="${C.ink}" stroke-width="2.5"/>`;
    s += t(bx + bw / 2, base - bh - 8, fmt(b.value), { size: 17, weight: 700, anchor: 'middle' });
    s += t(bx + bw / 2, base + 26, b.label, { size: 16, anchor: 'middle' });
  });
  if (xTitle) s += t(x + w / 2 + 25, y + h - 22, xTitle, { size: 18, weight: 700, anchor: "middle" });
  return s;
}
