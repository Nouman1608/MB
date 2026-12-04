// Extra helpers for OxfordAQA A-level CS (9645) figures, batch 01.
import { C, t } from './style.mjs';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
export const code = (x, y, s, o = {}) =>
  `<text x="${x}" y="${y}" font-family="'DejaVu Sans Mono', Consolas, monospace" font-size="${o.size || 18}" font-weight="${o.weight || 400}" fill="${o.fill || C.ink}" text-anchor="${o.anchor || 'start'}" xml:space="preserve">${esc(s)}</text>`;

// State circle. accepting => double circle. Returns svg.
export function state(cx, cy, label, { r = 40, accepting = false, fill = C.tealLight } = {}) {
  let s = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${C.ink}" stroke-width="3"/>`;
  if (accepting) s += `<circle cx="${cx}" cy="${cy}" r="${r - 7}" fill="none" stroke="${C.ink}" stroke-width="2.5"/>`;
  return s + t(cx, cy + 8, esc(label), { size: 22, weight: 700, anchor: 'middle' });
}

// Curved transition from state a to state b (centres), bending by `bend` perpendicular; label placed at curve middle pushed outwards.
export function trans(a, b, bend, label, { r = 40, color = C.ink, marker = 'ah', lab = 22 } = {}) {
  const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy);
  const nx = -dy / L, ny = dx / L;
  const c = [mx + nx * bend * 2, my + ny * bend * 2];
  const u = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / d, (q[1] - p[1]) / d]; };
  const ua = u(a, c), ub = u(b, c);
  const p0 = [a[0] + ua[0] * r, a[1] + ua[1] * r];
  const p1 = [b[0] + ub[0] * (r + 4), b[1] + ub[1] * (r + 4)];
  const midx = (p0[0] + 2 * c[0] + p1[0]) / 4, midy = (p0[1] + 2 * c[1] + p1[1]) / 4;
  const sg = bend >= 0 ? 1 : -1;
  return `<path d="M${p0[0].toFixed(1)} ${p0[1].toFixed(1)} Q${c[0].toFixed(1)} ${c[1].toFixed(1)} ${p1[0].toFixed(1)} ${p1[1].toFixed(1)}" fill="none" stroke="${color}" stroke-width="3" marker-end="url(#${marker})"/>` +
    t((midx + nx * sg * lab).toFixed(1), (midy + ny * sg * lab + 7).toFixed(1), esc(label), { size: 20, weight: 700, anchor: 'middle', fill: color });
}

// Self-loop above (or below, dir=-1) a state.
export function loop(cx, cy, label, { r = 40, dir = 1, color = C.ink, marker = 'ah' } = {}) {
  const y0 = cy - dir * r, h = dir * 62;
  return `<path d="M${cx - 18} ${y0 + dir * 4 - 0} C${cx - 50} ${y0 - h} ${cx + 50} ${y0 - h} ${cx + 18} ${y0 - dir * 2}" fill="none" stroke="${color}" stroke-width="3" marker-end="url(#${marker})"/>` +
    t(cx, y0 - h * 0.78 + (dir > 0 ? -6 : 22), esc(label), { size: 20, weight: 700, anchor: 'middle', fill: color });
}
