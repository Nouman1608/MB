// Shared helpers for the AQA A-level Chemistry (7405) revision-notes figures.
// Re-exports the O Level chemistry helpers (formula-aware text: digits after a letter become subscripts,
// ^...^ makes a superscript such as charges) and adds mechanism drawing helpers.
export * from './_o-level-chem-helpers.mjs';
import { C, t, tc, circ, path, eDot, finish as baseFinish } from './_o-level-chem-helpers.mjs';
// Charges (+ and −) set as superscripts come out thin and tiny: make them larger and bold.
export const fixCharges = (s) => s.replace(/<tspan([^>]*?)font-size="([\d.]+)"([^>]*)>(\+|−)<\/tspan>/g, (m, a, f, b, c) => `<tspan${a}font-size="${+(f * 1.3).toFixed(1)}" font-weight="700"${b}>${c}</tspan>`);
export const finish = (...a) => fixCharges(baseFinish(...a));

// Curly arrow: quadratic curve from (x1,y1) to (x2,y2) bending through control point (cx,cy); full arrowhead = electron pair.
export const curly = (x1, y1, cx, cy, x2, y2, { color = C.rust, w = 3.5, marker = 'ahR', n = '' } = {}) => {
  const ax = 0.25 * x1 + 0.5 * cx + 0.25 * x2, ay = 0.25 * y1 + 0.5 * cy + 0.25 * y2;
  return `<path d="M${x1},${y1} Q${cx},${cy} ${x2},${y2}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" marker-end="url(#${marker})"/>` +
    (n ? t(ax, ay - 12, n, { size: 20, weight: 700, fill: color, anchor: 'middle' }) : '');
};

// Lone pair: two dots side by side perpendicular to direction (dx,dy) from (x,y).
export function lonePair(x, y, dir = 'up', col = C.ink) {
  const o = 5;
  const [a, b] = dir === 'up' || dir === 'down' ? [[x - o, y], [x + o, y]] : [[x, y - o], [x, y + o]];
  return eDot(a[0], a[1], col, 3.6) + eDot(b[0], b[1], col, 3.6);
}
// Bond line between atoms drawn as text labels (shortened at both ends by gap).
export function bond(x1, y1, x2, y2, { gap1 = 0, gap2 = 0, col = C.ink, w = 3.5, dashed = false } = {}) {
  const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L;
  const a = [x1 + ux * gap1, y1 + uy * gap1], b = [x2 - ux * gap2, y2 - uy * gap2];
  return `<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${dashed ? ' stroke-dasharray="7 6"' : ''}/>`;
}
// Atom label on a pale disc so bonds stop at its edge.
export const lab = (o, x, y, s, { size = 22, r = 17, fill = C.bg, weight = 700, col = C.ink } = {}) => {
  o.push(circ(x, y, r, fill, 'none', 0)); o.push(tc(x, y + size * 0.35, s, { size, weight, fill: col }));
};
// Wedge (towards viewer) and hashed wedge (away) bonds.
export const wedge = (x1, y1, x2, y2, wd = 9, col = C.ink) => {
  const L = Math.hypot(x2 - x1, y2 - y1), nx = -(y2 - y1) / L * wd, ny = (x2 - x1) / L * wd;
  return `<path d="M${x1},${y1} L${x2 + nx},${y2 + ny} L${x2 - nx},${y2 - ny} Z" fill="${col}" stroke="${col}" stroke-width="1"/>`;
};
export const hash = (x1, y1, x2, y2, wd = 9, col = C.ink, n = 6) => {
  let s = '';
  for (let i = 1; i <= n; i++) {
    const f = i / n, x = x1 + (x2 - x1) * f, y = y1 + (y2 - y1) * f, L = Math.hypot(x2 - x1, y2 - y1);
    const nx = -(y2 - y1) / L * wd * f, ny = (x2 - x1) / L * wd * f;
    s += `<line x1="${(x - nx).toFixed(1)}" y1="${(y - ny).toFixed(1)}" x2="${(x + nx).toFixed(1)}" y2="${(y + ny).toFixed(1)}" stroke="${col}" stroke-width="2.5"/>`;
  }
  return s;
};
// Plain text box: rounded rectangle with centred label (used for reaction schemes and cycles).
import { rect } from './_o-level-chem-helpers.mjs';
export function node(o, x, y, w, h, s, { fill = C.tealLight, edge = C.tealDark, size = 17, weight = 700 } = {}) {
  o.push(rect(x, y, w, h, fill, edge, 3, 12));
  const ls = Array.isArray(s) ? s : [s]; const lh = size * 1.35, top = y + h / 2 - (ls.length * lh) / 2 + size * 0.95;
  ls.forEach((l, i) => o.push(tc(x + w / 2, top + i * lh, l, { size, weight: i === 0 ? weight : 400 })));
}
