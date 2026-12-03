import { C, svg, panel, t, tl, line, ray, box, make } from '../aqa-a-physics-helpers.mjs';
const { slug, figures, add } = make('aqa-alevel-physics-use-of-si-units-and-their-prefixes');
export { slug, figures };

const S = (txt) => txt; // text is written with Unicode superscripts

// 01 deriving the volt, and converting compound units
{
  let s = panel(30, 110, 840, 400);
  const card = (x, y, w, h, lines, o = {}) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${o.fill || C.tealLight}" stroke="${o.edge || C.tealDark}" stroke-width="2.5"/>` + tl(x + w / 2, y + 28, lines, { size: o.size || 17, weight: 600, anchor: 'middle' }, o.lh || 26);
  s += t(260, 148, 'Derive the unit: the volt', { size: 20, weight: 700, anchor: 'middle' });
  s += card(60, 170, 400, 60, ['V = W/Q, so 1 V = 1 J ÷ 1 C'], { fill: C.cream, edge: C.olive });
  s += ray(260, 232, 260, 262, C.ink, 3.5);
  s += card(60, 264, 400, 60, ['J = kg m² s⁻²   and   C = A s']);
  s += ray(260, 326, 260, 356, C.ink, 3.5);
  s += card(60, 358, 400, 60, ['V = kg m² s⁻² ÷ (A s)'], { fill: C.cream, edge: C.olive });
  s += ray(260, 420, 260, 448, C.ink, 3.5);
  s += card(60, 450, 400, 46, ['= kg m² s⁻³ A⁻¹'], { fill: C.mustard, edge: C.ink });
  s += t(660, 148, 'Convert each part separately', { size: 20, weight: 700, anchor: 'middle' });
  const rows = [['km h⁻¹ to m s⁻¹', '1000 m ÷ 3600 s', '÷ 3.6'], ['g cm⁻³ to kg m⁻³', '10⁻³ kg ÷ 10⁻⁶ m³', '× 1000'], ['N mm⁻² to Pa', '1 N ÷ 10⁻⁶ m²', '× 10⁶'], ['mm² to m²', '(10⁻³ m)²', '× 10⁻⁶'], ['cm³ to m³', '(10⁻² m)³', '× 10⁻⁶']];
  rows.forEach(([a, b, c], i) => {
    const y = 170 + i * 62;
    s += `<rect x="500" y="${y}" width="340" height="52" rx="10" fill="${C.cream}" stroke="${C.olive}" stroke-width="2"/>`;
    s += t(514, y + 22, a, { size: 16, weight: 700 }) + t(514, y + 43, b, { size: 15, fill: C.muted }) + t(826, y + 33, c, { size: 20, weight: 700, anchor: 'end', fill: C.rust });
  });
  s += box(30, 525, 840, 70, ['Work out derived units from a defining equation: substitute units, combine powers.', 'Convert the radius to metres before squaring: (10⁻³ m)² = 10⁻⁶ m².'], { size: 17, weight: 600, lh: 28 });
  add('01-volt-and-conversions',
    svg(900, 620, 'Derived units and conversions', s),
    'Left: a chain of boxes derives the volt in base units. V = W/Q so 1 V = 1 J ÷ 1 C; J = kg m² s⁻² and C = A s; so V = kg m² s⁻² ÷ (A s) = kg m² s⁻³ A⁻¹. Right: five conversion cards. km h⁻¹ to m s⁻¹ divides by 3.6, g cm⁻³ to kg m⁻³ multiplies by 1000, N mm⁻² to Pa multiplies by 10⁶, and mm² to m² and cm³ to m³ multiply by 10⁻⁶.',
    'A derived unit follows from a defining equation by substituting units and combining powers; compound units are converted part by part.',
    '## Derived SI units');
}
