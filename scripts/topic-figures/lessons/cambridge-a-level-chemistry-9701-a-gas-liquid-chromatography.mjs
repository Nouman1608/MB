// Figure for Cambridge A Level Chemistry 9701, Gas-liquid chromatography: peak areas of triangular peaks (mini-example in the notes).
import { C, t, tc, arrow, finish, poly } from './_cam-chem-helpers.mjs';
export const slug = 'cambridge-a-level-chemistry-9701-a-gas-liquid-chromatography';
function fig() {
  const o = [];
  const base = 400, hs = 30; // 30 px per height unit; 0.1 min = 40 px
  const tri = (x0, wmin, h, fill, name, nm) => {
    const w = wmin * 400, x1 = x0 + w;
    o.push(`<polygon points="${x0},${base} ${x0 + w / 2},${base - h * hs} ${x1},${base}" fill="${fill}" stroke="${C.ink}" stroke-width="3" stroke-linejoin="round"/>`);
    o.push(`<line x1="${x0}" y1="${base + 22}" x2="${x1}" y2="${base + 22}" stroke="${C.ink}" stroke-width="2.5" marker-start="url(#ah)" marker-end="url(#ah)"/>`);
    o.push(tc(x0 + w / 2, base + 50, 'base ' + wmin + ' min', { size: 16 }));
    o.push(`<line x1="${x1 + 14}" y1="${base}" x2="${x1 + 14}" y2="${base - h * hs}" stroke="${C.ink}" stroke-width="2.5" marker-start="url(#ah)" marker-end="url(#ah)"/>`);
    o.push(t(x1 + 24, base - h * hs / 2 + 6, 'height ' + h.toFixed(1), { size: 16 }));
    o.push(tc(x0 + w / 2, base - h * hs - 42, name, { size: 17, weight: 700 }));
    o.push(tc(x0 + w / 2, base - h * hs - 18, nm, { size: 15 }));
  };
  tri(230, 0.2, 6.0, '#d9e4f3', 'Peak 1', '½ × 0.2 × 6.0 = 0.60');
  tri(470, 0.4, 4.5, C.tealLight, 'Peak 2', '½ × 0.4 × 4.5 = 0.90');
  o.push(arrow(110, base, 800, base, { w: 3 })); o.push(arrow(110, base, 110, 150, { w: 3 }));
  o.push(tc(455, base + 84, 'time / min', { size: 17, weight: 700 }));
  o.push(`<text x="82" y="275" font-size="16" font-weight="700" fill="${C.ink}" text-anchor="middle" transform="rotate(-90 82 275)">detector response</text>`);
  o.push(t(840, 150, 'areas: 0.60 + 0.90 = 1.50', { size: 17, weight: 700, anchor: 'end' }));
  o.push(t(840, 176, 'peak 1 = 40.0%, peak 2 = 60.0%', { size: 17, weight: 700, fill: C.rust, anchor: 'end' }));
  return finish(o, base + 104, 'Percentage composition from peak areas', ['% of X = area of peak X ÷ total area × 100. Heights alone would wrongly suggest 57% and 43%, because the peaks have different widths.']);
}
export const figures = [{ name: '01-peak-areas', after: '## Percentage composition from peak areas', svg: fig(),
  alt: 'Chromatogram with two triangular peaks. Peak 1 has base 0.2 min and height 6.0, area 0.60. Peak 2 has base 0.4 min and height 4.5, area 0.90. Total 1.50, so peak 1 is 40.0 per cent and peak 2 is 60.0 per cent.',
  caption: 'Triangular peaks: area = ½ × base × height; areas 0.60 and 0.90 give 40.0% and 60.0% (heights alone would mislead).' }];
