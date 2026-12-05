// Shared helpers for the Cambridge IGCSE Mathematics (0580) revision-notes figures.
// Everything numeric a figure shows should be recomputed in the lesson script with ck()/near().
import { C, svg, panel, t, tl, arrow, path, badge } from '../style.mjs';
import { axes, dash, line, dot, rect, note } from '../shapes.mjs';

export { C, svg, panel, t, tl, arrow, path, badge, axes, dash, line, dot, rect, note };
export const W = 900;
export const f2 = (v) => +v.toFixed(2);
export const deg = (r) => (r * 180) / Math.PI;
export const rad = (d) => (d * Math.PI) / 180;
/** exact-equality check on derived values */
export const ck = (a, b, msg = '') => { if (Math.abs(a - b) > 1e-9) throw new Error(`check failed: ${a} != ${b} ${msg}`); };
/** approximate check (tolerance e) */
export const near = (a, b, e = 0.05, msg = '') => { if (Math.abs(a - b) > e) throw new Error(`near failed: ${a} vs ${b} ${msg}`); };
export const ok = (c, msg = '') => { if (!c) throw new Error('check failed ' + msg); };

/** estimated text width (px) – used to refuse text that would run outside its box */
export const tw = (s, size, weight = 400) => String(s).replace(/<[^>]*>/g, '').replace(/&[a-z#0-9]+;/g, 'x').length * size * (weight >= 700 ? 0.57 : 0.51);
export const fits = (s, size, maxW, weight = 400) => { if (tw(s, size, weight) > maxW) throw new Error(`text too wide (${Math.round(tw(s, size, weight))} > ${maxW}): ${s}`); return s; };

/** figure svg with integer height */
export const S = (h, title, body, subtitle) => svg(W, Math.ceil(h), title, body, subtitle);
export const fig = (name, after, svgText, alt, caption) => ({ name, after, svg: svgText, alt, caption });

export const poly = (pts, fill = 'none', stroke = C.ink, w = 3) =>
  `<polygon points="${pts.map((p) => p.map(f2).join(',')).join(' ')}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"/>`;
export const polyline = (pts, stroke = C.ink, w = 3, extra = '') =>
  `<polyline points="${pts.map((p) => p.map(f2).join(',')).join(' ')}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${extra}/>`;
export const circle = (cx, cy, r, fill = 'none', stroke = C.ink, w = 3) =>
  `<circle cx="${f2(cx)}" cy="${f2(cy)}" r="${f2(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
/** point at maths angle a (degrees anticlockwise from +x) on a circle; screen y points down */
export const pol = (cx, cy, r, a) => [cx + r * Math.cos(rad(a)), cy - r * Math.sin(rad(a))];
/** angle of the vector a->b in maths degrees (0..360) */
export const dirAng = (a, b) => (((deg(Math.atan2(-(b[1] - a[1]), b[0] - a[0]))) % 360) + 360) % 360;
/** interior angle at P between rays to Q and R, degrees */
export const angAt = (P, Q, R) => { let d = Math.abs(dirAng(P, Q) - dirAng(P, R)); return d > 180 ? 360 - d : d; };
export const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
export const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
export const unit = (a, b) => { const d = dist(a, b); return [(b[0] - a[0]) / d, (b[1] - a[1]) / d]; };
/** arc from maths angle a0 to a1 (a1 > a0), anticlockwise on screen */
export function arc(cx, cy, r, a0, a1, col = C.rust, w = 3) {
  const p0 = pol(cx, cy, r, a0), p1 = pol(cx, cy, r, a1);
  return `<path d="M${f2(p0[0])},${f2(p0[1])} A${r},${r} 0 ${a1 - a0 > 180 ? 1 : 0} 0 ${f2(p1[0])},${f2(p1[1])}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;
}
/** closed filled wedge (sector) */
export function wedge(cx, cy, r, a0, a1, fill = C.cream, stroke = C.olive, w = 2) {
  const p0 = pol(cx, cy, r, a0), p1 = pol(cx, cy, r, a1);
  return `<path d="M${f2(cx)},${f2(cy)} L${f2(p0[0])},${f2(p0[1])} A${r},${r} 0 ${a1 - a0 > 180 ? 1 : 0} 0 ${f2(p1[0])},${f2(p1[1])} Z" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"/>`;
}
/** angle marker at vertex P between rays towards Q and R: arc (smaller angle) of radius r, returns {svg, mid} (mid = label position at radius lr) */
export function angMark(P, Q, R, r = 34, lr = 56, col = C.rust, fill = null) {
  let a = dirAng(P, Q), b = dirAng(P, R);
  let lo = a, hi = b;
  if (((b - a) % 360 + 360) % 360 > 180) { lo = b; hi = a; }
  if (hi < lo) hi += 360;
  const m = pol(P[0], P[1], lr, (lo + hi) / 2);
  return { svg: (fill ? wedge(P[0], P[1], r, lo, hi, fill, col, 2) : '') + arc(P[0], P[1], r, lo, hi, col), mid: m, size: hi - lo };
}
/** square right-angle mark at corner P, rays towards Q and R */
export function rightMark(P, Q, R, s = 16, col = C.ink) {
  const u = unit(P, Q), v = unit(P, R);
  const a = [P[0] + u[0] * s, P[1] + u[1] * s], b = [P[0] + (u[0] + v[0]) * s, P[1] + (u[1] + v[1]) * s], c = [P[0] + v[0] * s, P[1] + v[1] * s];
  return polyline([a, b, c], col, 2.5);
}
/** short tick marks across a segment (equal-length marker), n ticks */
export function tick(a, b, n = 1, col = C.ink) {
  const m = mid(a, b), u = unit(a, b), nrm = [-u[1], u[0]];
  let s = '';
  for (let i = 0; i < n; i++) {
    const o = (i - (n - 1) / 2) * 7;
    const c = [m[0] + u[0] * o, m[1] + u[1] * o];
    s += line(c[0] - nrm[0] * 8, c[1] - nrm[1] * 8, c[0] + nrm[0] * 8, c[1] + nrm[1] * 8, col, 2.5);
  }
  return s;
}
/** parallel-line arrow marker on a segment */
export function parMark(a, b, n = 1, col = C.ink) {
  const m = mid(a, b), u = unit(a, b);
  let s = '';
  for (let i = 0; i < n; i++) {
    const c = [m[0] + u[0] * (i - (n - 1) / 2) * 12, m[1] + u[1] * (i - (n - 1) / 2) * 12], nr = [-u[1], u[0]];
    s += polyline([[c[0] - u[0] * 7 + nr[0] * 7, c[1] - u[1] * 7 + nr[1] * 7], [c[0] + u[0] * 3, c[1] + u[1] * 3], [c[0] - u[0] * 7 - nr[0] * 7, c[1] - u[1] * 7 - nr[1] * 7]], col, 2.5);
  }
  return s;
}
/** text with a white halo so it stays legible beside lines */
export const halo = (x, y, s, o = {}) =>
  `<text x="${x}" y="${y}" font-size="${o.size || 18}" font-weight="${o.weight || 400}" fill="${o.fill || C.ink}" text-anchor="${o.anchor || 'start'}" stroke="${o.bg || '#ffffff'}" stroke-width="5" paint-order="stroke" stroke-linejoin="round"${o.italic ? ' font-style="italic"' : ''}>${s}</text>`;
/** bold label centred at (x, y) (y = text centre) */
export const label = (x, y, s, o = {}) => t(x, y + (o.size || 20) * 0.35, s, { size: 20, weight: 700, anchor: 'middle', ...o });
/** vertex letter: placed `d` px away from the vertex, away from the centroid */
export function vlabel(P, cen, s, d = 24, o = {}) {
  const u = unit(cen, P);
  return label(P[0] + u[0] * d, P[1] + u[1] * d, s, { size: 22, ...o });
}
/** stacked fraction centred on cx, with its bar at y */
export function frac(cx, y, num, den, { size = 22, weight = 400, fill = C.ink } = {}) {
  const w = Math.max(tw(num, size, weight), tw(den, size, weight)) + 10;
  return line(cx - w / 2, y, cx + w / 2, y, fill, 2) +
    t(cx, y - 7, num, { size, weight, fill, anchor: 'middle' }) + t(cx, y + size + 4, den, { size, weight, fill, anchor: 'middle' });
}
export const fracW = (num, den, size = 22, weight = 400) => Math.max(tw(num, size, weight), tw(den, size, weight)) + 10;

/**
 * A white panel with a heading and body lines.  lines: string | [string, {fill, weight, size, indent}]
 * Returns {svg, h}.  Text is checked to fit the panel width.
 */
export function steps(x, y, w, head, lines, { size = 20, headFill = C.tealDark, fill = '#ffffff', edge = C.panelEdge, lh = 0 } = {}) {
  const L = lh || Math.round(size * 1.55);
  const h = (head ? 52 : 20) + lines.length * L + 8;
  let s = panel(x, y, w, h, fill, edge);
  let yy = y + 20;
  if (head) { s += t(x + 20, y + 36, fits(head, size + 1, w - 40, 700), { size: size + 1, weight: 700, fill: headFill }); yy = y + 36; }
  lines.forEach((l, i) => {
    const [txt, o = {}] = Array.isArray(l) ? l : [l];
    const sz = o.size || size, ind = o.indent || 0;
    s += t(x + 20 + ind, yy + (i + 1) * L - (head ? 0 : 6) - (L - sz) / 2 + 2, fits(txt, sz, w - 40 - ind, o.weight || 400), { size: sz, ...o });
  });
  return { svg: s, h };
}

// ---------- graphs ----------
/**
 * Cartesian axes in a pixel box.  Origin pixel (ox, oy); x unit sx px, y unit sy px.
 * Returns {svg (grid+axes), lab (tick labels with halo: append AFTER curves), X, Y}.
 * Draws light grid every `gx`,`gy` and labelled ticks every `lx`,`ly`; axes run xmin..xmax, ymin..ymax.
 */
export function plane({ ox, oy, sx, sy, xmin, xmax, ymin, ymax, lx = 1, ly = 1, gx = lx, gy = ly, xl = 'x', yl = 'y', labels = true, size = 16, xlx = 18, xdy = 22 }) {
  const X = (x) => ox + x * sx, Y = (y) => oy - y * sy;
  let s = '';
  for (let v = Math.ceil(xmin / gx) * gx; v <= xmax + 1e-9; v += gx) s += `<line x1="${f2(X(v))}" y1="${f2(Y(ymin))}" x2="${f2(X(v))}" y2="${f2(Y(ymax))}" stroke="#d9e2e1" stroke-width="1.5"/>`;
  for (let v = Math.ceil(ymin / gy) * gy; v <= ymax + 1e-9; v += gy) s += `<line x1="${f2(X(xmin))}" y1="${f2(Y(v))}" x2="${f2(X(xmax))}" y2="${f2(Y(v))}" stroke="#d9e2e1" stroke-width="1.5"/>`;
  const ax = Y(0) >= Y(ymax) && Y(0) <= Y(ymin) ? Y(0) : Y(ymin), ay = X(0) >= X(xmin) && X(0) <= X(xmax) ? X(0) : X(xmin);
  s += `<line x1="${f2(X(xmin))}" y1="${f2(ax)}" x2="${f2(X(xmax) + 14)}" y2="${f2(ax)}" stroke="${C.ink}" stroke-width="2.5" marker-end="url(#ah)"/>`;
  s += `<line x1="${f2(ay)}" y1="${f2(Y(ymin))}" x2="${f2(ay)}" y2="${f2(Y(ymax) - 14)}" stroke="${C.ink}" stroke-width="2.5" marker-end="url(#ah)"/>`;
  let lab = '';
  if (labels) {
    for (let v = Math.ceil(xmin / lx) * lx; v <= xmax + 1e-9; v += lx) if (Math.abs(v) > 1e-9) lab += halo(X(v), ax + xdy, String(f2(v)).replace('-', '−'), { size, anchor: 'middle' });
    for (let v = Math.ceil(ymin / ly) * ly; v <= ymax + 1e-9; v += ly) if (Math.abs(v) > 1e-9) lab += halo(ay - 10, Y(v) + 5, String(f2(v)).replace('-', '−'), { size, anchor: 'end' });
    lab += t(X(xmax) + xlx, ax + 22, xl, { size: 18, weight: 700, anchor: 'start', italic: true });
    lab += t(ay + 12, Y(ymax) - 18, yl, { size: 18, weight: 700, anchor: 'start', italic: true });
    if (ax === Y(0) && ay === X(0)) lab += halo(ay - 10, ax + 20, '0', { size, anchor: 'end' });
  }
  return { svg: s, lab, X, Y };
}
/** curve y=f(x) from a to b, in pixels via X, Y; step in x-units */
export const curve = (f, a, b, X, Y, col = C.rust, { step = 0.02, w = 4, dashed = '' } = {}) => {
  let d = '';
  for (let x = a; x <= b + 1e-9; x += step) d += (d ? 'L' : 'M') + X(x).toFixed(1) + ',' + Y(f(x)).toFixed(1);
  return `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${dashed ? ` stroke-dasharray="${dashed}"` : ''}/>`;
};
let clipN = 0;
export const clip = (x, y, w, h, inner) => { const id = 'k' + (clipN++); return `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`; };
/** key row: [[colour, label]...] left to right */
export function key(x, y, items, { size = 16, gap = 30 } = {}) {
  let s = '', cx = x;
  for (const [col, lab] of items) { s += rect(cx, y - 14, 20, 20, col, C.ink, 2, 4) + t(cx + 28, y + 3, lab, { size }); cx += 28 + tw(lab, size) + gap; }
  return s;
}
/** number line from value a to b over pixels x1..x2 at height y; ticks every `step`; returns {svg, X} */
export function numline(x1, x2, y, a, b, step, { labelEvery = 1, size = 18, fmt = (v) => String(v).replace('-', '−') } = {}) {
  const X = (v) => x1 + ((v - a) / (b - a)) * (x2 - x1);
  let s = `<line x1="${x1 - 16}" y1="${y}" x2="${x2 + 16}" y2="${y}" stroke="${C.ink}" stroke-width="3" marker-start="url(#ah)" marker-end="url(#ah)"/>`;
  let i = 0;
  for (let v = a; v <= b + 1e-9; v += step, i++) {
    s += line(X(v), y - 8, X(v), y + 8, C.ink, 2.5);
    if (i % labelEvery === 0) s += t(X(v), y + 32, fmt(f2(v)), { size, anchor: 'middle' });
  }
  return { svg: s, X };
}
/** open (o) or closed (c) circle on a number line */
export const nlDot = (x, y, closed = true, col = C.rust) => `<circle cx="${f2(x)}" cy="${y}" r="9" fill="${closed ? col : '#ffffff'}" stroke="${C.ink}" stroke-width="3"/>`;

/** rounded text box centred on (cx, cy) */
export const box = (cx, cy, w, h, lines, { fill = '#ffffff', edge = C.panelEdge, size = 18, weight = 700, color = C.ink } = {}) => {
  const lh = size * 1.3, top = cy - ((lines.length - 1) * lh) / 2 + size * 0.34;
  return `<rect x="${f2(cx - w / 2)}" y="${f2(cy - h / 2)}" rx="12" width="${w}" height="${h}" fill="${fill}" stroke="${edge}" stroke-width="2.5"/>` +
    lines.map((s, i) => t(cx, top + i * lh, fits(s, size, w - 16, weight), { size, weight, anchor: 'middle', fill: color })).join('');
};
/** arrow between two points shortened at both ends */
export function conn(p, q, { r0 = 0, r1 = 0, col = C.ink, w = 3, marker = 'ah' } = {}) {
  const u = unit(p, q);
  return `<line x1="${f2(p[0] + u[0] * r0)}" y1="${f2(p[1] + u[1] * r0)}" x2="${f2(q[0] - u[0] * r1)}" y2="${f2(q[1] - u[1] * r1)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${marker ? ` marker-end="url(#${marker})"` : ''}/>`;
}
/** scale bar chart helper: vertical bars. data [[label, value, fill]] */
export function bars(x0, y0, w, h, data, vmax, { step = 1, size = 16, gap = 0.3, ylab = '' } = {}) {
  let s = '';
  for (let v = 0; v <= vmax + 1e-9; v += step) { const y = y0 - (v / vmax) * h; s += `<line x1="${x0}" y1="${f2(y)}" x2="${x0 + w}" y2="${f2(y)}" stroke="#d9e2e1" stroke-width="1.5"/>` + t(x0 - 10, y + 5, String(f2(v)), { size, anchor: 'end' }); }
  const bw = w / data.length;
  data.forEach(([lab, v, fill = C.teal], i) => {
    const bx = x0 + i * bw + (bw * gap) / 2, ww = bw * (1 - gap), bh = (v / vmax) * h;
    s += rect(bx, y0 - bh, ww, bh, fill, C.ink, 2.5) + t(bx + ww / 2, y0 + 24, lab, { size, anchor: 'middle' });
  });
  s += `<line x1="${x0}" y1="${y0}" x2="${x0 + w}" y2="${y0}" stroke="${C.ink}" stroke-width="3"/><line x1="${x0}" y1="${y0}" x2="${x0}" y2="${y0 - h}" stroke="${C.ink}" stroke-width="3"/>`;
  return s;
}

/**
 * One line of algebra at baseline y.  items: 'text' | [num, den] | {gap:n}.  Fractions are centred on the text mid-line.
 * Returns {svg, end}.  Throws if the line runs past `limit`.
 */
export function eqrow(x, y, items, { size = 24, limit = 880, fill = C.ink, weight = 400, gap = 10 } = {}) {
  let s = '', cx = x;
  for (const it of items) {
    if (it && it.gap !== undefined) { cx += it.gap; continue; }
    if (Array.isArray(it)) {
      const w = fracW(it[0], it[1], size, weight);
      const bar = y - size * 0.3;
      s += line(cx, bar, cx + w, bar, fill, 2) + t(cx + w / 2, bar - 7, it[0], { size, weight, fill, anchor: 'middle' }) + t(cx + w / 2, bar + size + 2, it[1], { size, weight, fill, anchor: 'middle' });
      cx += w + gap;
    } else {
      const w = tw(it, size, weight);
      s += t(cx, y, it, { size, weight, fill });
      cx += w + gap;
    }
  }
  if (cx - gap > limit) throw new Error(`eqrow too wide: ends ${Math.round(cx)} > ${limit}`);
  return { svg: s, end: cx - gap };
}

/** text laid along segment a->b (kept upright), offset `off` px perpendicular, on the side away from point `away` */
export function along(a, b, s, off, away, o = {}) {
  const m = mid(a, b), L = dist(a, b);
  let n = [-(b[1] - a[1]) / L, (b[0] - a[0]) / L];
  if ((away[0] - m[0]) * n[0] + (away[1] - m[1]) * n[1] > 0) n = [-n[0], -n[1]];
  let ang = deg(Math.atan2(b[1] - a[1], b[0] - a[0]));
  if (ang > 90) ang -= 180; if (ang < -90) ang += 180;
  const x = m[0] + n[0] * off, y = m[1] + n[1] * off;
  return `<text x="${f2(x)}" y="${f2(y)}" transform="rotate(${f2(ang)} ${f2(x)} ${f2(y)})" font-size="${o.size || 19}" font-weight="${o.weight || 700}" fill="${o.fill || C.ink}" text-anchor="middle" dominant-baseline="central">${s}</text>`;
}

/** monotone cubic (Fritsch-Carlson) interpolant through points: returns f(x); passes through every point and never decreases if the data do not */
export function pchip(xs, ys) {
  const n = xs.length, h = [], d = [], m = new Array(n);
  for (let i = 0; i < n - 1; i++) { h[i] = xs[i + 1] - xs[i]; d[i] = (ys[i + 1] - ys[i]) / h[i]; }
  m[0] = d[0]; m[n - 1] = d[n - 2];
  for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : (3 * (h[i - 1] + h[i])) / ((2 * h[i] + h[i - 1]) / d[i - 1] + (h[i] + 2 * h[i - 1]) / d[i]);
  return (x) => {
    let i = 0; while (i < n - 2 && x > xs[i + 1]) i++;
    const s = (x - xs[i]) / h[i], s2 = s * s, s3 = s2 * s;
    return (2 * s3 - 3 * s2 + 1) * ys[i] + (s3 - 2 * s2 + s) * h[i] * m[i] + (-2 * s3 + 3 * s2) * ys[i + 1] + (s3 - s2) * h[i] * m[i + 1];
  };
}
/** x where a monotone f first reaches y (bisection) */
export function solveX(f, y, a, b) { for (let i = 0; i < 80; i++) { const m = (a + b) / 2; if (f(m) < y) a = m; else b = m; } return (a + b) / 2; }

/** legible superscript inside a <text>: 'x' + sup('2'). Use at base size >= 24 so the exponent stays readable. */
export const sup = (s, size = 0.8) => `<tspan dy="-0.42em" font-size="${size}em">${s}</tspan><tspan dy="0.42em">&#8203;</tspan>`;
