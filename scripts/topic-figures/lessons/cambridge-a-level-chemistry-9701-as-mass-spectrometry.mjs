// Figure for Cambridge A Level Chemistry 9701 (AS), Mass spectrometry: M and M+2 patterns for chlorine and bromine (notes table).
import { C, t, tc, finish } from './_cam-chem-helpers.mjs';
export const slug = 'cambridge-a-level-chemistry-9701-as-mass-spectrometry';
function fig() {
  const o = [];
  const pan = [['1 Cl', ['M', 'M+2'], [3, 1], '3 : 1', C.tealDark], ['1 Br', ['M', 'M+2'], [1, 1], '1 : 1', C.blue], ['2 Cl', ['M', 'M+2', 'M+4'], [9, 6, 1], '9 : 6 : 1', C.tealDark], ['2 Br', ['M', 'M+2', 'M+4'], [1, 2, 1], '1 : 2 : 1', C.blue]];
  const base = 360, H = 190;
  pan.forEach(([title, labs, vals, ratio, col], i) => {
    const px = 50 + i * 205, mx = Math.max(...vals);
    o.push(`<rect x="${px}" y="105" width="190" height="320" rx="12" fill="#fff" stroke="${C.panelEdge}" stroke-width="2.5"/>`);
    o.push(tc(px + 95, 140, title, { size: 20, weight: 700, fill: col }));
    o.push(tc(px + 95, 168, ratio, { size: 17, weight: 700 }));
    o.push(`<line x1="${px + 12}" y1="${base}" x2="${px + 178}" y2="${base}" stroke="${C.ink}" stroke-width="2.5"/>`);
    const bw = 30, gap = 14, tot = vals.length * bw + (vals.length - 1) * gap, sx = px + 95 - tot / 2;
    vals.forEach((v, j) => {
      const h = (v / mx) * 150, x = sx + j * (bw + gap);
      o.push(`<rect x="${x}" y="${base - h}" width="${bw}" height="${h}" fill="${col}" opacity="0.85"/>`);
      o.push(tc(x + bw / 2, base + 22, labs[j], { size: 13.5, weight: 700 }));
    });
  });
  return finish(o, 440, 'Halogen isotope patterns in mass spectra', ['Peak heights in the molecular ion region show how many Cl or Br atoms are present. Fragment ions that still contain the halogen show the same pattern, two mass units apart.']);
}
export const figures = [{ name: '01-halogen-patterns', after: '## Chlorine and bromine: the [M+2]⁺ peak', svg: fig(),
  alt: 'Four bar charts of peak heights. One chlorine: M to M+2 is 3 to 1. One bromine: 1 to 1. Two chlorines: M, M+2, M+4 is 9 to 6 to 1. Two bromines: 1 to 2 to 1.',
  caption: 'Molecular ion patterns for one and two chlorine or bromine atoms.' }];
