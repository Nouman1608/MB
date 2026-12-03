// Shared layout helpers for the Cambridge O Level Accounting (7707) figures.
// A figure is a title plus a vertical stack of blocks (tables, cards, notes, flows, T-accounts); heights are computed so every SVG height is an integer.
import { C, svg, panel, t } from './style.mjs';
import { rect } from './shapes.mjs';

export const X = 40;
export const CW = 820;
const plain = (s) => String(s).replace(/&amp;/g, '&');
export const textW = (s, size, weight = 400) => plain(s).length * size * (weight >= 600 ? 0.58 : 0.5);

export function wrap(s, maxW, size, weight = 400) {
  const out = [];
  let cur = '';
  for (const w of String(s).split(' ')) {
    const next = cur ? cur + ' ' + w : w;
    if (cur && textW(next, size, weight) > maxW) { out.push(cur); cur = w; } else cur = next;
  }
  if (cur) out.push(cur);
  return out;
}

const cell = (c) => (typeof c === 'object' && c !== null ? c : { t: c });

export function table({ cols, rows, size = 17, aligns = [], boldFirst = true, head = true, fills = {}, ink = {} }) {
  const tot = cols.reduce((a, b) => a + b, 0);
  const ws = cols.map((c) => (c / tot) * CW);
  const lh = size * 1.28;
  const pre = rows.map((r, ri) => r.map((c, ci) => {
    const o = cell(c);
    const bold = o.bold ?? ((head && ri === 0) || (boldFirst && ci === 0));
    return { ...o, bold, lines: wrap(o.t, ws[ci] - 22, size, bold ? 700 : 400) };
  }));
  const hs = pre.map((r) => Math.max(...r.map((c) => c.lines.length)) * lh + 18);
  return {
    h: hs.reduce((a, b) => a + b, 0),
    draw: (y) => {
      const o = [];
      let cy = y;
      pre.forEach((r, ri) => {
        const fill = head && ri === 0 ? '#dce9e7' : (fills[ri] || (ri % 2 === 0 ? '#f4f6f6' : '#ffffff'));
        o.push(`<rect x="${X}" y="${cy}" width="${CW}" height="${hs[ri]}" fill="${fill}" stroke="#c9d6d4" stroke-width="2"/>`);
        let cx = X;
        r.forEach((c, ci) => {
          const al = c.align || aligns[ci] || 'start';
          const tx = al === 'middle' ? cx + ws[ci] / 2 : al === 'end' ? cx + ws[ci] - 12 : cx + 12;
          const y0 = cy + hs[ri] / 2 + size * 0.35 - ((c.lines.length - 1) * lh) / 2;
          c.lines.forEach((ln, li) => o.push(t(tx, y0 + li * lh, ln, { size, weight: c.bold ? 700 : 400, anchor: al, fill: c.fill || (head && ri === 0 ? C.tealDark : (ink[ri] || C.ink)) })));
          if (cx > X) o.push(`<line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy + hs[ri]}" stroke="#c9d6d4" stroke-width="2"/>`);
          cx += ws[ci];
        });
        cy += hs[ri];
      });
      return o.join('');
    },
  };
}

// Row of coloured cards: items [{head, lines, fill, edge, bullet}]
export function cards({ items, size = 17, headSize = 19, gap = 16 }) {
  const n = items.length;
  const w = (CW - gap * (n - 1)) / n;
  const lh = size * 1.3;
  const pre = items.map((it) => {
    const hl = wrap(it.head, w - 24, headSize, 700);
    const body = (it.lines || []).map((l) => wrap(it.bullet === false ? l : '• ' + l, w - 28, size));
    const lines = body.reduce((a, b) => a + b.length, 0);
    return { ...it, hl, body, h: 20 + hl.length * headSize * 1.25 + 8 + lines * lh + body.length * 5 + 14 };
  });
  const h = Math.max(...pre.map((p) => p.h));
  return {
    h,
    draw: (y) => pre.map((p, i) => {
      const x = X + i * (w + gap);
      const o = [rect(x, y, w, h, p.fill || C.tealLight, p.edge || C.tealDark, 3, 14)];
      p.hl.forEach((l, li) => o.push(t(x + w / 2, y + 30 + li * headSize * 1.25, l, { size: headSize, weight: 700, anchor: 'middle', fill: p.edge || C.tealDark })));
      let cy = y + 30 + (p.hl.length - 1) * headSize * 1.25 + 30;
      p.body.forEach((ls) => { ls.forEach((l) => { o.push(t(x + 16, cy, l, { size })); cy += lh; }); cy += 5; });
      return o.join('');
    }).join(''),
  };
}

