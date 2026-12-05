// Cambridge IGCSE Biology 0610 7.5: a villus with its parts labelled (Extended).
import { C, svg, t, lab, SLUG } from '../cambridge-igcse-biology-helpers.mjs';
export const slug = SLUG + 'absorption';
export const facts = ['microvilli', 'epithelium', 'capillar', 'lacteal', 'fatty acids and glycerol', 'glucose', 'amino acids'];

function villus() {
  const cx = 380, top = 140, r = 105, base = 560;
  const outline = `M${cx - r},${base} L${cx - r},${top + r} A${r},${r} 0 0 1 ${cx + r},${top + r} L${cx + r},${base} Z`;
  let s = `<path d="${outline}" fill="${C.cream}" stroke="none"/>`;
  // microvilli: short ticks outside the outline
  const ticks = [];
  for (let y = base - 20; y > top + r; y -= 16) { ticks.push([cx - r - 8, y, cx - r - 22, y]); ticks.push([cx + r + 8, y, cx + r + 22, y]); }
  for (let a = 180; a <= 360; a += 9) { const rad = a * Math.PI / 180; const c = Math.cos(rad), si = Math.sin(rad); ticks.push([cx + (r + 8) * c, top + r + (r + 8) * si, cx + (r + 22) * c, top + r + (r + 22) * si]); }
  s += ticks.map(([a, b, c, d]) => `<line x1="${a.toFixed(1)}" y1="${b.toFixed(1)}" x2="${c.toFixed(1)}" y2="${d.toFixed(1)}" stroke="${C.tealDark}" stroke-width="3" stroke-linecap="round"/>`).join('');
  // epithelium: a band of cells around the edge
  s += `<path d="${outline}" fill="none" stroke="${C.teal}" stroke-width="16"/>`;
  s += `<path d="${outline}" fill="none" stroke="${C.tealDark}" stroke-width="2.5"/>`;
  // capillary network
  const cap = (d) => `<path d="${d}" fill="none" stroke="${C.rust}" stroke-width="5" stroke-linecap="round"/>`;
  s += cap(`M${cx - 70},${base - 4} C${cx - 95},${base - 80} ${cx - 50},${base - 150} ${cx - 75},${base - 230} S${cx - 60},${top + 130} ${cx - 45},${top + 90}`);
  s += cap(`M${cx + 70},${base - 4} C${cx + 95},${base - 80} ${cx + 50},${base - 150} ${cx + 75},${base - 230} S${cx + 60},${top + 130} ${cx + 45},${top + 90}`);
  for (const y of [base - 90, base - 180, base - 270]) s += cap(`M${cx - 78},${y} Q${cx - 55},${y - 22} ${cx - 40},${y - 8}`) + cap(`M${cx + 78},${y} Q${cx + 55},${y - 22} ${cx + 40},${y - 8}`);
  // lacteal: central tube
  s += `<path d="M${cx - 24},${base} L${cx - 24},${top + 70} A24,24 0 0 1 ${cx + 24},${top + 70} L${cx + 24},${base} Z" fill="#fffbe6" stroke="${C.olive}" stroke-width="4"/>`;
  // base (wall of the small intestine)
  s += `<rect x="${cx - r - 60}" y="${base}" width="${2 * r + 120}" height="46" fill="${C.rock}" stroke="${C.rockDark}" stroke-width="2.5"/>`;
  // labels
  s += lab(cx + r + 22, 250, 640, 255, ['microvilli'], { size: 19 });
  s += lab(cx + r - 4, 330, 640, 335, ['epithelium,', 'one cell thick'], { size: 19 });
  s += lab(cx + 74, 400, 640, 380, ['blood capillaries'], { size: 19, fill: C.rust });
  s += lab(cx + 12, 200, 640, 195, ['lacteal'], { size: 19, fill: C.olive });
  s += lab(cx + r + 40, base + 24, 640, base + 24, ['wall of the small intestine'], { size: 17 });
  return s;
}
export const figures = [{
  name: '01-villus', after: '## Structure of a villus (Extended only)',
  svg: svg(940, 700, 'A villus in the small intestine', villus(), 'Extended only: finger shape, epithelium, capillaries and a central lacteal'),
  alt: 'A finger-shaped villus rising from the wall of the small intestine. A fringe of microvilli covers the outside of the epithelium, which is one cell thick. Inside it are a network of blood capillaries and one lacteal running up the centre.',
  caption: 'A villus: microvilli on the epithelial cells, a capillary network under the epithelium and a central lacteal.',
}];
