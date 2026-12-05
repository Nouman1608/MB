// Graph drawing helpers for OxfordAQA A-level CS (9645), batch 01.
import { C, t } from './style.mjs';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
export function gnode(cx, cy, label, { r = 30, fill = C.tealLight, edge = C.ink } = {}) {
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${edge}" stroke-width="3"/>` + t(cx, cy + 8, esc(label), { size: 22, weight: 700, anchor: 'middle' });
}
// Edge between centres trimmed to the node radius, optional weight label in a small white box beside the middle.
export function gedge(a, b, { r = 30, color = C.ink, w = 3, label = '', arrow = false, lab = 18 } = {}) {
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
  const p0 = [a[0] + ux * r, a[1] + uy * r], p1 = [b[0] - ux * (r + (arrow ? 4 : 0)), b[1] - uy * (r + (arrow ? 4 : 0))];
  let s = `<line x1="${p0[0].toFixed(1)}" y1="${p0[1].toFixed(1)}" x2="${p1[0].toFixed(1)}" y2="${p1[1].toFixed(1)}" stroke="${color}" stroke-width="${w}"${arrow ? ' marker-end="url(#ah)"' : ''}/>`;
  if (label !== '') {
    const mx = (a[0] + b[0]) / 2 - uy * lab, my = (a[1] + b[1]) / 2 + ux * lab;
    s += `<rect x="${(mx - 15).toFixed(1)}" y="${(my - 15).toFixed(1)}" width="30" height="28" rx="6" fill="#ffffff" stroke="${C.panelEdge}" stroke-width="1.5"/>` + t(mx.toFixed(1), (my + 6).toFixed(1), esc(label), { size: 19, weight: 700, anchor: 'middle', fill: color });
  }
  return s;
}