// White panel with optional bold heading and wrapped lines. lines may be strings or {t, bold, fill}.
export function note({ head, lines = [], size = 17, fill = '#ffffff', edge = C.panelEdge, headFill = C.ink, align = 'start' }) {
  const lh = size * 1.32;
  const w = CW - 40;
  const pre = lines.map((l) => { const o = cell(l); return { ...o, ls: wrap(o.t, w, size, o.bold ? 700 : 400) }; });
  const n = pre.reduce((a, b) => a + b.ls.length, 0);
  const h = 24 + (head ? size * 1.5 : 0) + n * lh + pre.length * 4 + 6;
  return {
    h,
    draw: (y) => {
      const o = [panel(X, y, CW, h, fill, edge)];
      let cy = y + 14 + size;
      if (head) { o.push(t(align === 'middle' ? X + CW / 2 : X + 20, cy, head, { size: size + 1, weight: 700, fill: headFill, anchor: align })); cy += size * 1.5; }
      pre.forEach((p) => { p.ls.forEach((l) => { o.push(t(align === 'middle' ? X + CW / 2 : X + 20, cy, l, { size, weight: p.bold ? 700 : 400, fill: p.fill || C.ink, anchor: align })); cy += lh; }); cy += 4; });
      return o.join('');
    },
  };
}

// Flow of boxes. steps: strings or {t, fill, edge}. dir 'h' (arrows right) or 'v' (arrows down).
export function flow({ steps, dir = 'h', size = 17, gap = 36, minH = 0 }) {
  const n = steps.length;
  const lh = size * 1.28;
  if (dir === 'h') {
    const w = (CW - gap * (n - 1)) / n;
    const pre = steps.map((s) => { const o = cell(s); return { ...o, ls: wrap(o.t, w - 20, size, 600) }; });
    const h = Math.max(minH, Math.max(...pre.map((p) => p.ls.length)) * lh + 26);
    return {
      h,
      draw: (y) => pre.map((p, i) => {
        const x = X + i * (w + gap);
        const o = [rect(x, y, w, h, p.fill || C.cream, p.edge || C.olive, 3, 12)];
        p.ls.forEach((l, li) => o.push(t(x + w / 2, y + h / 2 + size * 0.35 - ((p.ls.length - 1) * lh) / 2 + li * lh, l, { size, weight: 700, anchor: 'middle' })));
        if (i < n - 1) o.push(`<line x1="${x + w + 4}" y1="${y + h / 2}" x2="${x + w + gap - 4}" y2="${y + h / 2}" stroke="${C.ink}" stroke-width="3.5" marker-end="url(#ah)"/>`);
        return o.join('');
      }).join(''),
    };
  }
  const w = CW;
  const pre = steps.map((s) => { const o = cell(s); return { ...o, ls: wrap(o.t, w - 30, size, 600) }; });
  const hs = pre.map((p) => Math.max(minH, p.ls.length * lh + 22));
  const tot = hs.reduce((a, b) => a + b, 0) + gap * (n - 1);
  return {
    h: tot,
    draw: (y) => {
      let cy = y;
      return pre.map((p, i) => {
        const o = [rect(X, cy, w, hs[i], p.fill || C.cream, p.edge || C.olive, 3, 12)];
        p.ls.forEach((l, li) => o.push(t(X + w / 2, cy + hs[i] / 2 + size * 0.35 - ((p.ls.length - 1) * lh) / 2 + li * lh, l, { size, weight: 700, anchor: 'middle' })));
        if (i < n - 1) o.push(`<line x1="${X + w / 2}" y1="${cy + hs[i] + 4}" x2="${X + w / 2}" y2="${cy + hs[i] + gap - 4}" stroke="${C.ink}" stroke-width="3.5" marker-end="url(#ah)"/>`);
        cy += hs[i] + gap;
        return o.join('');
      }).join('');
    },
  };
}

