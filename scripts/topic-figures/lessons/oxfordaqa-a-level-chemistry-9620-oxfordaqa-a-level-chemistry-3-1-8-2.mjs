// Figure for OxfordAQA A-level Chemistry 9620 3.1.8.2 Gibbs free-energy: dG against T for the four sign combinations (notes' table).
import { C, t, tc, rect, finish, arrow, dash, circ } from './_oxa-chem-g2-helpers.mjs';
export const slug = 'oxfordaqa-a-level-chemistry-9620-oxfordaqa-a-level-chemistry-3-1-8-2';
function fig() {
  const o = [];
  o.push(rect(50, 110, 800, 540, '#ffffff', C.panelEdge, 2.5, 14));
  const x0 = 150, W = 600, z = 480;
  const ln = (a, b, col) => `<line x1="${x0}" y1="${z - a}" x2="${x0 + W}" y2="${z - b}" stroke="${col}" stroke-width="4.5" stroke-linecap="round"/>`;
  o.push(`<rect x="${x0}" y="${z}" width="${W}" height="130" fill="${C.tealDark}" fill-opacity="0.10"/>`);
  o.push(arrow(x0, z, x0 + W + 40, z, { w: 3 })); o.push(arrow(x0, z + 130, x0, 290, { w: 3 }));
  o.push(t(x0 + W + 44, z + 22, 'T / K', { size: 17, weight: 700 }));
  o.push(t(x0 + 26, 306, 'ΔG', { size: 18, weight: 700 }));
  o.push(t(x0 + 10, z + 118, 'ΔG ≤ 0: feasible', { size: 15, weight: 700, fill: C.tealDark }));
  const L = [
    { a: -50, b: -130, c: C.ink, k: 'ΔH −, ΔS +', d: 'feasible at all temperatures', ey: 0 },
    { a: 50, b: 130, c: C.rust, k: 'ΔH +, ΔS −', d: 'feasible at no temperature' },
    { a: 130, b: -120, c: C.tealDark, k: 'ΔH +, ΔS +', d: 'feasible above T = ΔH/ΔS' },
    { a: -60, b: 140, c: C.blue, k: 'ΔH −, ΔS −', d: 'feasible below T = ΔH/ΔS' },
  ];
  L.forEach((l, i) => {
    o.push(ln(l.a, l.b, l.c));
    const ky = 160 + i * 28;
    o.push(`<line x1="90" y1="${ky - 5}" x2="130" y2="${ky - 5}" stroke="${l.c}" stroke-width="4.5"/>`);
    o.push(t(142, ky, l.k + ':', { size: 16, weight: 700 })); o.push(t(262, ky, l.d, { size: 16 }));
    if (l.a * l.b < 0) { const u = Math.abs(l.a) / (Math.abs(l.a) + Math.abs(l.b)); o.push(circ(x0 + u * W, z, 7, l.c, C.ink, 2)); }
  });
  return finish(o, 670, 'ΔG against temperature', ['ΔG = ΔH − TΔS: each line has intercept ΔH at T = 0 and gradient −ΔS. A line crosses ΔG = 0 at T = ΔH/ΔS, the feasibility temperature.']);
}
export const figures = [{ name: '01-dg-against-t', after: '## How ∆G varies with temperature: graphs', svg: fig(),
  alt: 'Graph of delta G against temperature showing four straight lines. With delta H negative and delta S positive the line stays below zero, so the reaction is feasible at all temperatures. With delta H positive and delta S negative the line stays above zero, so it is never feasible. With both positive the line slopes down and crosses zero at T equals delta H over delta S, feasible above that temperature. With both negative the line slopes up and crosses zero at the same expression, feasible below that temperature.',
  caption: 'ΔG against T for the four sign combinations of ΔH and ΔS; crossings with ΔG = 0 mark T = ΔH/ΔS.' }];
