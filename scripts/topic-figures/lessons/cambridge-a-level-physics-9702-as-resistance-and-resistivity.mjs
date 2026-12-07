import { C, svg, panel, t, rt, ray, dash, dot, line, make, poly } from '../cam-phys-helpers.mjs';
const { slug, figures, add } = make('cambridge-a-level-physics-9702-as-resistance-and-resistivity');
export { slug, figures };
{
  let b = '';
  const defs = `<defs><marker id="ah" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${C.ink}"/></marker></defs>`;
  b += defs;
  const specs = [
    ['Metal at constant temperature', (x) => x, 'straight line through the origin', 'constant resistance'],
    ['Filament lamp', (x) => Math.sign(x) * Math.pow(Math.abs(x), 0.55), 'curve flattens as |V| increases', 'resistance increases'],
    ['Semiconductor diode', (x) => (x < 0.5 ? 0.03 * x : 0.015 + (x - 0.5) * 3.4), 'near-zero current in reverse;', 'steep rise above about 0.5–0.7 V'],
  ];
  specs.forEach(([title, f, l1, l2], i) => {
    const px = 30 + i * 285, cx = px + 135, cy = 320;
    b += panel(px, 100, 270, 440);
    b += t(px + 135, 138, title, { size: 16, weight: 700, anchor: 'middle' });
    b += `<line x1="${cx - 112}" y1="${cy}" x2="${cx + 118}" y2="${cy}" stroke="${C.ink}" stroke-width="2.5" marker-end="url(#ah)"/><line x1="${cx}" y1="${cy + 120}" x2="${cx}" y2="${cy - 130}" stroke="${C.ink}" stroke-width="2.5" marker-end="url(#ah)"/>`;
    b += t(cx + 114, cy + 24, 'V', { size: 17, weight: 700, anchor: 'end' }) + t(cx + 12, cy - 122, 'I', { size: 17, weight: 700 });
    const pts = []; for (let x = -1; x <= 1.0001; x += 0.02) { const y = f(x); if (y <= 1 && y >= -1) pts.push([cx + x * 100, cy - y * 105]); }
    b += poly(pts, C.rust, 4.5);
    b += t(px + 135, 470, l1, { size: 14, anchor: 'middle' }) + t(px + 135, 492, l2, { size: 14, weight: 700, anchor: 'middle' });
  });
  add('01-iv-characteristics',
    svg(900, 580, 'I-V characteristics', b),
    'Three current-voltage graphs. A metal at constant temperature gives a straight line through the origin. A filament lamp gives a symmetrical curve that flattens as the size of the voltage increases. A semiconductor diode has almost no current in reverse and a steep rise above a threshold forward voltage.',
    'I–V characteristics: a metal at constant temperature is a straight line through the origin; a filament lamp is a symmetrical curve that flattens; a diode conducts almost nothing in reverse and rises steeply above about 0.5–0.7 V.',
    '## The three characteristics, described precisely');
}
