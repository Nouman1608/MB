import { C, svg, panel, t, line, poly, curve, baseAxes, dash, make } from '../oxa-phys-helpers.mjs';
const { slug, figures, add } = make('oxfordaqa-a-level-physics-9630-current-voltage-characteristics-oxfordaqa');
export { slug, figures };

{
  // each panel: axes through the centre (V horizontal, I vertical), x range -1..1, y range -1..1
  const pw = 270, ph = 395, top = 110;
  const pts = (f, x0 = -1, x1 = 1, n = 100) => { const a = []; for (let i = 0; i <= n; i++) { const x = x0 + ((x1 - x0) * i) / n; a.push([x, f(x)]); } return a; };
  let b = '';
  const draw = (px, title, f, notes, thr) => {
    const cx = px + pw / 2, cy = top + ph / 2 - 5, S = 100;
    let s = panel(px, top, pw, ph) + t(cx, top + 32, title, { size: 19, weight: 700, anchor: 'middle' });
    s += `<line x1="${px + 18}" y1="${cy}" x2="${px + pw - 18}" y2="${cy}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`;
    s += `<line x1="${cx}" y1="${cy + 100}" x2="${cx}" y2="${top + 62}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`;
    s += t(px + pw - 22, cy - 12, 'V', { size: 18, weight: 700, anchor: 'end' }) + t(cx + 12, top + 76, 'I', { size: 18, weight: 700 });
    s += poly(pts(f).map(([x, y]) => [cx + x * S, cy - y * S]), C.rust, 4.5);
    if (thr) s += line(cx + thr * S, cy - 6, cx + thr * S, cy + 6, C.ink, 2.5) + t(cx + thr * S + 6, cy + 28, 'threshold', { size: 15, weight: 700, anchor: 'start' });
    notes.forEach((n, i) => { s += t(cx, top + ph - 64 + i * 21, n, { size: 16, anchor: 'middle', fill: i === 0 ? C.ink : C.muted, weight: i === 0 ? 700 : 400 }); });
    return s;
  };
  b += draw(30, 'Ohmic conductor', (x) => 0.85 * x, ['Straight line through origin', 'Constant resistance', 'Symmetrical']);
  b += draw(315, 'Filament lamp', (x) => Math.sign(x) * Math.log(1 + 5 * Math.abs(x)) / Math.log(6) * 0.9, ['S-shape, symmetrical', 'Resistance increases as V', 'increases']);
  const vt = 0.35;
  b += draw(600, 'Semiconductor diode', (x) => (x < vt ? (x < 0 ? -0.01 : 0) : Math.min(0.95, 0.95 * (Math.exp(5.2 * (x - vt)) - 1) / (Math.exp(5.2 * (1 - vt)) - 1))), ['Not symmetrical', 'Very high R in reverse;', 'falls sharply above threshold'], vt);
  add('01-three-characteristics',
    svg(900, 530, 'The three I–V characteristics', b),
    'Three graphs of current I against potential difference V. Ohmic conductor: a straight line through the origin, constant resistance. Filament lamp: an S-shaped symmetrical curve that bends towards the V axis, so resistance increases as V increases. Semiconductor diode: not symmetrical, almost no current in reverse or below the threshold pd, then a steep rise, so resistance is very high in reverse and falls sharply above the threshold.',
    'Current–voltage characteristics of an ohmic conductor, a filament lamp and a semiconductor diode, with I on the vertical axis.',
    '## The three characteristics');
}
