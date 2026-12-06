// Figure for OxfordAQA A-level Chemistry 9620 3.1.10.3 Kw: Kw and pH of pure water at 10, 25 and 40 C (notes' table).
import { C, t, tc, rect, finish, arrow, line, dash } from './_oxa-chem-g2-helpers.mjs';
export const slug = 'oxfordaqa-a-level-chemistry-9620-oxfordaqa-a-level-chemistry-3-1-10-3';
function fig() {
  const o = [];
  o.push(rect(50, 110, 800, 520, '#ffffff', C.panelEdge, 2.5, 14));
  const x0 = 150, y0 = 520, W = 600, H = 300;
  const X = (T) => x0 + ((T - 0) / 50) * W, Y = (p) => y0 - ((p - 6.5) / 1.0) * H;
  o.push(arrow(x0, y0, x0 + W + 40, y0, { w: 3 })); o.push(arrow(x0, y0, x0, y0 - H - 30, { w: 3 }));
  o.push(tc(x0 + W / 2, y0 + 62, 'Temperature / °C', { size: 17, weight: 700 }));
  o.push(`<text x="${x0 - 70}" y="${y0 - H / 2}" font-size="17" font-weight="700" fill="${C.ink}" text-anchor="middle" transform="rotate(-90 ${x0 - 70} ${y0 - H / 2})">pH of pure water</text>`);
  const pts = [[10, 7.27, '2.92 × 10^−15^'], [25, 7.00, '1.00 × 10^−14^'], [40, 6.77, '2.92 × 10^−14^']];
  [7.0, 7.2, 6.8, 6.6].forEach((p) => { o.push(line(x0 - 8, Y(p), x0, Y(p), C.ink, 2.5)); o.push(t(x0 - 48, Y(p) + 6, p.toFixed(1), { size: 15 })); });
  o.push(dash(x0, Y(7), x0 + W, Y(7), C.panelEdge, 2));
  let d = ''; pts.forEach(([T, p], i) => { d += `${i ? ' L' : 'M'}${X(T)},${Y(p)}`; });
  o.push(`<path d="${d}" fill="none" stroke="${C.tealDark}" stroke-width="4"/>`);
  pts.forEach(([T, p, kw], i) => {
    o.push(line(X(T), y0, X(T), y0 + 10, C.ink, 3)); o.push(tc(X(T), y0 + 34, String(T), { size: 17, weight: 700 }));
    o.push(`<circle cx="${X(T)}" cy="${Y(p)}" r="10" fill="${C.mustard}" stroke="${C.ink}" stroke-width="2.5"/>`);
    const dy = i === 0 ? -52 : 40, ax_ = i === 0 ? X(T) : X(T) - 24, an = i === 0 ? 'middle' : 'end';
    o.push(t(ax_, Y(p) + dy, `pH ${p.toFixed(2)}`, { size: 18, weight: 700, anchor: an }));
    o.push(t(ax_, Y(p) + dy + 24, `Kw = ${kw}`, { size: 15, fill: C.muted, anchor: an }));
  });
  o.push(tc(450, 160, 'Kw rises with temperature, so the pH of pure water falls, but it stays neutral:', { size: 17 }));
  o.push(tc(450, 186, '[H⁺] = [OH⁻] at every temperature', { size: 17, weight: 700, fill: C.tealDark }));
  return finish(o, 650, 'Kw and the pH of pure water', ['Kw in mol² dm⁻⁶. In pure water [H⁺] = √Kw. The ionisation of water is endothermic, so heating moves the equilibrium to the right and raises Kw.']);
}
export const figures = [{ name: '01-kw-pure-water', after: '## How Kw varies with temperature', svg: fig(),
  alt: 'Graph of the pH of pure water against temperature. At 10 degrees Celsius Kw is 2.92 times 10 to the minus 15 and pH is 7.27. At 25 degrees Kw is 1.00 times 10 to the minus 14 and pH is 7.00. At 40 degrees Kw is 2.92 times 10 to the minus 14 and pH is 6.77. Pure water is neutral at every temperature because hydrogen ion and hydroxide ion concentrations are equal.',
  caption: 'Pure water: Kw rises with temperature (2.92 × 10⁻¹⁵, 1.00 × 10⁻¹⁴, 2.92 × 10⁻¹⁴ mol² dm⁻⁶) so pH falls (7.27, 7.00, 6.77) but it stays neutral.' }];
