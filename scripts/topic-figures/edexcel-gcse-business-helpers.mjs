// Layout helpers for the Edexcel GCSE Business (1BS0) revision-notes figures.
// Blocks (table, chain, callout, label, row) are laid out top to bottom by compose(); text is word-wrapped
// with a deliberately generous width estimate so nothing runs past its box.
import { C, svg, t, arrow } from './style.mjs';
import { rect } from './shapes.mjs';

export { C, svg, t, arrow, rect };
export const W = 900;
const M = 40;
export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export const est = (s, size, bold = false) => String(s).length * size * (bold ? 0.59 : 0.53);

export function wrap(s, size, maxw, bold = false) {
  const out = [];
  for (const para of String(s).split('\n')) {
    let cur = '';
    for (const w of para.split(' ')) {
      const nxt = cur ? cur + ' ' + w : w;
      if (est(nxt, size, bold) > maxw && cur) { out.push(cur); cur = w; } else cur = nxt;
    }
    out.push(cur);
  }
  return out;
}
const lines = (x, y, arr, size, lh, o = {}) => arr.map((s, i) => t(x, y + i * lh, esc(s), { size, ...o })).join('');

export const FILLS = {
  teal: [C.tealLight, C.tealDark], sand: [C.cream, C.olive], rust: ['#f6e6da', C.rust],
  blue: ['#dbe6f4', C.blue], white: ['#ffffff', C.panelEdge],
};

// table: head = array of header strings (or null), rows = array of arrays (cells: string, or {s, bold, fill, fillKey})
// cols = relative widths. firstBold makes column 0 bold. size = font size.
export function table({ head, rows, cols, size = 17, firstBold = true, headFill = C.teal, zebra = true, align = [] }) {
  return {
    render(x, w) {
      const sum = cols.reduce((a, b) => a + b, 0);
      const cw = cols.map((c) => (c / sum) * w);
      const lh = Math.round(size * 1.3), pad = 11;
      const prep = (cell, i, isHead) => {
        const o = typeof cell === 'object' && cell !== null ? cell : { s: cell };
        const bold = isHead || o.bold || (firstBold && i === 0);
        return { ...o, bold, ls: wrap(o.s, size, cw[i] - 24, bold) };
      };
      const all = [];
      if (head) all.push({ cells: head.map((c, i) => prep(c, i, true)), head: true });
      rows.forEach((r) => all.push({ cells: r.map((c, i) => prep(c, i, false)) }));
      let y = 0, o = '';
      all.forEach((r, ri) => {
        const n = Math.max(...r.cells.map((c) => c.ls.length));
        const h = n * lh + pad * 2 - 4;
        let cx = x;
        r.cells.forEach((c, i) => {
          const fill = r.head ? headFill : c.fill || (zebra && ri % 2 === 0 ? '#f1f6f5' : '#ffffff');
          o += rect(cx, y, cw[i], h, fill, C.panelEdge, 2);
          const al = align[i] || 'start';
          const tx = al === 'middle' ? cx + cw[i] / 2 : al === 'end' ? cx + cw[i] - 12 : cx + 12;
          o += lines(tx, y + pad + size * 0.85, c.ls, size, lh, { weight: c.bold ? 700 : 400, anchor: al, fill: c.color || C.ink });
          cx += cw[i];
        });
        y += h;
      });
      return { svg: o, h: y };
    },
  };
}

// chain: steps [{h, b, color}] drawn as boxes joined by arrows. dir 'h' (default) or 'v'.
export function chain({ steps, dir = 'h', size = 17, hsize = 18, gap, arrows = true }) {
  return {
    render(x, w) {
      const n = steps.length, lh = Math.round(size * 1.3);
      const g = gap || (dir === 'h' ? 46 : 36);
      const bw = dir === 'h' ? (w - (n - 1) * g) / n : w;
      const prep = steps.map((s) => ({
        hl: wrap(s.h, hsize, bw - 24, true), bl: s.b ? wrap(s.b, size, bw - 24) : [], c: FILLS[s.color || 'teal'],
      }));
      const bh = (p) => 14 + p.hl.length * (hsize + 5) + (p.bl.length ? 6 + p.bl.length * lh : 0) + 10;
      let o = '';
      if (dir === 'h') {
        const H = Math.max(...prep.map(bh));
        prep.forEach((p, i) => {
          const bx = x + i * (bw + g);
          o += rect(bx, 0, bw, H, p.c[0], p.c[1], 3, 12);
          o += lines(bx + 12, 14 + hsize * 0.85, p.hl, hsize, hsize + 5, { weight: 700 });
          o += lines(bx + 12, 14 + p.hl.length * (hsize + 5) + 6 + size * 0.8, p.bl, size, lh);
          if (i < n - 1 && arrows) o += arrow(bx + bw + 6, H / 2, bx + bw + g - 6, H / 2, { w: 3.5 });
        });
        return { svg: o, h: H };
      }
      let y = 0;
      prep.forEach((p, i) => {
        const H = bh(p);
        o += rect(x, y, bw, H, p.c[0], p.c[1], 3, 12);
        o += lines(x + 14, y + 14 + hsize * 0.85, p.hl, hsize, hsize + 5, { weight: 700 });
        o += lines(x + 14, y + 14 + p.hl.length * (hsize + 5) + 6 + size * 0.8, p.bl, size, lh);
        y += H;
        if (i < n - 1) { o += arrow(x + w / 2, y + 4, x + w / 2, y + g - 4, { w: 3.5 }); y += g; }
      });
      return { svg: o, h: y };
    },
  };
}

// callout: wrapped paragraph(s) in a coloured panel. items: strings; first is bold when head=true.
export function callout(items, { color = 'sand', size = 17, head = false } = {}) {
  return {
    render(x, w) {
      const [fill, edge] = FILLS[color];
      const lh = Math.round(size * 1.35);
      let ls = [];
      items.forEach((s, i) => wrap(s, size, w - 36, head && i === 0).forEach((l) => ls.push([l, head && i === 0])));
      const h = ls.length * lh + 26;
      let o = rect(x, 0, w, h, fill, edge, 3, 12);
      ls.forEach(([l, b], i) => { o += t(x + 18, 18 + size * 0.85 + i * lh, esc(l), { size, weight: b ? 700 : 400 }); });
      return { svg: o, h };
    },
  };
}

export const label = (s, { size = 20, anchor = 'start' } = {}) => ({
  render(x, w) { return { svg: t(anchor === 'middle' ? x + w / 2 : x, size, esc(s), { size, weight: 700, anchor }), h: size + 8 }; },
});

// row: blocks side by side with relative widths
export function row(blocks, widths, gap = 24) {
  return {
    render(x, w) {
      const sum = widths.reduce((a, b) => a + b, 0), usable = w - gap * (blocks.length - 1);
      let cx = x, H = 0, o = '';
      const r = blocks.map((b, i) => { const bw = (widths[i] / sum) * usable; const res = b.render(cx, bw); res.x = cx; cx += bw + gap; H = Math.max(H, res.h); return res; });
      r.forEach((res) => { o += `<g transform="translate(0,0)">${res.svg}</g>`; });
      return { svg: o, h: H, parts: r };
    },
  };
}

// Place each block at running y by wrapping in a translate group.
export function compose(title, blocks, { top = 90, bottom = 28, gap = 22 } = {}) {
  let y = top, o = '';
  blocks.forEach((b) => {
    const r = b.render(M, W - 2 * M);
    o += `<g transform="translate(0,${y})">${r.svg}</g>`;
    y += r.h + gap;
  });
  const H = Math.ceil(y - gap + bottom);
  return svg(W, H, esc(title), o);
}
