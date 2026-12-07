// Figure for Cambridge A Level Chemistry 9701 (AS), Metallic bonding: melting points explained by charge and size (notes table).
import { C, t, tc, finish } from './_cam-chem-helpers.mjs';
export const slug = 'cambridge-a-level-chemistry-9701-as-metallic-bonding';
function fig() {
  const o = [];
  const base = 400, k = 0.3;
  const grp = [[50, 'Na → Mg → Al: charge and electrons increase', [['Na', 98, '1+, 1 e⁻'], ['Mg', 650, '2+, 2 e⁻'], ['Al', 660, '3+, 3 e⁻']], C.tealDark], [480, 'Li → Na → K: same charge, larger ions', [['Li', 181, '1+, 1 e⁻'], ['Na', 98, '1+, 1 e⁻'], ['K', 63, '1+, 1 e⁻']], C.blue]];
  grp.forEach(([x0, title, bars, col]) => {
    o.push(`<rect x="${x0}" y="105" width="370" height="365" rx="12" fill="#fff" stroke="${C.panelEdge}" stroke-width="2.5"/>`);
    o.push(tc(x0 + 185, 132, title, { size: 15, weight: 700, fill: col }));
    o.push(`<line x1="${x0 + 20}" y1="${base}" x2="${x0 + 350}" y2="${base}" stroke="${C.ink}" stroke-width="2.5"/>`);
    bars.forEach(([n, v, lab], i) => {
      const x = x0 + 40 + i * 105, h = v * k;
      o.push(`<rect x="${x}" y="${base - h}" width="70" height="${h}" fill="${col}" opacity="0.85"/>`);
      o.push(tc(x + 35, base - h - 8, v + ' °C', { size: 15, weight: 700 }));
      o.push(tc(x + 35, base + 22, n, { size: 17, weight: 700 }));
      o.push(tc(x + 35, base + 40, lab, { size: 13.5 }));
    });
  });
  return finish(o, 490, 'Melting points and the strength of metallic bonding', ['Attraction is stronger with a higher ion charge, more delocalised electrons per atom and a smaller ion. Across Period 3 the jump from Na to Mg is large and the rise from Mg to Al is small.']);
}
export const figures = [{ name: '01-melting-points', after: '## What makes metallic bonding stronger', svg: fig(),
  alt: 'Two bar charts of melting points. Na 98, Mg 650, Al 660 degrees Celsius, with ions 1+, 2+, 3+ and 1, 2, 3 delocalised electrons. Li 181, Na 98, K 63 degrees Celsius, all 1+ with one delocalised electron but increasingly large ions.',
  caption: 'Melting points: higher charge and more delocalised electrons strengthen the bond; larger ions weaken it.' }];