// T-accounts side by side. items: [{title, left:[[label,amt]], right:[[label,amt]], total, hiL, hiR, noTotals}]
export function taccs({ items, size = 17, rowH = 32, gap = 24 }) {
  const n = items.length;
  const w = (CW - gap * (n - 1)) / n;
  const half = w / 2;
  const rows = Math.max(...items.map((it) => Math.max(it.left.length, it.right.length)));
  const h = 40 + 28 + rows * rowH + 8 + rowH + 6;
  return {
    h,
    draw: (y) => items.map((it, i) => {
      const x = X + i * (w + gap);
      const o = [];
      o.push(t(x + w / 2, y + 24, it.title, { size: 20, weight: 700, anchor: 'middle' }));
      o.push(`<line x1="${x}" y1="${y + 36}" x2="${x + w}" y2="${y + 36}" stroke="${C.ink}" stroke-width="3"/>`);
      o.push(`<line x1="${x + half}" y1="${y + 36}" x2="${x + half}" y2="${y + h - 4}" stroke="${C.ink}" stroke-width="3"/>`);
      o.push(t(x + 10, y + 56, 'Debit', { size: 13, weight: 700, fill: C.muted }));
      o.push(t(x + half + 10, y + 56, 'Credit', { size: 13, weight: 700, fill: C.muted }));
      const side = (list, sx, hi) => list.forEach(([lab, amt], k) => {
        const ry = y + 84 + k * rowH;
        if (k === hi) o.push(`<rect x="${sx + 3}" y="${ry - size - 1}" width="${half - 6}" height="${rowH - 2}" fill="${C.cream}" rx="6"/>`);
        o.push(t(sx + 10, ry, lab, { size }));
        o.push(t(sx + half - 10, ry, amt, { size, weight: 700, anchor: 'end' }));
      });
      side(it.left, x, it.hiL);
      side(it.right, x + half, it.hiR);
      if (it.total) {
        const ty = y + 84 + rows * rowH + 4;
        o.push(`<line x1="${x}" y1="${ty - 20}" x2="${x + w}" y2="${ty - 20}" stroke="${C.ink}" stroke-width="2"/>`);
        o.push(t(x + half - 10, ty + 6, it.total, { size, weight: 700, anchor: 'end' }));
        o.push(t(x + w - 10, ty + 6, it.total, { size, weight: 700, anchor: 'end' }));
        o.push(`<line x1="${x}" y1="${ty + 12}" x2="${x + w}" y2="${ty + 12}" stroke="${C.ink}" stroke-width="2"/>`);
      }
      return o.join('');
    }).join(''),
  };
}

export const gap = (h = 18) => ({ h, draw: () => '' });
export const label = (s, { size = 17, fill = C.tealDark } = {}) => ({ h: size * 1.6, draw: (y) => t(X, y + size, s, { size, weight: 700, fill }) });

// Compose a figure. blocks are objects returned by the helpers above.
export function fig(title, blocks, { subtitle, g = 18 } = {}) {
  let y = subtitle ? 112 : 88;
  const o = [];
  blocks.forEach((b) => { o.push(b.draw(y)); y += b.h + (b.noGap ? 0 : g); });
  const H = Math.ceil(y - g + 30);
  return svg(CW + 80, H, title, o.join('\n'), subtitle);
}
