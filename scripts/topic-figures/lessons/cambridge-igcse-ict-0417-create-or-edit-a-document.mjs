import { fig, C, T, card, TOP } from './_igcse-ict-helpers.mjs';
export const slug = 'cambridge-igcse-ict-0417-create-or-edit-a-document';

// Text lines drawn as grey bars; each line is [x0, x1] segments avoiding the object.
function panelDraw(x, y, w, kind) {
  const h = 230;
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${C.panel}" stroke="${C.panelEdge}" stroke-width="2.5"/>`;
  const px = x + 20, pw = w - 40, top = y + 20, lh = 20, n = 10;
  const ox = x + w / 2, oy = top + 5 * lh - 2;      // object centre
  const bar = (a, b, ly) => (b - a > 6 ? `<rect x="${a}" y="${ly}" width="${b - a}" height="9" rx="3" fill="#b9c4c2"/>` : '');
  let obj = '';
  if (kind === 'tight') obj = `<ellipse cx="${ox}" cy="${oy}" rx="46" ry="46" fill="${C.sand}" stroke="${C.olive}" stroke-width="2.5"/>`;
  else obj = `<rect x="${ox - 46}" y="${oy - 36}" width="92" height="72" fill="${C.sand}" stroke="${C.olive}" stroke-width="2.5"/>`;
  for (let i = 0; i < n; i++) {
    const ly = top + i * lh;
    const mid = ly + 4.5;
    if (kind === 'ab') {
      if (mid > oy - 40 && mid < oy + 40) continue;
      s += bar(px, px + pw, ly);
    } else if (kind === 'square') {
      if (mid > oy - 42 && mid < oy + 42) { s += bar(px, ox - 56, ly) + bar(ox + 56, px + pw, ly); } else s += bar(px, px + pw, ly);
    } else {
      const dy = Math.abs(mid - oy);
      if (dy < 52) { const half = Math.sqrt(Math.max(0, 52 * 52 - dy * dy)) + 6; s += bar(px, ox - half, ly) + bar(ox + half, px + pw, ly); } else s += bar(px, px + pw, ly);
    }
  }
  return s + obj;
}

export const figures = [fig({
  name: '01-text-wrapping', after: '## Wrapping text around a table, chart or image',
  title: 'Text wrapping options',
  alt: 'Three panels showing grey bars for lines of text around a tan object. Above and below: text above and below the object, none beside it. Square: text flows around a rectangle enclosing the object. Tight: text follows the object\'s actual outline, shown with a round object. A note says square and tight are identical for a rectangular image.',
  caption: 'Above and below, square and tight wrapping. Grey bars stand for lines of text.',
}, () => {
  const pw = 270, gap = 25, y = TOP + 4;
  let s = '';
  const items = [['ab', 'Above and below', 'Text above and below the object, none beside it'], ['square', 'Square', 'Text flows around a rectangle enclosing the object'], ['tight', 'Tight', "Text follows the object's actual outline"]];
  items.forEach(([k, a, b], i) => {
    const x = 20 + i * (pw + gap);
    s += panelDraw(x, y, pw, k);
    s += card(x, y + 244, pw, a, b, { h: 116, size: 17, align: 'center', fill: C.tealLight, edge: C.tealDark }).svg;
  });
  const by = y + 244 + 116 + 36;
  s += T(450, by, 'Square and tight are identical for a rectangular image; tight differs for irregular shapes.', { size: 17, anchor: 'middle', fill: C.muted });
  return { svg: s, h: by + 8 };
})];
