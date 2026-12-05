import { C, svg, panel, t, line, dash, poly, curve, rt, make } from '../oxa-phys-helpers.mjs';
const { slug, figures, add } = make('oxfordaqa-a-level-physics-9630-ideal-gases');
export { slug, figures };

{
  const pw = 270, ph = 430, top = 110;
  const axesAt = (ox, oy, w, h, xl, yl, xlx = 0) => `<line x1="${ox}" y1="${oy}" x2="${ox + w}" y2="${oy}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/><line x1="${ox}" y1="${oy}" x2="${ox}" y2="${oy - h}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>` + t(ox + w - 2, oy + 28, xl, { size: 18, weight: 700, anchor: 'end' }) + t(ox + 10, oy - h - 6, yl, { size: 18, weight: 700 });
  let b = panel(30, top, pw, ph) + panel(315, top, pw, ph) + panel(600, top, pw, ph);
  // 1: p against 1/V, straight line through origin
  { const ox = 70, oy = 420;
    b += t(165, top + 32, 'Boyle: p against 1/V', { size: 17, weight: 700, anchor: 'middle' });
    b += axesAt(ox, oy, 215, 215, '1/V', 'p');
    b += line(ox, oy, ox + 185, oy - 175, C.rust, 5);
    b += t(165, top + ph - 32, 'Fixed mass, constant T:', { size: 15, anchor: 'middle', fill: C.muted }) + t(165, top + ph - 12, 'p ∝ 1/V', { size: 15, anchor: 'middle', fill: C.muted }); }
  // 2: V against theta, extrapolated to -273
  { const ox = 490, oy = 420;
    const x273 = ox - 130; // -273 degC
    b += t(450, top + 32, 'Charles: V against θ', { size: 17, weight: 700, anchor: 'middle' });
    b += `<line x1="${x273 - 20}" y1="${oy}" x2="${ox + 80}" y2="${oy}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/><line x1="${ox}" y1="${oy + 0}" x2="${ox}" y2="${oy - 215}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`;
    b += t(ox + 78, oy + 28, 'θ / °C', { size: 18, weight: 700, anchor: 'end' }) + t(ox + 10, oy - 221, 'V', { size: 18, weight: 700 });
    const sl = 1.2; // px per px
    b += dash(x273, oy, ox, oy - (ox - x273) * sl, C.rust, 4.5);
    b += line(ox, oy - (ox - x273) * sl, ox + 40, oy - (ox + 40 - x273) * sl, C.rust, 5);
    b += line(x273, oy - 8, x273, oy + 8, C.ink, 3) + t(x273, oy + 28, '−273', { size: 16, weight: 700, anchor: 'middle' });
    b += t(450, top + ph - 52, 'Fixed mass, constant p:', { size: 15, anchor: 'middle', fill: C.muted }) + t(450, top + ph - 32, 'extrapolates to V = 0 at', { size: 15, anchor: 'middle', fill: C.muted }) + t(450, top + ph - 12, 'absolute zero, about −273 °C', { size: 15, anchor: 'middle', fill: C.muted }); }
  // 3: isotherms
  { const ox = 640, oy = 420;
    b += t(735, top + 32, 'Isotherms on a p–V graph', { size: 17, weight: 700, anchor: 'middle' });
    b += axesAt(ox, oy, 215, 215, 'V', 'p');
    const iso = (c, col) => { const a = []; for (let x = 40; x <= 205; x += 3) a.push([ox + x, oy - c / x]); return poly(a, col, 4.5); };
    b += iso(4200, C.tealDark) + iso(7600, C.rust);
    b += t(ox + 120, oy - 100, 'higher T', { size: 15, weight: 700, fill: C.rust }) + t(ox + 105, oy - 8, 'lower T', { size: 14, weight: 700, fill: C.tealDark });
    b += t(735, top + ph - 32, 'Higher temperature: further', { size: 15, anchor: 'middle', fill: C.muted }) + t(735, top + ph - 12, 'from the origin', { size: 15, anchor: 'middle', fill: C.muted }); }
  add('01-gas-law-graphs',
    svg(900, 570, 'Gas law graphs', b),
    'Three graphs for a fixed mass of ideal gas. Boyle: a graph of p against 1/V is a straight line through the origin. Charles: a graph of V against temperature in degrees Celsius is a straight line that, extrapolated, reaches V = 0 at absolute zero, about −273 °C. Isotherms on a p–V graph are curves; the curve for a higher temperature lies further from the origin.',
    'Gas law graphs for a fixed mass of gas: p against 1/V is a straight line, V against θ extrapolates to absolute zero at about −273 °C, and isotherms at higher temperature lie further from the origin.',
    '## Reading the gas law graphs');
}
