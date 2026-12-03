// Shared layout helpers for the Cambridge O Level Environmental Management (5014) revision-notes figures.
// A figure is a title plus stacked "blocks": rows of cards (optionally joined by arrows), down-arrows and banners.
import { C, svg, t, arrow } from './style.mjs';

export const W = 900;
const esc = (s) => String(s).replace(/&(?![a-z#0-9]+;)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const tw = (s, size, weight = 400) => String(s).replace(/&[a-z#0-9]+;/g, 'x').length * size * (weight >= 600 ? 0.58 : 0.54);
export const wrap = (s, size, width, weight = 400) => {
  const lines = [''];
  for (const w of String(s).split(' ')) {
    const cur = lines[lines.length - 1];
    const cand = cur ? cur + ' ' + w : w;
    if (cur && tw(cand, size, weight) > width) lines.push(w); else lines[lines.length - 1] = cand;
  }
  return lines;
};

// Fill colours with a meaning. Use only with a key or an explicit heading.
export const F = {
  plain: { fill: C.panel, edge: C.panelEdge, tfill: C.ink },
  teal: { fill: C.tealLight, edge: C.tealDark, tfill: C.tealDark },
  rust: { fill: '#f6e3d6', edge: C.rust, tfill: '#7a3a14' },
  blue: { fill: '#dde8f5', edge: C.blue, tfill: C.blue },
  cream: { fill: '#fbf6e2', edge: C.olive, tfill: C.olive },
  grass: { fill: '#e3efd9', edge: '#4d7a36', tfill: '#355a22' },
  dark: { fill: C.ink, edge: C.ink, tfill: '#ffffff', bfill: '#ffffff' },
};

// card spec: { title, body: [strings], style: F.x, center, bullets, bsize, tsize, minH }
function layout(w, c) {
  const pad = 16, ts = c.tsize || 19, bs = c.bsize || 17, inner = w - 2 * pad;
  const tLines = c.title ? wrap(c.title, ts, inner, 700) : [];
  const body = c.body == null ? [] : Array.isArray(c.body) ? c.body : [c.body];
  const tlh = Math.round(ts * 1.25), blh = Math.round(bs * 1.3);
  const bLines = body.map((b) => wrap((c.bullets ? '• ' : '') + b, bs, inner, c.bweight));
  const gap = c.gap ?? 5;
  const h = pad * 2 - 4 + tLines.length * tlh + (tLines.length && body.length ? 6 : 0) + bLines.reduce((a, l) => a + l.length * blh, 0) + Math.max(0, body.length - 1) * gap;
  return { pad, ts, bs, inner, tLines, bLines, tlh, blh, gap, h: Math.max(h, c.minH || 0) };
}
export const cardH = (w, c) => layout(w, c).h;
export function card(x, y, w, c, hOverride) {
  const L = layout(w, c), h = hOverride || L.h;
  const st = c.style || F.plain;
  const anchor = c.center ? 'middle' : 'start';
  const tx = c.center ? x + w / 2 : x + L.pad;
  let yy = y + (c.vcenter ? (h - L.h) / 2 : 0) + L.pad - 2 + L.ts * 0.8;
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${st.fill}" stroke="${st.edge}" stroke-width="2.5"${c.dash ? ' stroke-dasharray="7 5"' : ''}/>`;
  L.tLines.forEach((ln) => { s += t(tx, yy, esc(ln), { size: L.ts, weight: 700, fill: st.tfill, anchor }); yy += L.tlh; });
  if (L.tLines.length && L.bLines.length) yy += 6 - L.ts * 0.8 + L.bs * 0.8;
  else if (!L.tLines.length) yy += L.bs * 0.8 - L.ts * 0.8;
  L.bLines.forEach((lines) => { lines.forEach((ln) => { s += t(tx, yy, esc(ln), { size: L.bs, fill: st.bfill || C.ink, anchor, weight: c.bweight || 400 }); yy += L.blh; }); yy += L.gap; });
  return s;
}

// Block builders. Each returns {h, draw(y)}.
export const row = (cards, { arrows = false, gap, widths, label } = {}) => ({
  h: 0,
  build(x0, width) {
    const g = gap ?? (arrows ? 46 : 16);
    const n = cards.length;
    const ws = widths || cards.map(() => (width - g * (n - 1)) / n);
    const h = Math.max(...cards.map((c, i) => cardH(ws[i], c)));
    return {
      h,
      draw: (y) => {
        let s = '', x = x0;
        cards.forEach((c, i) => {
          s += card(x, y, ws[i], c, h);
          if (arrows && i < n - 1) s += arrow(x + ws[i] + 6, y + h / 2, x + ws[i] + g - 6, y + h / 2);
          x += ws[i] + g;
        });
        return s;
      },
    };
  },
});
// downward arrow(s) between blocks. labels: optional text beside the arrow
export const down = (label, { h = 46, x, left = false } = {}) => ({
  isArrow: true,
  build(x0, width) {
    return {
      h,
      draw: (y) => {
        const cx = x ?? x0 + width / 2;
        return arrow(cx, y + 4, cx, y + h - 4) + (label ? t(left ? cx - 18 : cx + 18, y + h / 2 + 6, esc(label), { size: 16, weight: 600, fill: C.muted, anchor: left ? 'end' : 'start' }) : '');
      },
    };
  },
});
// several down arrows spread across the width (aligned to the centres of an n-card row)
export const downMany = (n, { h = 46, gap = 16 } = {}) => ({
  isArrow: true,
  build(x0, width) {
    return {
      h,
      draw: (y) => {
        const cw = (width - gap * (n - 1)) / n;
        let s = '';
        for (let i = 0; i < n; i++) { const cx = x0 + i * (cw + gap) + cw / 2; s += arrow(cx, y + 4, cx, y + h - 4); }
        return s;
      },
    };
  },
});
export const banner = (c) => ({
  build(x0, width) {
    const h = cardH(width, c);
    return { h, draw: (y) => card(x0, y, width, c, h) };
  },
});
export const gapY = (h) => ({ isArrow: true, build: () => ({ h, draw: () => '' }) });
// small key line: items [{style, label}]
export const key = (items) => ({
  build(x0, width) {
    return {
      h: 28,
      draw: (y) => {
        let x = x0, s = '';
        for (const it of items) {
          s += `<rect x="${x}" y="${y + 2}" width="26" height="18" rx="4" fill="${it.style.fill}" stroke="${it.style.edge}" stroke-width="2.5"/>` + t(x + 34, y + 17, esc(it.label), { size: 16, weight: 600 });
          x += 34 + tw(it.label, 16, 600) + 30;
        }
        return s;
      },
    };
  },
});

// Assemble a figure. blocks: array of block objects above.
export function figure(title, subtitle, blocks, { x0 = 30, minBottom = 24 } = {}) {
  const width = W - 2 * x0;
  let y = subtitle ? 118 : 92;
  let body = '';
  for (const b of blocks) {
    const r = b.build(x0, width);
    body += r.draw(Math.round(y));
    y += r.h + (b.isArrow ? 0 : 12);
  }
  const H = Math.ceil(y + minBottom);
  return svg(W, H, esc(title), body, subtitle ? esc(subtitle) : undefined);
}

// A line of plain text (e.g. a section label) between blocks.
export const label = (s, { size = 18, weight = 700, fill = C.muted, center = true, h = 44 } = {}) => ({
  isArrow: true,
  build(x0, width) {
    return { h, draw: (y) => t(center ? x0 + width / 2 : x0, y + h - 14, esc(s), { size, weight, fill, anchor: center ? 'middle' : 'start' }) };
  },
});
