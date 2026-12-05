import { fig, C, T, arrow, TOP } from './_igcse-ict-helpers.mjs';
export const slug = 'cambridge-igcse-ict-0417-headers-and-footers';
export const figures = [fig({
  name: '01-tab-positions', after: '### Worked example: checking the right tab position',
  title: 'Header alignment: tab stops',
  alt: 'A page with a margin on each side and the text width between them. A header row shows three items: one starting at the left margin, one centred on the centre tab at half the text width, and one ending at the right tab at the full text width.',
  caption: 'Aligning header items: centre tab at half the text width, right tab at the full text width.',
}, () => {
  const px = 20, pw = 860, k = pw / 21;           // px per cm
  const ml = 2.5 * k, tw = 16 * k;
  const top = TOP + 4;
  let s = `<rect x="${px}" y="${top}" width="${pw}" height="226" rx="6" fill="${C.panel}" stroke="${C.panelEdge}" stroke-width="2.5"/>`;
  s += `<rect x="${px + ml}" y="${top}" width="${tw}" height="226" fill="${C.tealLight}" opacity="0.55"/>`;
  s += `<line x1="${px + ml}" y1="${top}" x2="${px + ml}" y2="${top + 226}" stroke="${C.tealDark}" stroke-width="2.5" stroke-dasharray="6 6"/>`;
  s += `<line x1="${px + ml + tw}" y1="${top}" x2="${px + ml + tw}" y2="${top + 226}" stroke="${C.tealDark}" stroke-width="2.5" stroke-dasharray="6 6"/>`;
  const by = top + 36, bh = 40;
  const lx = px + ml, cx = px + ml + tw / 2, rx = px + ml + tw;
  s += `<rect x="${lx}" y="${by}" width="150" height="${bh}" rx="6" fill="${C.sand}" stroke="${C.olive}" stroke-width="2.5"/>` + T(lx + 75, by + 26, 'Left item', { size: 17, weight: 700, anchor: 'middle' });
  s += `<rect x="${cx - 75}" y="${by}" width="150" height="${bh}" rx="6" fill="${C.sand}" stroke="${C.olive}" stroke-width="2.5"/>` + T(cx, by + 26, 'Centred item', { size: 17, weight: 700, anchor: 'middle' });
  s += `<rect x="${rx - 150}" y="${by}" width="150" height="${bh}" rx="6" fill="${C.sand}" stroke="${C.olive}" stroke-width="2.5"/>` + T(rx - 75, by + 26, 'Right item', { size: 17, weight: 700, anchor: 'middle' });
  // tab markers
  const my = by + bh + 38;
  [[lx, 'Left margin'], [cx, 'Centre tab: half text width'], [rx, 'Right tab: full text width']].forEach(([x, lab], i) => {
    s += `<line x1="${x}" y1="${by + bh + 4}" x2="${x}" y2="${my - 18}" stroke="${C.ink}" stroke-width="2.5"/>`;
    s += `<path d="M${x - 8},${my - 8} L${x + 8},${my - 8} L${x},${my - 24} z" fill="${C.ink}" transform="translate(0,2)"/>`;
    s += T(i === 0 ? x + 10 : i === 2 ? x - 10 : x, my + 22, lab, { size: 17, weight: 700, anchor: i === 0 ? 'start' : i === 2 ? 'end' : 'middle' });
  });
  // width dimension line
  const dy = top + 192;
  s += arrow(px + ml + 4, dy, px + ml + tw - 4, dy, { w: 2.5 });
  s += arrow(px + ml + tw - 4, dy, px + ml + 4, dy, { w: 2.5 });
  s += T(cx, dy - 8, 'Text width', { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark });
  
  
  s += T(450, top + 226 + 34, 'Margins on both sides; header tab stops sit inside the text width', { size: 17, anchor: 'middle', fill: C.muted });
  return { svg: s, h: top + 226 + 46 };
})];
